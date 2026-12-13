import { getDatabase, type Env } from './api/_utils';
import { renderBlogContent } from '../artifacts/api-server/src/lib/blog-content';

type PagesMiddleware<Bindings> = (context: {
  request: Request;
  env: Bindings;
  next: () => Promise<Response>;
}) => Response | Promise<Response>;

function escapeAttribute(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMeta(html: string, attribute: 'name' | 'property', key: string, value: string) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${escapedKey}["'][^>]*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(value)}">`;
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function replaceCanonical(html: string, canonical: string) {
  const tag = `<link rel="canonical" href="${escapeAttribute(canonical)}">`;
  const pattern = /<link\s+rel=["']canonical["'][^>]*>/i;
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function withBlogContent(html: string, post: Record<string, unknown>, image: string, title: string, description: string) {
  const body = Array.isArray(post.body) && post.body.every((line) => typeof line === 'string')
    ? renderBlogContent(post.body as string[])
    : '';
  const faqs = Array.isArray(post.faqs)
    ? post.faqs.filter((faq): faq is { question: string; answer: string } =>
      Boolean(faq && typeof faq === 'object' &&
        typeof faq.question === 'string' && typeof faq.answer === 'string'))
    : [];
  const faqMarkup = faqs.length
    ? `<section aria-labelledby="article-faq-heading"><h2 id="article-faq-heading">Frequently Asked Questions</h2>${faqs.map((faq) =>
      `<div><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`,
    ).join('')}</section>`
    : '';
  const article = `<main id="main-content"><article><header><h1>${escapeHtml(String(post.title))}</h1><p>${escapeHtml(description)}</p><img src="${escapeAttribute(image)}" alt="${escapeAttribute(typeof post.alt === 'string' ? post.alt : title)}" loading="eager"></header><div>${body}</div>${faqMarkup}</article></main>`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': typeof post.schemaType === 'string' ? post.schemaType : 'BlogPosting',
    headline: String(post.title),
    description,
    image,
    mainEntityOfPage: typeof post.canonicalUrl === 'string' && post.canonicalUrl ? post.canonicalUrl : undefined,
    ...(typeof post.publishedAt === 'string' ? { datePublished: post.publishedAt } : {}),
    ...(typeof post.modifiedAt === 'string' ? { dateModified: post.modifiedAt } : {}),
    author: post.author && typeof post.author === 'object'
      ? post.author
      : { '@type': 'Organization', name: 'Sardaar Ji Dhaba' },
    publisher: { '@type': 'Organization', name: 'Sardaar Ji Dhaba', url: 'https://sardaarjidhaba.com' },
  };
  const graph = faqs.length
    ? {
      '@context': 'https://schema.org',
      '@graph': [
        articleSchema,
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    }
    : articleSchema;
  const jsonLd = JSON.stringify(graph).replaceAll('<', '\\u003c');
  return html.replace(
    '<div id="root"></div>',
    `<div id="root" data-managed-blog-ssr="true">${article}</div>`,
  )
    .replace('</head>', `  <script type="application/ld+json">${jsonLd}</script>\n</head>`);
}

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;');
}

function normalizeCanonicalUrl(value: string) {
  const url = new URL(value);
  if (url.pathname !== '/') url.pathname = `${url.pathname.replace(/\/+$/, '')}/`;
  return url.href;
}

function withBlogMetadata(html: string, post: Record<string, unknown>, requestUrl: URL) {
  const title = typeof post.seoTitle === 'string' && post.seoTitle ? post.seoTitle : String(post.title);
  const description = typeof post.seoDescription === 'string' && post.seoDescription
    ? post.seoDescription
    : String(post.excerpt);
  const slug = String(post.id);
  const canonicalValue = typeof post.canonicalUrl === 'string' && post.canonicalUrl
    ? post.canonicalUrl
    : `${requestUrl.origin}/blog/${slug}/`;
  const canonical = normalizeCanonicalUrl(canonicalValue);
  const imagePath = String(post.image);
  const image = new URL(imagePath, requestUrl.origin).href;
  const imageAlt = typeof post.alt === 'string' ? post.alt : title;
  let htmlWithMetadata = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttribute(title)}</title>`);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'name', 'description', description);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'name', 'robots', post.indexable === false ? 'noindex, nofollow' : 'index, follow');
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'property', 'og:type', 'article');
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'property', 'og:url', canonical);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'property', 'og:title', title);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'property', 'og:description', description);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'property', 'og:image', image);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'property', 'og:image:alt', imageAlt);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'name', 'twitter:card', 'summary_large_image');
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'name', 'twitter:title', title);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'name', 'twitter:description', description);
  htmlWithMetadata = replaceMeta(htmlWithMetadata, 'name', 'twitter:image', image);
  return replaceCanonical(
    withBlogContent(htmlWithMetadata, post, image, title, description),
    canonical,
  );
}

