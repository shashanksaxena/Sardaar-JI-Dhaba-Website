import type { ManagedBlogPost } from '../../../artifacts/api-server/src/lib/blog';
import { getDatabase, json } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const slug = decodeURIComponent(new URL(request.url).pathname.split('/').pop() ?? '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return json({ message: 'Blog post not found.' }, 404);
  try {
    const db = await getDatabase(env);
    const post = await db.collection<ManagedBlogPost>('blog_posts').findOne(
      { id: slug, status: 'published' },
      { projection: { _id: 0, status: 0 } },
    );
    if (!post) return json({ message: 'Blog post not found.' }, 404);
    return json({ post }, 200, { 'Cache-Control': 'public, max-age=60, s-maxage=300' });
  } catch (error) {
    console.error('Could not load published blog post', error);
    return json({ message: 'The blog post is temporarily unavailable.' }, 503);
  }
};
