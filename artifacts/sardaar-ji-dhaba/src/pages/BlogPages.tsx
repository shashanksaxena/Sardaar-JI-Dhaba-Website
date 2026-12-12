import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, User } from 'lucide-react';
import { useParams } from 'wouter';
import { Link, Meta, PageIntro, Shell } from '@/components/Layout';
import { PhotoArt } from '@/components/OptimizedImage';
import { stories, type BlogPost } from '@/data/content';
import { NotFoundPage } from '@/pages/BrandPages';

const blogCategoryTabs = [
  'All',
  'Restaurant Franchise',
  'Food Franchise Opportunities',
  'Restaurant Business',
  'Restaurant Management',
  'Punjabi Food',
  'Prayagraj Food Guides',
  'Noida Food Guides',
  'Restaurant Recipes',
] as const;

type BlogTab = (typeof blogCategoryTabs)[number];

function mapStoryCategory(story: BlogPost): Exclude<BlogTab, 'All'> {
  const cat = story.category;
  if (cat === 'Recipe guide') return 'Restaurant Recipes';
  if (cat === 'Local dining guide' || cat === 'City guide') return 'Prayagraj Food Guides';
  if (cat === 'Franchise Opportunities') return 'Food Franchise Opportunities';
  if (cat === 'Restaurant Business & Management') return 'Restaurant Management';
  if (cat === 'Restaurant Planning') return 'Restaurant Business';
  if (blogCategoryTabs.includes(cat as BlogTab)) return cat as Exclude<BlogTab, 'All'>;
  return 'Punjabi Food';
}

function getStoryImage(story: BlogPost) {
  const hasMatchingDishPhoto = story.image === `/images/blog/${story.id}.png`;
  if (story.category === 'Recipe guide' && !hasMatchingDishPhoto) {
    return { src: '/images/restaurant/dining-room.jpg', alt: 'Dining area at Sardaar Ji Dhaba' };
  }
  return { src: story.image, alt: story.alt };
}