export const onRequest: PagesMiddleware<Env> = async ({ request, env, next }) => {
  const requestUrl = new URL(request.url);
  if (request.method === 'GET' && requestUrl.pathname === '/sitemap.xml') {
    const response = await next();
    if (!response.ok || !response.headers.get('Content-Type')?.includes('xml')) return response;
    try {
      const result = await getDatabase(env).prepare(
        "SELECT data_json FROM blog_posts WHERE status = 'published'",
      ).all<{ data_json: string }>();
      const knownLocations = new Set<string>();
      const entries: string[] = [];
      for (const { data_json } of result.results) {
        const post = JSON.parse(data_json) as Record<string, unknown>;
        if (post.indexable === false || typeof post.id !== 'string') continue;
        const canonicalValue = typeof post.canonicalUrl === 'string' && post.canonicalUrl
          ? post.canonicalUrl
          : `${requestUrl.origin}/blog/${post.id}/`;
        let canonicalUrl: URL;
        try {
          canonicalUrl = new URL(normalizeCanonicalUrl(canonicalValue));
        } catch {
          continue;
        }
        if (canonicalUrl.origin !== requestUrl.origin || knownLocations.has(canonicalUrl.href)) continue;
        knownLocations.add(canonicalUrl.href);
        const lastmod = typeof post.modifiedAt === 'string'
          ? post.modifiedAt
          : typeof post.publishedAt === 'string' ? post.publishedAt : undefined;
        entries.push(
          `<url><loc>${escapeXml(canonicalUrl.href)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''}</url>`,
        );
      }
      if (entries.length === 0) return response;
      const sitemap = (await response.text()).replace('</urlset>', `${entries.join('')}</urlset>`);
      const headers = new Headers(response.headers);
      headers.delete('Content-Length');
      headers.set('Content-Type', 'application/xml; charset=utf-8');
      headers.set('Cache-Control', 'public, max-age=300, s-maxage=300');
      return new Response(sitemap, { status: response.status, headers });
    } catch (error) {
      console.error('Could not include managed articles in sitemap', error);
      return response;
    }
  }

  const match = requestUrl.pathname.match(/^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/)?$/);
  if (!match) return next();

  const response = await next();
  if (request.method !== 'GET') return response;

  try {
    const canonicalUrl = `${requestUrl.origin}${requestUrl.pathname.replace(/\/+$/, '')}`;
    const row = await getDatabase(env).prepare(
      `SELECT data_json FROM blog_posts
       WHERE status = 'published'
         AND (id = ? OR json_extract(data_json, '$.canonicalUrl') = ?)
       LIMIT 1`,
    ).bind(match[1], canonicalUrl).first<{ data_json: string }>();
    if (!row) return response;

    let htmlResponse = response;
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('Location');
      const shellUrl = location ? new URL(location, request.url) : new URL('/blog-content-shell/', request.url);
      if (shellUrl.origin !== requestUrl.origin) return response;
      htmlResponse = await fetch(new Request(shellUrl, {
        headers: { Accept: 'text/html' },
        redirect: 'manual',
      }));
    } else if (response.status >= 400 || !response.headers.get('Content-Type')?.includes('text/html')) {
      const shellUrl = new URL('/blog-content-shell/', request.url);
      htmlResponse = await fetch(new Request(shellUrl, {
        headers: { Accept: 'text/html' },
        redirect: 'manual',
      }));
    }

    if (!htmlResponse.ok || !htmlResponse.headers.get('Content-Type')?.includes('text/html')) {
      return response;
    }

    const html = withBlogMetadata(await htmlResponse.text(), JSON.parse(row.data_json), requestUrl);
    const headers = new Headers(htmlResponse.headers);
    headers.delete('Content-Length');
    headers.delete('Content-Encoding');
    headers.delete('Location');
    headers.set('Content-Type', 'text/html; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=60, s-maxage=300');
    return new Response(html, { status: 200, headers });
  } catch (error) {
    console.error('Could not render social metadata for managed blog post', error);
    return response;
  }
};
