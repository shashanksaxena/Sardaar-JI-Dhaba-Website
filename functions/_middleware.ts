import type { Env } from './api/_utils';

function unavailable() {
  return new Response(JSON.stringify({ message: 'The API service is temporarily unavailable.' }), {
    status: 503,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

type PagesMiddleware<Bindings> = (context: {
  request: Request;
  env: Bindings;
  next: () => Promise<Response>;
}) => Response | Promise<Response>;

export const onRequest: PagesMiddleware<Env> = async (context) => {
  const { request, env } = context;
  const requestUrl = new URL(request.url);
  if (!requestUrl.pathname.startsWith('/api/')) return context.next();

  if (!env.API_ORIGIN && !env.API_PROXY_TOKEN) return context.next();
  if (!env.API_ORIGIN || !env.API_PROXY_TOKEN) {
    console.error('API proxy configuration is incomplete.');
    return unavailable();
  }

  let apiOrigin: URL;
  try {
    apiOrigin = new URL(env.API_ORIGIN);
  } catch (error) {
    console.error('API_ORIGIN is not a valid URL.', error);
    return unavailable();
  }

  const isLocalApi = apiOrigin.hostname === 'localhost' || apiOrigin.hostname === '127.0.0.1';
  if (
    (apiOrigin.protocol !== 'https:' && !(isLocalApi && apiOrigin.protocol === 'http:')) ||
    apiOrigin.username ||
    apiOrigin.password ||
    apiOrigin.pathname !== '/' ||
    apiOrigin.search ||
    apiOrigin.hash
  ) {
    console.error('API_ORIGIN must be an HTTPS origin without credentials, path, query, or fragment.');
    return unavailable();
  }

  const headers = new Headers(request.headers);
  headers.set('X-API-Proxy-Token', env.API_PROXY_TOKEN);
  const upstreamUrl = new URL(requestUrl.pathname + requestUrl.search, apiOrigin);

  try {
    return await fetch(new Request(upstreamUrl, {
      method: request.method,
      headers,
      body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
      redirect: 'manual',
    }));
  } catch (error) {
    console.error('Could not reach the API service.', error);
    return unavailable();
  }
};
