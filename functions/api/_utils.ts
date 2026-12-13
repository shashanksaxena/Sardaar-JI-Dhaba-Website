import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export type D1Value = string | number | null | ArrayBuffer;

export interface D1PreparedStatement {
  bind(...values: D1Value[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface R2ObjectBody {
  body: ReadableStream<Uint8Array>;
  httpMetadata?: { contentType?: string };
}

export interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  put(
    key: string,
    value: ArrayBuffer | ArrayBufferView | ReadableStream<Uint8Array> | string,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
}

export type Env = {
  DB?: D1Database;
  BLOG_ASSETS?: R2Bucket;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD_HASH?: string;
};

export type PagesFunction<Bindings> = (context: {
  request: Request;
  env: Bindings;
}) => Response | Promise<Response>;

const sessionCookie = 'sardaar_admin_session';
const sessionDurationMs = 8 * 60 * 60 * 1000;

export function json(data: unknown, status = 200, headers?: HeadersInit) {
  const responseHeaders = new Headers(headers);
  responseHeaders.set('Content-Type', 'application/json; charset=utf-8');
  responseHeaders.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(data), { status, headers: responseHeaders });
}

export function requireSameOrigin(request: Request) {
  const origin = request.headers.get('Origin');
  if (!origin || origin !== new URL(request.url).origin) {
    return json({ message: 'Request origin is not allowed.' }, 403);
  }
  return undefined;
}

export async function readJson(request: Request): Promise<Record<string, unknown> | Response> {
  const contentLength = Number(request.headers.get('Content-Length') ?? 0);
  if (contentLength > 10_240) return json({ message: 'Request body is too large.' }, 413);
  if (!request.headers.get('Content-Type')?.toLowerCase().includes('application/json')) {
    return json({ message: 'Content-Type must be application/json.' }, 415);
  }
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 10_240) {
      return json({ message: 'Request body is too large.' }, 413);
    }
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return json({ message: 'Request body must be a JSON object.' }, 400);
    }
    return parsed as Record<string, unknown>;
  } catch {
    return json({ message: 'Request body must contain valid JSON.' }, 400);
  }
}

export function getDatabase(env: Env): D1Database {
  if (!env.DB) throw new Error('D1 database binding DB is not configured.');
  return env.DB;
}

export function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export function verifyPassword(password: string, stored: string) {
  const separator = stored.indexOf(':');
  if (separator <= 0) return false;
  const salt = stored.slice(0, separator);
  const expectedHex = stored.slice(separator + 1);
  if (!/^[a-f0-9]{32,128}$/i.test(salt) || !/^[a-f0-9]{128}$/i.test(expectedHex)) return false;
  const expected = Buffer.from(expectedHex, 'hex');
  const actual = scryptSync(password, salt, expected.length);
  return timingSafeEqual(actual, expected);
}

export function createSessionToken() {
  return randomBytes(32).toString('base64url');
}

export function makeSessionCookie(request: Request, token: string) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${sessionCookie}=${token}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${sessionDurationMs / 1000}${secure}`;
}

export function clearSessionCookie(request: Request) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${sessionCookie}=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0${secure}`;
}

function getCookie(request: Request, name: string) {
  const cookies = request.headers.get('Cookie')?.split(';') ?? [];
  const cookie = cookies.map(value => value.trim()).find(value => value.startsWith(`${name}=`));
  return cookie?.slice(name.length + 1);
}

export async function requireAdmin(request: Request, env: Env) {
  const token = getCookie(request, sessionCookie);
  if (!token) return json({ message: 'Admin authentication required.' }, 401);
  const db = getDatabase(env);
  const session = await db.prepare(
    'SELECT token_hash AS tokenHash, username, created_at AS createdAt, expires_at AS expiresAt FROM admin_sessions WHERE token_hash = ? AND expires_at > ?',
  ).bind(hashToken(token), Date.now()).first<{ tokenHash: string; username: string; createdAt: number; expiresAt: number }>();
  if (!session) return json({ message: 'Admin session expired.' }, 401);
  return { db, session };
}
