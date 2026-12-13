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

export function parseBlogPost(
  value: unknown,
  onInvalid?: (message: string) => void,
): ManagedBlogPost | undefined {
  const invalid = (message: string) => {
    onInvalid?.(message);
    return undefined;
  };
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return invalid('Blog post data must be an object.');
  }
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
  if (!id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    return invalid('URL slug must use lowercase letters, numbers and hyphens, and be 100 characters or fewer.');
  }
  if (!title || title.length < 5) return invalid('Article title must be between 5 and 180 characters.');
  if (!category) return invalid('Category is required and must be 80 characters or fewer.');
  if (!excerpt) return invalid('Short summary is required and must be 500 characters or fewer.');
  if (!image) return invalid('Image URL is required and must be 500 characters or fewer.');
  if (!alt) return invalid('Image alt text is required and must be 300 characters or fewer.');
  if (!keywords) return invalid('Add a keyword or primary keyword (up to 1,000 characters).');
  if (!Array.isArray(bodyInput) || bodyInput.length === 0 || bodyInput.length > 1000) {
    return invalid('Article body must contain between 1 and 1,000 text blocks.');
  }
  if (!bodyInput.every((block) => typeof block === 'string' && block.length <= 20_000)) {
    return invalid('Each article body block must be 20,000 characters or fewer.');
  }
  if (input.status !== 'draft' && input.status !== 'published') {
    return invalid('Choose whether to save the article as a draft or publish it.');
  }

  const faqsInput = input.faqs === undefined ? [] : input.faqs;
  if (
    !Array.isArray(faqsInput) || faqsInput.length > 30 ||
    !faqsInput.every((faq) =>
      faq && typeof faq === 'object' &&
      typeof faq.question === 'string' && faq.question.trim().length > 0 && faq.question.length <= 300 &&
      typeof faq.answer === 'string' && faq.answer.trim().length > 0 && faq.answer.length <= 2000)
  ) return invalid('FAQs must be an array of up to 30 items; each question may be 300 and each answer 2,000 characters.');

  const authorInput = input.author;
  let author: ManagedBlogPost['author'];
  if (authorInput !== undefined) {
    if (!authorInput || typeof authorInput !== 'object' || Array.isArray(authorInput)) {
      return invalid('Author information must be an object with a name and role.');
    }
    const rawAuthor = authorInput as Record<string, unknown>;
    const name = text(rawAuthor.name, 100);
    const role = text(rawAuthor.role, 120);
    const url = rawAuthor.url === undefined || rawAuthor.url === '' ? undefined : text(rawAuthor.url, 300);
    if (!name || !role || (rawAuthor.url !== undefined && rawAuthor.url !== '' && !url)) {
      return invalid('Author name, role or URL is missing or exceeds its character limit.');
    }
    if (url && !/^https:\/\//i.test(url)) return invalid('Author URL must start with https://.');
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
  ) return invalid('SEO title, description or keyword exceeds its character limit.');

  const canonicalUrl = input.canonicalUrl === undefined || input.canonicalUrl === ''
    ? undefined
    : text(input.canonicalUrl, 500);
  if (input.canonicalUrl !== undefined && input.canonicalUrl !== '' && !canonicalUrl) {
    return invalid('Canonical URL must be 500 characters or fewer.');
  }
  if (canonicalUrl) {
    try {
      if (new URL(canonicalUrl).protocol !== 'https:') return invalid('Canonical URL must use https://.');
    } catch {
      return invalid('Canonical URL must be a valid https:// URL.');
    }
  }
  if (input.schemaType !== undefined && input.schemaType !== 'BlogPosting' && input.schemaType !== 'Article') {
    return invalid('Structured data type must be BlogPosting or Article.');
  }

  const publishedAt = input.publishedAt === undefined || input.publishedAt === '' ? undefined : text(input.publishedAt, 10);
  const modifiedAt = input.modifiedAt === undefined || input.modifiedAt === '' ? undefined : text(input.modifiedAt, 10);
  const read = input.read === undefined || input.read === '' ? '5 min read' : text(input.read, 40);
  if (
    (input.publishedAt !== undefined && input.publishedAt !== '' && (!publishedAt || !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt))) ||
    (input.modifiedAt !== undefined && input.modifiedAt !== '' && (!modifiedAt || !/^\d{4}-\d{2}-\d{2}$/.test(modifiedAt))) ||
    !read
  ) return invalid('Reading time must be 40 characters or fewer and dates must use YYYY-MM-DD format.');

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
