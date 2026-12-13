import type { Env, PagesFunction } from '../_utils';

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const id = decodeURIComponent(new URL(request.url).pathname.split('/').pop() ?? '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 });
  try {
    if (!env.BLOG_ASSETS) throw new Error('R2 bucket binding BLOG_ASSETS is not configured.');
    const image = await env.BLOG_ASSETS.get(id);
    if (!image || !image.httpMetadata?.contentType || !allowedTypes.has(image.httpMetadata.contentType)) {
      return new Response('Not found', { status: 404 });
    }
    return new Response(image.body, {
      headers: {
        'Content-Type': image.httpMetadata.contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('Could not load blog image', error);
    return new Response('Image temporarily unavailable', {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    });
  }
};
