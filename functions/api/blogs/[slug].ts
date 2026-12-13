import type { ManagedBlogPost } from '../../../artifacts/api-server/src/lib/blog';
import { getDatabase, json } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const pathname = new URL(request.url).pathname.replace(/\/+$/, '');
  const slug = decodeURIComponent(pathname.split('/').pop() ?? '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return json({ message: 'Blog post not found.' }, 404);
  try {
    const requestUrl = new URL(request.url);
    const canonicalUrl = `${requestUrl.origin}/blog/${slug}`;
    const row = await getDatabase(env).prepare(
      `SELECT data_json FROM blog_posts
       WHERE status = 'published'
         AND (id = ? OR json_extract(data_json, '$.canonicalUrl') = ?)
       LIMIT 1`,
    ).bind(slug, canonicalUrl).first<{ data_json: string }>();
    if (!row) return json({ message: 'Blog post not found.' }, 404);
    const { status: _status, ...post } = JSON.parse(row.data_json) as ManagedBlogPost;
    return json({ post }, 200, { 'Cache-Control': 'public, max-age=60, s-maxage=300' });
  } catch (error) {
    console.error('Could not load published blog post', error);
    return json({ message: 'The blog post is temporarily unavailable.' }, 503);
  }
};
