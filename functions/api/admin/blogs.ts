import { parseBlogPost, readBlogJson, type ManagedBlogPost } from '../../../artifacts/api-server/src/lib/blog';
import { json, requireAdmin, requireSameOrigin } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const access = await requireAdmin(request, env);
    if (access instanceof Response) return access;
    const result = await access.db.prepare(
      'SELECT data_json FROM blog_posts ORDER BY COALESCE(modified_at, published_at, created_at) DESC LIMIT 200',
    ).all<{ data_json: string }>();
    const posts = result.results.map(({ data_json }) => JSON.parse(data_json) as ManagedBlogPost);
    return json({ posts });
  } catch (error) {
    console.error('Could not load admin blog posts', error);
    return json({ message: 'Blog posts are temporarily unavailable.' }, 503);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  try {
    const access = await requireAdmin(request, env);
    if (access instanceof Response) return access;
    const input = await readBlogJson(request);
    if (input instanceof Response) return input;
    let validationMessage = 'Check the required blog fields and their lengths.';
    const post = parseBlogPost(input, (message) => {
      validationMessage = message;
    });
    if (!post) return json({ message: validationMessage }, 400);

    const now = new Date().toISOString().slice(0, 10);
    if (post.status === 'published' && !post.publishedAt) post.publishedAt = now;
    if (post.status === 'published') post.modifiedAt = now;

    const nowMs = Date.now();
    const nowDate = new Date(nowMs).toISOString();
    const existing = await access.db.prepare('SELECT created_at FROM blog_posts WHERE id = ?')
      .bind(post.id).first<{ created_at: string }>();
    const data = JSON.stringify({ ...post, createdAt: existing?.created_at ?? nowDate });
    await access.db.prepare(
      `INSERT INTO blog_posts (id, status, published_at, modified_at, created_at, data_json)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         status = excluded.status,
         published_at = excluded.published_at,
         modified_at = excluded.modified_at,
         data_json = excluded.data_json`,
    ).bind(
      post.id,
      post.status,
      post.publishedAt ?? null,
      post.modifiedAt ?? null,
      nowDate,
      data,
    ).run();
    return json({ post });
  } catch (error) {
    console.error('Could not save admin blog post', error);
    return json({ message: 'The blog post could not be saved. Check the database connection.' }, 503);
  }
};
