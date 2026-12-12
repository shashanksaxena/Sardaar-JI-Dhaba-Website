import { parseBlogPost, readBlogJson, type ManagedBlogPost } from '../../../artifacts/api-server/src/lib/blog';
import { json, requireAdmin, requireSameOrigin } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const access = await requireAdmin(request, env);
    if (access instanceof Response) return access;
    const posts = await access.db.collection<ManagedBlogPost>('blog_posts')
      .find({}, { projection: { _id: 0 } })
      .sort({ modifiedAt: -1, publishedAt: -1 })
      .limit(200)
      .toArray();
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
    const post = parseBlogPost(input);
    if (!post) return json({ message: 'Check the required blog fields and their lengths.' }, 400);

    const now = new Date().toISOString().slice(0, 10);
    if (post.status === 'published' && !post.publishedAt) post.publishedAt = now;
    if (post.status === 'published') post.modifiedAt = now;

    const unset = Object.fromEntries(
      ['seoTitle', 'seoDescription', 'canonicalUrl', 'primaryKeyword', 'schemaType', 'faqs', 'author', 'indexable', 'publishedAt', 'modifiedAt']
        .filter((key) => !(key in post))
        .map((key) => [key, true] as const),
    );
    await access.db.collection<ManagedBlogPost>('blog_posts').updateOne(
      { id: post.id },
      { $set: post, $unset: unset, $setOnInsert: { createdAt: new Date() } },
      { upsert: true },
    );
    return json({ post });
  } catch (error) {
    console.error('Could not save admin blog post', error);
    return json({ message: 'The blog post could not be saved. Check the database connection.' }, 503);
  }
};
