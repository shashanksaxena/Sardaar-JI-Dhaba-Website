export type BlogFaq = { question: string; answer: string };
export type BlogImageBytes = Uint8Array | { value(): Uint8Array };

export function getBlogImageBytes(bytes: BlogImageBytes): Uint8Array {
  return bytes instanceof Uint8Array ? bytes : bytes.value();
}

export type ManagedBlogPost = {
  id: string;
  publishedAt?: string;
  modifiedAt?: string;
  category: string;
  title: string;
  excerpt: string;
  read: string;
  image: string;
  alt: string;
  keywords: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  indexable?: boolean;
  schemaType?: 'BlogPosting' | 'Article';
  faqs?: BlogFaq[];
  author?: { name: string; role: string; url?: string };
  body: string[];
  status: 'draft' | 'published';
};

const text = (value: unknown, maximum: number) =>
  typeof value === 'string' && value.trim().length <= maximum ? value.trim() : undefined;

export function parseBlogPost(value: unknown): ManagedBlogPost | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const input = value as Record<string, unknown>;
  const id = text(input.id, 100);
  const title = text(input.title, 180);
  const category = text(input.category, 80);
  const excerpt = text(input.excerpt, 500);
  const image = text(input.image, 500);
  const alt = text(input.alt, 300);
  const keywords = text(input.keywords, 1000);
  const bodyInput = Array.isArray(input.body)
    ? input.body
    : typeof input.body === 'string'
      ? input.body.split(/\r?\n/)
      : undefined;
  if (
    !id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ||
    !title || title.length < 5 ||
    !category || !excerpt || !image || !alt || !keywords ||
    !Array.isArray(bodyInput) || bodyInput.length === 0 || bodyInput.length > 200 ||
    !bodyInput.every((block) => typeof block === 'string' && block.length <= 10_000) ||
    (input.status !== 'draft' && input.status !== 'published')
  ) return undefined;

  const faqsInput = input.faqs === undefined ? [] : input.faqs;
  if (
    !Array.isArray(faqsInput) || faqsInput.length > 30 ||
    !faqsInput.every((faq) =>
      faq && typeof faq === 'object' &&
      typeof faq.question === 'string' && faq.question.trim().length > 0 && faq.question.length <= 300 &&
      typeof faq.answer === 'string' && faq.answer.trim().length > 0 && faq.answer.length <= 2000)
  ) return undefined;

  const authorInput = input.author;
  let author: ManagedBlogPost['author'];
  if (authorInput !== undefined) {
    if (!authorInput || typeof authorInput !== 'object' || Array.isArray(authorInput)) return undefined;
    const rawAuthor = authorInput as Record<string, unknown>;
    const name = text(rawAuthor.name, 100);
    const role = text(rawAuthor.role, 120);
    const url = rawAuthor.url === undefined || rawAuthor.url === '' ? undefined : text(rawAuthor.url, 300);
    if (!name || !role || (rawAuthor.url !== undefined && rawAuthor.url !== '' && !url)) return undefined;
    if (url && !/^https:\/\//i.test(url)) return undefined;
    author = { name, role, ...(url ? { url } : {}) };
  }

  const seoTitle = input.seoTitle === undefined || input.seoTitle === '' ? undefined : text(input.seoTitle, 180);
  const seoDescription = input.seoDescription === undefined || input.seoDescription === '' ? undefined : text(input.seoDescription, 320);
  const primaryKeyword = input.primaryKeyword === undefined || input.primaryKeyword === '' ? undefined : text(input.primaryKeyword, 150);
  const secondaryKeywords = input.secondaryKeywords === undefined
    ? []
    : input.secondaryKeywords;
  if (
    (input.seoTitle !== undefined && input.seoTitle !== '' && !seoTitle) ||
    (input.seoDescription !== undefined && input.seoDescription !== '' && !seoDescription) ||
    (input.primaryKeyword !== undefined && input.primaryKeyword !== '' && !primaryKeyword) ||
    !Array.isArray(secondaryKeywords) ||
    !secondaryKeywords.every((keyword) => typeof keyword === 'string' && keyword.trim().length <= 150)
  ) return undefined;

  const canonicalUrl = input.canonicalUrl === undefined || input.canonicalUrl === ''
    ? undefined
    : text(input.canonicalUrl, 500);
  if (input.canonicalUrl !== undefined && input.canonicalUrl !== '' && !canonicalUrl) return undefined;
  if (canonicalUrl) {
    try {
      if (new URL(canonicalUrl).protocol !== 'https:') return undefined;
    } catch {
      return undefined;
    }
  }
  if (input.schemaType !== undefined && input.schemaType !== 'BlogPosting' && input.schemaType !== 'Article') return undefined;

  const publishedAt = input.publishedAt === undefined || input.publishedAt === '' ? undefined : text(input.publishedAt, 10);
  const modifiedAt = input.modifiedAt === undefined || input.modifiedAt === '' ? undefined : text(input.modifiedAt, 10);
  const read = input.read === undefined || input.read === '' ? '5 min read' : text(input.read, 40);
  if (
    (input.publishedAt !== undefined && input.publishedAt !== '' && (!publishedAt || !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt))) ||
    (input.modifiedAt !== undefined && input.modifiedAt !== '' && (!modifiedAt || !/^\d{4}-\d{2}-\d{2}$/.test(modifiedAt))) ||
    !read
  ) return undefined;

  return {
    id,
    title,
    category,
    excerpt,
    image,
    alt,
    keywords,
    body: bodyInput as string[],
    read,
    status: input.status,
    ...(publishedAt ? { publishedAt } : {}),
    ...(modifiedAt ? { modifiedAt } : {}),
    ...(seoTitle ? { seoTitle } : {}),
    ...(seoDescription ? { seoDescription } : {}),
    ...(canonicalUrl ? { canonicalUrl } : {}),
    ...(typeof input.indexable === 'boolean' ? { indexable: input.indexable } : {}),
    ...(primaryKeyword ? { primaryKeyword } : {}),
    secondaryKeywords: secondaryKeywords.map((keyword) => keyword.trim()).filter(Boolean),
    ...(input.schemaType ? { schemaType: input.schemaType } : {}),
    ...(faqsInput.length ? { faqs: faqsInput.map((faq) => ({
      question: (faq as BlogFaq).question.trim(),
      answer: (faq as BlogFaq).answer.trim(),
    })) } : {}),
    ...(author ? { author } : {}),
  };
}

export async function readBlogJson(request: Request): Promise<Record<string, unknown> | Response> {
  const maximumBytes = 200_000;
  const contentLength = Number(request.headers.get('Content-Length') ?? 0);
  if (contentLength > maximumBytes) {
    return new Response(JSON.stringify({ message: 'Blog post data is too large.' }), {
      status: 413,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  if (!request.headers.get('Content-Type')?.toLowerCase().includes('application/json')) {
    return new Response(JSON.stringify({ message: 'Content-Type must be application/json.' }), {
      status: 415,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > maximumBytes) {
      return new Response(JSON.stringify({ message: 'Blog post data is too large.' }), {
        status: 413,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return new Response(JSON.stringify({ message: 'Blog post data must be a JSON object.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    return parsed as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ message: 'Blog post data must contain valid JSON.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
}
