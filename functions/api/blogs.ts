import { json } from './_utils';
import type { Env, PagesFunction } from './_utils';
import type { ManagedBlogPost } from '../../artifacts/api-server/src/lib/blog';
import { getDatabase } from './_utils';

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const result = await getDatabase(env).prepare(
      "SELECT data_json FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC LIMIT 200",
    ).all<{ data_json: string }>();
    const posts = result.results.map(({ data_json }) => {
      const { status: _status, ...post } = JSON.parse(data_json) as ManagedBlogPost;
      return post;
    });
    return json({ posts }, 200, { 'Cache-Control': 'public, max-age=60, s-maxage=300' });
  } catch (error) {
    console.error('Could not load published blog posts', error);
    return json({ message: 'Published blog posts are temporarily unavailable.' }, 503);
  }
};
