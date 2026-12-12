import { json } from './_utils';
import type { Env, PagesFunction } from './_utils';
import type { ManagedBlogPost } from '../../artifacts/api-server/src/lib/blog';
import { getDatabase } from './_utils';

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const db = await getDatabase(env);
    const posts = await db.collection<ManagedBlogPost>('blog_posts')
      .find({ status: 'published' }, { projection: { _id: 0, status: 0 } })
      .sort({ publishedAt: -1 })
      .limit(200)
      .toArray();
    return json({ posts }, 200, { 'Cache-Control': 'public, max-age=60, s-maxage=300' });
  } catch (error) {
    console.error('Could not load published blog posts', error);
    return json({ message: 'Published blog posts are temporarily unavailable.' }, 503);
  }
};
