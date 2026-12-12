import { randomUUID } from 'node:crypto';
import { getDatabase, json, requireAdmin, requireSameOrigin } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

const maxImageBytes = 5 * 1024 * 1024;
const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

function detectImageType(bytes: Uint8Array): string | undefined {
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP') return 'image/webp';
  return undefined;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  try {
    const access = await requireAdmin(request, env);
    if (access instanceof Response) return access;
    const contentLength = Number(request.headers.get('Content-Length') ?? 0);
    if (contentLength > maxImageBytes + 1024 * 1024) return json({ message: 'Images must be 5 MB or smaller.' }, 413);
    if (!request.headers.get('Content-Type')?.includes('multipart/form-data')) {
      return json({ message: 'Upload an image using a multipart form.' }, 415);
    }
    const form = await request.formData();
    const file = form.get('image');
    if (!(file instanceof File)) return json({ message: 'Choose an image to upload.' }, 400);
    if (file.size === 0 || file.size > maxImageBytes) return json({ message: 'Images must be between 1 byte and 5 MB.' }, 413);
    if (!allowedTypes.has(file.type)) return json({ message: 'Use a JPG, PNG or WebP image.' }, 415);

    const bytes = new Uint8Array(await file.arrayBuffer());
    if (detectImageType(bytes) !== file.type) return json({ message: 'The image file type could not be verified.' }, 415);
    const id = randomUUID();
    const db = access.db;
    await db.collection('blog_assets').insertOne({
      id,
      contentType: file.type,
      bytes: Buffer.from(bytes),
      filename: file.name.slice(0, 200),
      createdAt: new Date(),
    });
    return json({ id, url: `/api/blog-images/${id}` });
  } catch (error) {
    console.error('Could not upload blog image', error);
    return json({ message: 'The image could not be uploaded. Check the database connection.' }, 503);
  }
};