function renderBlogBody(body: string[]): ReactNode[] {
  const rendered: ReactNode[] = [];
  let listItems: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    rendered.push(
      <ul key={`blog-list-${key++}`} className="list-disc space-y-2 pl-6">
        {listItems.map((item, index) => (
          <li key={`${index}-${item}`}>{item}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  for (const block of body) {
    for (const rawLine of block.split('\n')) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('- ')) {
        listItems.push(line.slice(2));
        continue;
      }
      flushList();
      if (line.startsWith('### ')) {
        rendered.push(
          <h3 key={`blog-heading-${key++}`} className="font-display text-2xl text-[#171717]">
            {line.slice(4)}
          </h3>,
        );
      } else if (line.startsWith('## ')) {
        rendered.push(
          <h2 key={`blog-heading-${key++}`} className="font-display text-3xl text-[#171717]">
            {line.slice(3)}
          </h2>,
        );
      } else {
        rendered.push(<p key={`blog-paragraph-${key++}`}>{line}</p>);
      }
    }
  }
  flushList();
  return rendered;
}

export function BlogPage() {
  const [activeTab, setActiveTab] = useState<BlogTab>('All');
  const [managedStories, setManagedStories] = useState<BlogPost[]>([]);
  const [loadError, setLoadError] = useState('');
  useEffect(() => {
    let active = true;
    fetch('/api/blogs')
      .then(async (response) => {
        if (!response.ok) throw new Error('Published blog posts could not be loaded.');
        return response.json() as Promise<{ posts: BlogPost[] }>;
      })
      .then(({ posts }) => {
        if (active) {
          setManagedStories(posts);
          setLoadError('');
        }
      })
      .catch(() => {
        if (active) setLoadError('Some recently published articles could not be loaded. Please refresh to try again.');
      });
    return () => { active = false; };
  }, []);
  const allStories = useMemo(() => {
    const knownIds = new Set(stories.map((story) => story.id));
    return [...stories, ...managedStories.filter((story) => !knownIds.has(story.id))]
      .sort((left, right) => (right.publishedAt ?? '').localeCompare(left.publishedAt ?? ''));
  }, [managedStories]);
  const filtered = useMemo(
    () =>
      activeTab === 'All'
        ? allStories
        : allStories.filter((story) => mapStoryCategory(story) === activeTab),
    [activeTab, allStories],
  );

  return (
    <Shell>
      <Meta
        title="Franchise Guides, Recipes & City Food | Sardaar Ji"
        description="Read practical guides on restaurant franchising in India, SOPs, Noida and Prayagraj dining, and classic Punjabi recipes."
        image="/images/og/blog-1200x630.jpg"
      />
      <PageIntro
        eyebrow="Knowledge Hub · Franchising, Operations & Recipes"
        title="Restaurant Insights, City Food Guides & Punjabi Recipes."
        copy="Practical guidance for food entrepreneurs evaluating restaurant franchises in India alongside local dining guides for Noida and Prayagraj."
        dark
      />

      <section className="bg-[#F7F1E7] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {blogCategoryTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === tab
                    ? 'border-[#171717] bg-[#171717] text-[#D9A441]'
                    : 'border-[#171717]/15 bg-white text-[#171717] hover:border-[#D9A441]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {loadError && <p role="status" className="mb-5 rounded-lg border border-[#8E3028]/20 bg-white px-4 py-3 text-sm text-[#8E3028] md:col-span-2 lg:col-span-3">{loadError}</p>}
            {filtered.map((story) => {
              const displayCat = mapStoryCategory(story);
              const img = getStoryImage(story);
              return (
                <Link
                  href={`/blog/${story.id}`}
                  key={story.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#171717]/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
                  data-testid={`card-blog-${story.id}`}
                >
                  <PhotoArt src={img.src} alt={img.alt} label={displayCat} className="min-h-[220px]" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono-brand text-[10px] uppercase tracking-[.16em] text-[#8E3028]">
                      {story.publishedAt ? `${story.publishedAt} · ` : ''}
                      {story.read}
                    </p>
                    <h2 className="mt-2.5 font-display text-2xl leading-tight text-[#171717] group-hover:text-[#8E3028]">
                      {story.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">{story.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-bold text-[#171717]">
                      {story.category === 'Recipe guide' ? 'Read recipe' : 'Read guide'}{' '}
                      <ArrowUpRight size={14} className="text-[#8E3028]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const staticStory = stories.find((item) => item.id === slug);
  const [managedStory, setManagedStory] = useState<BlogPost | null>(null);
  const [managedLoading, setManagedLoading] = useState(false);
  const [managedError, setManagedError] = useState('');
  const story = staticStory ?? managedStory;
  useEffect(() => {
    if (staticStory) {
      setManagedStory(null);
      setManagedLoading(false);
      setManagedError('');
      return;
    }
    let active = true;
    setManagedLoading(true);
    setManagedError('');
    fetch(`/api/blogs/${encodeURIComponent(slug)}`)
      .then(async (response) => {
        if (response.status === 404) return null;
        if (!response.ok) throw new Error('This article is temporarily unavailable.');
        const result = await response.json() as { post: BlogPost };
        return result.post;
      })
      .then((post) => {
        if (active) {
          setManagedStory(post);
          setManagedLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setManagedError('This article could not be loaded right now. Please try again in a moment.');
          setManagedLoading(false);
        }
      });
    return () => { active = false; };
  }, [slug, staticStory]);
  useEffect(() => {
    if (!story || staticStory) return;
    const pageTitle = story.seoTitle ?? story.title;
    const description = story.seoDescription ?? story.excerpt;
    const canonical = story.canonicalUrl ?? `${window.location.origin}/blog/${story.id}/`;
    const image = story.image.startsWith('http') ? story.image : `${window.location.origin}${story.image}`;
    document.title = pageTitle;
    const previousMeta = new Map<HTMLMetaElement, string | null>();
    const setMeta = (selector: string, attr: string, key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${selector}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      if (!previousMeta.has(element)) previousMeta.set(element, element.content || null);
      element.content = content;
    };
    setMeta('name', 'name', 'description', description);
    setMeta('name', 'name', 'keywords', [story.primaryKeyword, ...(story.secondaryKeywords ?? []), story.keywords].filter(Boolean).join(', '));
    setMeta('name', 'name', 'robots', story.indexable === false ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'property', 'og:type', 'article');
    setMeta('property', 'property', 'og:title', pageTitle);
    setMeta('property', 'property', 'og:description', description);
    setMeta('property', 'property', 'og:url', canonical);
    setMeta('property', 'property', 'og:image', image);
    setMeta('name', 'name', 'twitter:title', pageTitle);
    setMeta('name', 'name', 'twitter:description', description);
    setMeta('name', 'name', 'twitter:image', image);
    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;
    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.dataset.managedBlog = story.id;
    const entities: Record<string, unknown>[] = [{
      '@context': 'https://schema.org',
      '@type': story.schemaType ?? 'BlogPosting',
      headline: story.title,
      description,
      image,
      mainEntityOfPage: canonical,
      ...(story.publishedAt ? { datePublished: story.publishedAt } : {}),
      ...(story.modifiedAt ? { dateModified: story.modifiedAt } : {}),
      author: story.author
        ? { '@type': 'Person', name: story.author.name, jobTitle: story.author.role, ...(story.author.url ? { url: story.author.url } : {}) }
        : { '@type': 'Organization', name: 'Sardaar Ji Dhaba' },
      publisher: { '@type': 'Organization', name: 'Sardaar Ji Dhaba', url: window.location.origin },
    }];
    if (story.faqs?.length) {
      entities.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: story.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      });
    }
    schema.textContent = JSON.stringify(entities.length === 1 ? entities[0] : { '@context': 'https://schema.org', '@graph': entities }).replaceAll('<', '\\u003c');
    document.head.appendChild(schema);
    return () => {
      schema.remove();
      previousMeta.forEach((previousContent, element) => {
        if (previousContent === null) element.remove();
        else element.content = previousContent;
      });
    };
  }, [staticStory, story]);
  if (!story) {
    if (managedLoading) return <Shell><main className="mx-auto max-w-3xl px-5 py-20 text-center"><p className="text-sm text-neutral-600">Loading article…</p></main></Shell>;
    if (managedError) return <Shell><main className="mx-auto max-w-3xl px-5 py-20 text-center"><p role="alert" className="text-sm text-[#8E3028]">{managedError}</p></main></Shell>;
    return <NotFoundPage />;
  }

  const recipeName =
    story.category === 'Recipe guide' ? story.title.replace(/^How to Make /i, '') : story.title;
  const articleTitle =
    story.category === 'Recipe guide'
      ? `${story.title} - Restaurant Style | Sardaar Ji Dhaba`
      : story.seoTitle ?? story.title;
  const articleDescription =
    story.category === 'Recipe guide'
      ? `Learn how to make authentic ${recipeName} at home with step-by-step guides from Sardaar Ji Dhaba.`
      : story.seoDescription ?? story.excerpt;

  const answerLead = story.body[0].replace(/^#{1,3}\s+/, '').split(/\s+/).slice(0, 55).join(' ');
  const storyImage = getStoryImage(story);
  const displayCategory = mapStoryCategory(story);

  return (
    <Shell>
      <Meta
        title={articleTitle}
        description={articleDescription}
        image={storyImage.src}
        type="article"
      />
      <article className="bg-[#F7F1E7] pb-20">
        <header className="mx-auto max-w-4xl px-5 pb-10 pt-12 text-center lg:px-8 lg:pt-16">
          <Link
            href="/blog"
            className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]"
            data-testid="link-back-blog"
          >
            ← Back to Blog
          </Link>
          <p className="mt-6 font-mono-brand text-[10px] uppercase tracking-[.2em] text-neutral-600">
            {displayCategory} · {story.read}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.04] tracking-[-.04em] text-[#171717] md:text-6xl">
            {story.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-1.5">
              <User size={14} className="text-[#8E3028]" />
              {story.author ? (
                story.author.url ? (
                  <a href={story.author.url} target="_blank" rel="noreferrer" className="font-semibold text-[#171717] underline">
                    {story.author.name}
                  </a>
                ) : (
                  <strong className="text-[#171717]">{story.author.name}</strong>
                )
              ) : (
                <strong className="text-[#171717]">Sardaar Ji Dhaba Culinary &amp; Ops Team</strong>
              )}
              {story.author && <span>· {story.author.role}</span>}
            </span>
            {story.publishedAt && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} className="text-[#8E3028]" /> Published {story.publishedAt}
                {story.modifiedAt && story.modifiedAt !== story.publishedAt && ` (Updated ${story.modifiedAt})`}
              </span>
            )}
          </div>

          <p className="mx-auto mt-7 max-w-3xl rounded-xl border border-[#171717]/10 bg-white p-5 text-left text-sm leading-7 text-neutral-700">
            <strong className="text-[#171717]">Quick summary: </strong>
            {answerLead}
          </p>
        </header>

        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <PhotoArt
            src={storyImage.src}
            alt={storyImage.alt}
            label={displayCategory}
            className="min-h-[300px] rounded-xl md:min-h-[460px]"
            priority
          />
        </div>

        <div className="mx-auto max-w-3xl px-5 pt-12 lg:px-8">
          <div className="space-y-8">
            {story.ingredients && story.ingredients.length > 0 && (
              <section className="rounded-xl border border-[#171717]/10 bg-white p-6 md:p-8">
                <h2 className="font-display text-3xl text-[#171717]">Ingredients</h2>
                <ul className="mt-5 space-y-2.5 text-sm leading-7 text-neutral-700">
                  {story.ingredients.map((ingredient) => (
                    <li key={ingredient} className="flex gap-3">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D9A441]" aria-hidden="true" />
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {story.method && story.method.length > 0 && (
              <section className="rounded-xl border border-[#171717]/10 bg-white p-6 md:p-8">
                <h2 className="font-display text-3xl text-[#171717]">Method</h2>
                <ol className="mt-5 space-y-4 text-sm leading-7 text-neutral-700">
                  {story.method.map((step, index) => (
                    <li key={step} className="flex gap-4">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171717] text-xs font-bold text-[#D9A441]">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {story.tips && story.tips.length > 0 && (
              <section className="rounded-xl border border-[#171717]/10 bg-white p-6 md:p-8">
                <h2 className="font-display text-3xl text-[#171717]">Chef Tips</h2>
                <ul className="mt-5 space-y-2.5 text-sm leading-7 text-neutral-700">
                  {story.tips.map((tip) => (
                    <li key={tip} className="flex gap-3">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#8E3028]" aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="prose prose-stone max-w-none rounded-xl border border-[#171717]/10 bg-white p-6 prose-headings:font-display prose-headings:font-semibold prose-p:leading-8 md:p-10">
              {renderBlogBody(story.body)}
            </section>

            {story.faqs && story.faqs.length > 0 && (
              <section className="rounded-xl border border-[#171717]/10 bg-white p-6 md:p-8">
                <h2 className="font-display text-3xl text-[#171717]">Frequently Asked Questions</h2>
                <div className="mt-5 space-y-5">
                  {story.faqs.map((faq) => (
                    <div key={faq.question}>
                      <h3 className="font-bold text-[#171717]">{faq.question}</h3>
                      <p className="mt-2 text-sm leading-7 text-neutral-700">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Contextual Conversion Callout */}
            <div className="rounded-xl bg-[#171717] p-7 text-[#F7F1E7] md:flex md:items-center md:justify-between md:gap-6">
              <div>
                <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">
                  Sardaar Ji Dhaba · Est. 2018
                </p>
                <h2 className="mt-2 font-display text-2xl text-white">
                  Exploring a Restaurant Franchise or Punjabi Meal?
                </h2>
                <p className="mt-2 text-xs leading-5 text-[#F7F1E7]/75">
                  Compare our three franchise formats or visit our Noida and Prayagraj restaurants.
                </p>
              </div>
              <div className="mt-5 flex shrink-0 flex-wrap gap-3 md:mt-0">
                <Link
                  href="/franchise/formats"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-3 text-xs font-bold text-[#171717]"
                  data-testid="link-2027-guide-franchise-plans"
                >
                  Franchise Formats <ArrowRight size={14} />
                </Link>
                <Link
                  href="/franchise/apply"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white"
                  data-testid="link-2027-guide-franchise-enquiry"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Shell>
  );
}
