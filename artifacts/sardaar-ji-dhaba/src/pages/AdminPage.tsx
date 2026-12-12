import { type FormEvent, useEffect, useState } from 'react';
import { FileJson, ImagePlus, Plus, Save } from 'lucide-react';
import { Meta } from '@/components/Layout';
import { stories, type BlogPost } from '@/data/content';

type AdminSummary = {
  inquiries: number;
  events: number;
  eventCounts: { _id: string; count: number }[];
  recentInquiries: {
    kind: string;
    name: string;
    email: string;
    phone?: string;
    whatsappNumber?: string;
    city?: string;
    state?: string;
    investmentRange?: string;
    franchiseFormat?: string;
    experience?: string;
    profession?: string;
    supervisionTime?: string;
    ownsCommercialProperty?: string;
    openingTimeline?: string;
    source?: string;
    utm?: Record<string, string>;
    message: string;
    createdAt: string;
  }[];
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [error, setError] = useState('');

  const loadSummary = async () => {
    const response = await fetch('/api/admin/summary', { credentials: 'include' });
    if (!response.ok) {
      setAuthenticated(false);
      setSummary(null);
      return;
    }
    setSummary(await response.json());
    setAuthenticated(true);
  };

  useEffect(() => {
    loadSummary().catch(() => undefined);
  }, []);

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      const response = await fetch('/api/admin/login', {
        // const response = await fetch('https://sardaarjidhaba.com/api/admin/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) {
        throw new Error((await response.json().catch(() => ({}))).message ?? 'Could not sign in.');
      }
      await loadSummary();
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'Could not sign in. Please check the server connection and credentials.',
      );
    }
  };

  if (!authenticated || !summary) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md items-center px-5 py-16">
        <Meta title="Admin | Sardaar Ji Dhaba" description="Private Sardaar Ji Dhaba administration page." />
        <form onSubmit={login} className="w-full rounded-xl border border-[#171717]/15 bg-white p-7 shadow-lg">
          <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">Sardaar Ji Dhaba</p>
          <h1 className="mt-3 font-display text-4xl text-[#171717]">Admin Sign In</h1>
          <p className="mt-2 text-sm leading-6 text-neutral-600">Lead and conversion analytics access for the internal team.</p>
          <label className="mt-7 block text-xs font-bold uppercase text-neutral-700">
            Username
            <input
              value={credentials.username}
              onChange={(event) => setCredentials({ ...credentials, username: event.target.value })}
              className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]"
              autoComplete="username"
              required
            />
          </label>
          <label className="mt-5 block text-xs font-bold uppercase text-neutral-700">
            Password
            <input
              type="password"
              value={credentials.password}
              onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
              className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]"
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="mt-4 text-xs text-[#8E3028]" role="alert">{error}</p>}
          <button type="submit" className="mt-6 w-full rounded-full bg-[#D9A441] px-5 py-3 text-sm font-bold text-[#171717]">
            Sign In
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F1E7] px-5 py-10 lg:px-8">
      <Meta title="Admin | Sardaar Ji Dhaba" description="Private Sardaar Ji Dhaba administration page." />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">Private Dashboard</p>
            <h1 className="mt-2 font-display text-4xl text-[#171717] md:text-5xl">Franchise &amp; Lead Desk</h1>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
              } catch {
                // ignore logout network errors
              }
              setAuthenticated(false);
              setSummary(null);
            }}
            className="rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#171717]"
          >
            Sign Out
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#171717] p-6 text-[#F7F1E7]">
            <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Total Leads</p>
            <p className="mt-4 font-display text-5xl text-white">{summary.inquiries}</p>
          </div>
          <div className="rounded-xl bg-[#8E3028] p-6 text-white">
            <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Tracked Conversion Events</p>
            <p className="mt-4 font-display text-5xl">{summary.events}</p>
          </div>
        </div>

        <section className="mt-10 grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div className="rounded-xl border border-[#171717]/12 bg-white p-6">
            <h2 className="font-display text-2xl text-[#171717]">Conversion Activity</h2>
            <div className="mt-5 space-y-3">
              {summary.eventCounts.map((event) => (
                <div key={event._id} className="flex items-center justify-between border-b border-[#171717]/10 pb-2.5 text-sm">
                  <span className="font-mono-brand text-xs">{event._id}</span>
                  <strong>{event.count}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#171717]/12 bg-white p-6">
            <h2 className="font-display text-2xl text-[#171717]">Recent Leads</h2>
            <div className="mt-5 space-y-5">
              {summary.recentInquiries.length === 0 ? (
                <p className="text-sm text-neutral-600">No enquiries yet.</p>
              ) : (
                summary.recentInquiries.map((lead, index) => (
                  <article key={`${lead.email}-${index}`} className="border-b border-[#171717]/10 pb-5">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="font-bold text-[#171717]">{lead.name}</h3>
                      <span className="rounded-full bg-[#D9A441]/25 px-2.5 py-0.5 font-mono-brand text-[10px] uppercase text-[#8E3028]">
                        {lead.kind}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-neutral-600">
                      {lead.email}
                      {lead.phone ? ` · ${lead.phone}` : ''}
                      {lead.whatsappNumber ? ` (WA: ${lead.whatsappNumber})` : ''}
                      {lead.city ? ` · ${lead.city}` : ''}
                      {lead.state ? `, ${lead.state}` : ''}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {lead.franchiseFormat ? `Format: ${lead.franchiseFormat} · ` : ''}
                      {lead.investmentRange ? `Budget: ${lead.investmentRange}` : ''}
                      {lead.experience ? ` · Exp: ${lead.experience}` : ''}
                      {lead.profession ? ` · Prof: ${lead.profession}` : ''}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {lead.ownsCommercialProperty ? `Property: ${lead.ownsCommercialProperty} · ` : ''}
                      {lead.supervisionTime ? `Supervision: ${lead.supervisionTime} · ` : ''}
                      {lead.openingTimeline ? `Timeline: ${lead.openingTimeline}` : ''}
                    </p>
                    <p className="mt-1 text-[11px] text-neutral-400">
                      {lead.source ? `Source: ${lead.source}` : ''}
                      {lead.utm?.utm_source ? ` · UTM: ${lead.utm.utm_source}/${lead.utm.utm_medium || '-'}/${lead.utm.utm_campaign || '-'}` : ''}
                    </p>
                    <p className="mt-2.5 text-sm leading-6 text-[#171717]">{lead.message}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        <BlogManager />
      </div>
    </main>
  );
}

type BlogEditor = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  read: string;
  image: string;
  alt: string;
  keywords: string;
  primaryKeyword: string;
  secondaryKeywords: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  publishedAt: string;
  indexable: boolean;
  schemaType: 'BlogPosting' | 'Article';
  faqs: string;
  authorName: string;
  authorRole: string;
  authorUrl: string;
  body: string;
};

const emptyBlogEditor = (): BlogEditor => ({
  id: '',
  title: '',
  category: 'Restaurant Business & Management',
  excerpt: '',
  read: '5 min read',
  image: '',
  alt: '',
  keywords: '',
  primaryKeyword: '',
  secondaryKeywords: '',
  seoTitle: '',
  seoDescription: '',
  canonicalUrl: '',
  publishedAt: new Date().toISOString().slice(0, 10),
  indexable: true,
  schemaType: 'BlogPosting',
  faqs: '[]',
  authorName: 'Sardaar Ji Dhaba Editorial Team',
  authorRole: 'Editorial Team',
  authorUrl: '',
  body: '',
});

function slugifyBlogTitle(title: string) {
  return title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 100);
}

function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editor, setEditor] = useState<BlogEditor>(emptyBlogEditor);
  const [selectedId, setSelectedId] = useState('');
  const [jsonInput, setJsonInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadPosts = async () => {
    const response = await fetch('/api/admin/blogs', { credentials: 'include' });
    if (!response.ok) throw new Error('Could not load blog posts.');
    const data = await response.json() as { posts: BlogPost[] };
    setPosts(data.posts);
  };

  useEffect(() => {
    loadPosts().catch((loadError: unknown) => {
      setError(loadError instanceof Error ? loadError.message : 'Could not load blog posts.');
    });
  }, []);

  const update = (key: keyof BlogEditor, value: string | boolean) => {
    setEditor((current) => ({ ...current, [key]: value }));
  };

  const selectPost = (post: BlogPost) => {
    setSelectedId(post.id);
    setEditor({
      id: post.id,
      title: post.title,
      category: post.category,
      excerpt: post.excerpt,
      read: post.read,
      image: post.image,
      alt: post.alt,
      keywords: post.keywords,
      primaryKeyword: post.primaryKeyword ?? '',
      secondaryKeywords: (post.secondaryKeywords ?? []).join(', '),
      seoTitle: post.seoTitle ?? '',
      seoDescription: post.seoDescription ?? '',
      canonicalUrl: post.canonicalUrl ?? '',
      publishedAt: post.publishedAt ?? '',
      indexable: post.indexable !== false,
      schemaType: post.schemaType ?? 'BlogPosting',
      faqs: JSON.stringify(post.faqs ?? [], null, 2),
      authorName: post.author?.name ?? '',
      authorRole: post.author?.role ?? '',
      authorUrl: post.author?.url ?? '',
      body: post.body.join('\n'),
    });
    setError('');
    setNotice('');
  };

  const importJson = () => {
    setError('');
    try {
      const parsed = JSON.parse(jsonInput) as Record<string, unknown>;
      const source = (parsed.blog && typeof parsed.blog === 'object' ? parsed.blog : parsed) as Record<string, unknown>;
      const body = Array.isArray(source.body)
        ? source.body.join('\n')
        : typeof source.body === 'string'
          ? source.body
          : typeof source.content === 'string'
            ? source.content
            : '';
      const title = String(source.title ?? '');
      const keywords = Array.isArray(source.keywords)
        ? source.keywords.join(', ')
        : String(source.keywords ?? '');
      const seo = source.seo && typeof source.seo === 'object' ? source.seo as Record<string, unknown> : {};
      const author = source.author && typeof source.author === 'object' ? source.author as Record<string, unknown> : {};
      const faqs = source.faqs ?? source.faq ?? [];
      setSelectedId('');
      setEditor({
        ...emptyBlogEditor(),
        id: String(source.id ?? source.slug ?? slugifyBlogTitle(title)),
        title,
        category: String(source.category ?? 'Restaurant Business & Management'),
        excerpt: String(source.excerpt ?? source.metaDescription ?? ''),
        read: String(source.read ?? '5 min read'),
        image: String(source.image ?? ''),
        alt: String(source.alt ?? source.imageAlt ?? ''),
        keywords,
        primaryKeyword: String(source.primaryKeyword ?? seo.primaryKeyword ?? ''),
        secondaryKeywords: Array.isArray(source.secondaryKeywords)
          ? source.secondaryKeywords.join(', ')
          : String(source.secondaryKeywords ?? ''),
        seoTitle: String(source.seoTitle ?? source.metaTitle ?? seo.title ?? ''),
        seoDescription: String(source.seoDescription ?? source.metaDescription ?? seo.description ?? ''),
        canonicalUrl: String(source.canonicalUrl ?? ''),
        publishedAt: String(source.publishedAt ?? new Date().toISOString().slice(0, 10)),
        indexable: source.indexable !== false,
        schemaType: source.schemaType === 'Article' ? 'Article' : 'BlogPosting',
        faqs: JSON.stringify(faqs, null, 2),
        authorName: String(author.name ?? source.authorName ?? 'Sardaar Ji Dhaba Editorial Team'),
        authorRole: String(author.role ?? source.authorRole ?? 'Editorial Team'),
        authorUrl: String(author.url ?? ''),
        body,
      });
      setNotice('Imported the JSON fields into the editor. Review them before saving.');
    } catch {
      setError('That data is not valid JSON. Paste a single blog object and try again.');
    }
  };

  const uploadImage = async (file?: File) => {
    if (!file) return;
    setError('');
    setNotice('');
    setImageBusy(true);
    try {
      const formData = new FormData();
      formData.set('image', file);
      const response = await fetch('/api/admin/blog-images', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      const result = await response.json() as { url?: string; message?: string };
      if (!response.ok || !result.url) throw new Error(result.message ?? 'Image upload failed.');
      update('image', result.url);
      if (!editor.alt) update('alt', file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
      setNotice('Image uploaded. Add descriptive alt text before publishing.');
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Image upload failed.');
    } finally {
      setImageBusy(false);
    }
  };

  const savePost = async (status: 'draft' | 'published') => {
    const form = document.getElementById('admin-blog-editor') as HTMLFormElement | null;
    if (!form?.reportValidity()) return;
    const slug = editor.id || slugifyBlogTitle(editor.title);
    if (stories.some((story) => story.id === slug) && selectedId !== slug) {
      setError('That URL is already used by a built-in article. Choose a different slug.');
      return;
    }
    setError('');
    setNotice('');
    setBusy(true);
    try {
      const faqs = JSON.parse(editor.faqs || '[]') as unknown;
      if (!Array.isArray(faqs)) throw new Error('FAQs must be a JSON array of question and answer objects.');
      const post = {
        id: slug,
        title: editor.title,
        category: editor.category,
        excerpt: editor.excerpt,
        read: editor.read,
        image: editor.image,
        alt: editor.alt,
        keywords: editor.keywords || editor.primaryKeyword,
        primaryKeyword: editor.primaryKeyword,
        secondaryKeywords: editor.secondaryKeywords.split(',').map((item) => item.trim()).filter(Boolean),
        seoTitle: editor.seoTitle,
        seoDescription: editor.seoDescription,
        canonicalUrl: editor.canonicalUrl,
        publishedAt: editor.publishedAt,
        indexable: editor.indexable,
        schemaType: editor.schemaType,
        faqs,
        author: { name: editor.authorName, role: editor.authorRole, ...(editor.authorUrl ? { url: editor.authorUrl } : {}) },
        body: editor.body.split(/\r?\n/).map((line) => line.trimEnd()).filter((line, index, lines) => line || (index > 0 && lines[index - 1] !== '')),
        status,
      };
      const response = await fetch('/api/admin/blogs', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      const result = await response.json() as { post?: BlogPost; message?: string };
      if (!response.ok || !result.post) throw new Error(result.message ?? 'Could not save blog post.');
      setSelectedId(result.post.id);
      setNotice(status === 'published' ? 'Article published and now available on the public blog.' : 'Draft saved. It is not visible to public readers yet.');
      await loadPosts();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save blog post.');
    } finally {
      setBusy(false);
    }
  };

  const fieldClass = 'mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/30 px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#D9A441]';
  const labelClass = 'block text-xs font-bold uppercase tracking-wide text-neutral-700';

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">Content Studio</p>
          <h2 className="mt-2 font-display text-3xl text-[#171717] md:text-4xl">Blog Publisher</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">Create drafts, upload article images, prepare search metadata and publish directly to the public blog.</p>
        </div>
        <button type="button" onClick={() => { setSelectedId(''); setEditor(emptyBlogEditor()); setError(''); setNotice(''); }} className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-bold text-white">
          <Plus size={16} /> New article
        </button>
      </div>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="rounded-xl border border-[#171717]/12 bg-white p-5">
          <h3 className="font-display text-xl text-[#171717]">Saved articles</h3>
          <div className="mt-4 space-y-2">
            {posts.length === 0 ? <p className="text-sm text-neutral-500">No admin-created articles yet.</p> : posts.map((post) => (
              <button key={post.id} type="button" onClick={() => selectPost(post)} className={`w-full rounded-lg border p-3 text-left ${selectedId === post.id ? 'border-[#D9A441] bg-[#D9A441]/10' : 'border-neutral-200 hover:bg-[#F7F1E7]/60'}`}>
                <span className="block line-clamp-2 text-sm font-bold text-[#171717]">{post.title}</span>
                <span className="mt-1 block font-mono-brand text-[10px] uppercase tracking-wide text-neutral-500">{post.status ?? 'published'} · {post.category}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="space-y-5">
          <details className="rounded-xl border border-[#171717]/12 bg-white">
            <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-bold text-[#171717]">
              <FileJson size={17} className="text-[#8E3028]" /> Import preformatted blog JSON
            </summary>
            <div className="px-5 pb-5">
              <p className="mb-3 text-xs leading-5 text-neutral-600">Paste one blog object. Supported fields include title, slug/id, category, excerpt, body or content, image, alt, SEO fields, keywords, author and FAQs.</p>
              <textarea value={jsonInput} onChange={(event) => setJsonInput(event.target.value)} rows={8} placeholder={'{\n  "title": "Article title",\n  "slug": "article-url",\n  "category": "Restaurant Business & Management",\n  "excerpt": "Short summary",\n  "seoTitle": "Search title",\n  "seoDescription": "Meta description",\n  "primaryKeyword": "restaurant menu planning",\n  "body": ["## Section one", "Article paragraph..."],\n  "faqs": [{"question": "Question?", "answer": "Answer."}]\n}'} className={`${fieldClass} font-mono-brand text-xs`} />
              <button type="button" onClick={importJson} className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-4 py-2 text-xs font-bold text-[#171717]"><FileJson size={14} /> Apply JSON to editor</button>
            </div>
          </details>

          <form id="admin-blog-editor" className="space-y-6 rounded-xl border border-[#171717]/12 bg-white p-5 md:p-7" onSubmit={(event) => event.preventDefault()}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
              <div>
                <h3 className="font-display text-2xl text-[#171717]">{selectedId ? 'Edit article' : 'Article details'}</h3>
                <p className="mt-1 text-xs text-neutral-500">Required fields are marked by the browser before saving.</p>
              </div>
              {selectedId && <span className="rounded-full bg-[#D9A441]/20 px-3 py-1 font-mono-brand text-[10px] uppercase tracking-wide text-[#8E3028]">{posts.find((post) => post.id === selectedId)?.status ?? 'published'}</span>}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className={`${labelClass} md:col-span-2`}>Article title
                <input required minLength={5} maxLength={180} value={editor.title} onChange={(event) => update('title', event.target.value)} className={fieldClass} placeholder="A clear, useful article title" />
              </label>
              <label className={labelClass}>URL slug
                <div className="mt-2 flex gap-2">
                  <input required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} value={editor.id} disabled={Boolean(selectedId)} onChange={(event) => update('id', event.target.value)} className={`${fieldClass} mt-0 disabled:bg-neutral-100`} placeholder="article-url-slug" />
                  <button type="button" disabled={Boolean(selectedId)} onClick={() => update('id', slugifyBlogTitle(editor.title))} className="shrink-0 rounded-lg border border-neutral-300 px-3 text-[10px] font-bold uppercase disabled:opacity-40">Generate</button>
                </div>
                {selectedId && <span className="mt-1 block font-normal normal-case text-neutral-500">The URL slug is fixed after the first save.</span>}
              </label>
              <label className={labelClass}>Category
                <input required maxLength={80} value={editor.category} onChange={(event) => update('category', event.target.value)} className={fieldClass} placeholder="Restaurant Business & Management" />
              </label>
              <label className={`${labelClass} md:col-span-2`}>Short summary / excerpt
                <textarea required maxLength={500} rows={3} value={editor.excerpt} onChange={(event) => update('excerpt', event.target.value)} className={fieldClass} />
              </label>
              <label className={labelClass}>Reading time
                <input maxLength={40} value={editor.read} onChange={(event) => update('read', event.target.value)} className={fieldClass} placeholder="5 min read" />
              </label>
              <label className={labelClass}>Publish date
                <input type="date" value={editor.publishedAt} onChange={(event) => update('publishedAt', event.target.value)} className={fieldClass} />
              </label>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-[#F7F1E7]/30 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-[#171717]">Featured image</h4>
                  <p className="mt-1 text-xs text-neutral-600">JPG, PNG or WebP · up to 5 MB</p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#171717] px-4 py-2 text-xs font-bold text-white">
                  <ImagePlus size={15} /> {imageBusy ? 'Uploading…' : 'Choose image'}
                  <input type="file" accept="image/jpeg,image/png,image/webp" disabled={imageBusy} onChange={(event) => { void uploadImage(event.target.files?.[0]); event.currentTarget.value = ''; }} className="sr-only" />
                </label>
              </div>
              {editor.image && <img src={editor.image} alt={editor.alt || 'Article image preview'} className="mt-4 max-h-64 w-full rounded-lg object-cover" />}
              <label className={`${labelClass} mt-4`}>Image URL
                <input required value={editor.image} onChange={(event) => update('image', event.target.value)} className={fieldClass} placeholder="Upload an image or paste a publicly accessible image URL" />
              </label>
              <label className={`${labelClass} mt-4`}>Descriptive image alt text
                <input required maxLength={300} value={editor.alt} onChange={(event) => update('alt', event.target.value)} className={fieldClass} placeholder="Describe the image for accessibility and search" />
              </label>
            </div>

            <section className="space-y-4 rounded-lg border border-neutral-200 p-4">
              <div>
                <h4 className="text-sm font-bold text-[#171717]">SEO &amp; search appearance</h4>
                <p className="mt-1 text-xs text-neutral-600">Set your search title, description, target keywords and canonical URL.</p>
              </div>
              <label className={labelClass}>SEO title <span className="font-normal normal-case text-neutral-500">({editor.seoTitle.length}/180)</span>
                <input maxLength={180} value={editor.seoTitle} onChange={(event) => update('seoTitle', event.target.value)} className={fieldClass} placeholder="Defaults to the article title" />
              </label>
              <label className={labelClass}>Meta description <span className="font-normal normal-case text-neutral-500">({editor.seoDescription.length}/320)</span>
                <textarea maxLength={320} rows={3} value={editor.seoDescription} onChange={(event) => update('seoDescription', event.target.value)} className={fieldClass} placeholder="Concise summary for search results" />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className={labelClass}>Primary keyword
                  <input maxLength={150} value={editor.primaryKeyword} onChange={(event) => update('primaryKeyword', event.target.value)} className={fieldClass} />
                </label>
                <label className={labelClass}>Secondary keywords <span className="font-normal normal-case text-neutral-500">(comma-separated)</span>
                  <input value={editor.secondaryKeywords} onChange={(event) => update('secondaryKeywords', event.target.value)} className={fieldClass} placeholder="keyword one, keyword two" />
                </label>
              </div>
              <label className={labelClass}>Canonical URL <span className="font-normal normal-case text-neutral-500">(optional)</span>
                <input type="url" value={editor.canonicalUrl} onChange={(event) => update('canonicalUrl', event.target.value)} className={fieldClass} placeholder="Defaults to this article's URL" />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className={labelClass}>Structured data type
                  <select value={editor.schemaType} onChange={(event) => update('schemaType', event.target.value as BlogEditor['schemaType'])} className={fieldClass}>
                    <option value="BlogPosting">BlogPosting</option><option value="Article">Article</option>
                  </select>
                </label>
                <label className="flex items-center gap-3 self-end rounded-lg border border-neutral-200 px-3.5 py-3 text-sm font-semibold text-[#171717]">
                  <input type="checkbox" checked={editor.indexable} onChange={(event) => update('indexable', event.target.checked)} className="h-4 w-4 accent-[#8E3028]" />
                  Allow search engines to index this article
                </label>
              </div>
            </section>

            <section className="space-y-4 rounded-lg border border-neutral-200 p-4">
              <div>
                <h4 className="text-sm font-bold text-[#171717]">AEO &amp; author information</h4>
                <p className="mt-1 text-xs text-neutral-600">Add clear question-and-answer content for readers and FAQ structured data.</p>
              </div>
              <label className={labelClass}>FAQs as JSON array
                <textarea rows={6} value={editor.faqs} onChange={(event) => update('faqs', event.target.value)} className={`${fieldClass} font-mono-brand text-xs`} placeholder={'[{"question":"What is menu engineering?","answer":"It is a way to review menu item popularity and contribution."}]'} />
              </label>
              <div className="grid gap-4 md:grid-cols-3">
                <label className={labelClass}>Author name
                  <input maxLength={100} value={editor.authorName} onChange={(event) => update('authorName', event.target.value)} className={fieldClass} />
                </label>
                <label className={labelClass}>Author role
                  <input maxLength={120} value={editor.authorRole} onChange={(event) => update('authorRole', event.target.value)} className={fieldClass} />
                </label>
                <label className={labelClass}>Author profile URL
                  <input type="url" value={editor.authorUrl} onChange={(event) => update('authorUrl', event.target.value)} className={fieldClass} placeholder="https://" />
                </label>
              </div>
            </section>

            <label className={labelClass}>Article body <span className="font-normal normal-case text-neutral-500">(Markdown headings: ## and ###; list lines: - item)</span>
              <textarea required minLength={20} rows={22} value={editor.body} onChange={(event) => update('body', event.target.value)} className={`${fieldClass} font-mono-brand text-xs leading-6`} placeholder={'## Introduction\nWrite a short opening paragraph.\n\n## First section\nExplain the topic in detail.\n- First point\n- Second point'} />
            </label>

            {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-[#8E3028]">{error}</p>}
            {notice && <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{notice}</p>}
            <div className="flex flex-wrap justify-end gap-3 border-t border-neutral-200 pt-4">
              <button type="button" disabled={busy || imageBusy} onClick={() => void savePost('draft')} className="inline-flex items-center gap-2 rounded-full border border-[#171717]/25 px-5 py-3 text-sm font-bold text-[#171717] disabled:opacity-50">
                <Save size={15} /> {busy ? 'Saving…' : 'Save draft'}
              </button>
              <button type="button" disabled={busy || imageBusy} onClick={() => void savePost('published')} className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-3 text-sm font-bold text-[#171717] disabled:opacity-50">
                <Save size={15} /> {busy ? 'Saving…' : 'Publish article'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
