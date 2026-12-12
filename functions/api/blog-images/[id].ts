import { getDatabase } from '../_utils';
import type { Env, PagesFunction } from '../_utils';
import { getBlogImageBytes, type BlogImageBytes } from '../../../artifacts/api-server/src/lib/blog';

type BlogImage = { id: string; contentType: string; bytes: BlogImageBytes };
const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const id = decodeURIComponent(new URL(request.url).pathname.split('/').pop() ?? '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 });
  try {
    const db = await getDatabase(env);
    const image = await db.collection<BlogImage>('blog_assets').findOne({ id }, { projection: { _id: 0 } });
    if (!image || !allowedTypes.has(image.contentType)) return new Response('Not found', { status: 404 });
    return new Response(Buffer.from(getBlogImageBytes(image.bytes)), {
      headers: {
        'Content-Type': image.contentType,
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
