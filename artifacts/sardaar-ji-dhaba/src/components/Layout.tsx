import { type ComponentProps, type ReactNode, useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Utensils,
  X,
} from 'lucide-react';
import { Link as WouterLink, useLocation } from 'wouter';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SeoSchema } from '@/components/SeoSchema';
import { business } from '@/config/business';
import { brand } from '@/data/content';
import { getFaqItems, type FaqItem } from '@/data/faqs';
import { getSeoMetadata } from '@/data/seo';
import { loadOptionalAnalytics, trackEvent } from '@/lib/analytics';

export function canonicalPath(path: string) {
  const suffixIndex = path.search(/[?#]/);
  const pathname = suffixIndex < 0 ? path : path.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? '' : path.slice(suffixIndex);
  if (!pathname.startsWith('/') || pathname === '/' || pathname.endsWith('/')) return path;
  return `${pathname}/${suffix}`;
}

export function normalizeCanonicalUrl(value: string) {
  const url = new URL(value, brand.siteUrl);
  url.pathname = canonicalPath(url.pathname);
  return url.href;
}

export function Link(props: ComponentProps<typeof WouterLink>) {
  if (typeof props.href !== 'string') return <WouterLink {...props} />;
  return <WouterLink {...props} href={canonicalPath(props.href)} />;
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, name);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function Meta({
  title,
  description = 'Sardaar Ji Dhaba serves authentic Punjabi and North Indian hospitality in Noida and Prayagraj since 2018.',
  image = '/images/og/home-1200x630.jpg',
  type = 'website',
  canonical: canonicalOverride,
}: {
  title: string;
  description?: string;
  image?: string;
  type?: string;
  canonical?: string;
}) {
  const [location] = useLocation();
  const seo = getSeoMetadata(location);

  useEffect(() => {
    const route = location === '/' ? '/' : location.replace(/\/+$/, '');
    const canonical = normalizeCanonicalUrl(canonicalOverride ?? `${brand.siteUrl}${route === '/' ? '/' : `${route}/`}`);
    const pageTitle = seo?.title ?? title;
    const pageDescription = seo?.description ?? description;
    const pageImage = seo?.image ?? image;
    const pageType = seo?.type ?? type;
    const absoluteImage = pageImage.startsWith('http') ? pageImage : `${brand.siteUrl}${pageImage}`;

    document.title = pageTitle;
    setMeta('description', pageDescription);
    setMeta('og:type', pageType, 'property');
    setMeta('og:title', pageTitle, 'property');
    setMeta('og:description', pageDescription, 'property');
    setMeta('og:url', canonical, 'property');
    setMeta('og:image', absoluteImage, 'property');
    setMeta('twitter:title', pageTitle);
    setMeta('twitter:description', pageDescription);
    setMeta('twitter:image', absoluteImage);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;
  }, [canonicalOverride, description, image, location, seo, title, type]);

  return null;
}

export function PageIntro({
  eyebrow,
  title,
  copy,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  dark?: boolean;
}) {
  return (
    <section className={dark ? 'bg-[#171717] text-[#F7F1E7]' : 'bg-[#F7F1E7] text-[#171717]'}>
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="max-w-3xl fade-up">
          <p className={`font-mono-brand text-[11px] uppercase tracking-[.22em] ${dark ? 'text-[#D9A441]' : 'text-[#8E3028]'}`}>
            {eyebrow}
          </p>
          <h1 className="mt-4 text-balance font-display text-4xl leading-[1.02] tracking-[-.04em] sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className={`mt-5 max-w-2xl text-base leading-7 md:text-lg ${dark ? 'text-[#F7F1E7]/75' : 'text-neutral-600'}`}>
            {copy}
          </p>
        </div>
      </div>
    </section>
  );
}

function Breadcrumbs({ route }: { route: string }) {
  const clean = route === '/' ? '/' : route.replace(/\/+$/, '');
  if (clean === '/' || clean === '/admin') return null;

  const crumbs: { label: string; href: string }[] = [{ label: 'Home', href: '/' }];
  if (clean.startsWith('/franchise/')) {
    crumbs.push({ label: 'Franchise', href: '/franchise' });
  } else if (clean.startsWith('/locations/')) {
    crumbs.push({ label: 'Locations', href: '/locations' });
  } else if (clean.startsWith('/blog/')) {
    crumbs.push({ label: 'Blog', href: '/blog' });
  }

  const labelMap: Record<string, string> = {
    '/franchise': 'Franchise',
    '/franchise/formats': 'Formats & Cost',
    '/franchise/process': 'Franchise Process',
    '/franchise/apply': 'Apply for Franchise',
    '/why-sardaar-ji': 'Why Sardaar Ji',
    '/about': 'Our Story',
    '/menu': 'Menu',
    '/gallery': 'Gallery',
    '/locations': 'Locations',
    '/locations/noida': 'Noida',
    '/locations/prayagraj': 'Prayagraj',
    '/blog': 'Blog',
    '/success-story': 'Success Story',
    '/restaurant-consulting': 'Restaurant Consulting',
    '/contact': 'Contact',
    '/privacy-policy': 'Privacy Policy',
    '/terms-and-conditions': 'Terms & Conditions',
  };

  const currentLabel = labelMap[clean] ?? clean.split('/').filter(Boolean).pop()?.replaceAll('-', ' ') ?? '';
  crumbs.push({ label: currentLabel, href: clean });

  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#171717]/10 bg-[#F7F1E7]">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-5 py-2.5 text-xs text-neutral-600 lg:px-8">
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <li key={crumb.href} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight size={12} className="text-neutral-400" aria-hidden="true" />}
              {isLast ? (
                <span className="font-semibold capitalize text-[#171717]" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className="hover:text-[#8E3028] hover:underline">
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  const nav: [string, string][] = [
    ['/franchise', 'Franchise'],
    ['/franchise/formats', 'Formats'],
    ['/why-sardaar-ji', 'Why Sardaar Ji'],
    ['/menu', 'Menu'],
    ['/locations', 'Locations'],
    ['/about', 'Our Story'],
    ['/blog', 'Blog'],
  ];

  const isActive = (href: string) => {
    const clean = location === '/' ? '/' : location.replace(/\/+$/, '');
    if (href === '/franchise') return clean === '/franchise' || clean === '/franchise/process';
    return clean === href || (href === '/locations' && clean.startsWith('/locations/')) || (href === '/blog' && clean.startsWith('/blog/'));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#171717]/10 bg-[#F7F1E7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" data-testid="link-home-logo">
          <img
            src={brand.logo}
            alt="Sardaar Ji Dhaba logo"
            width="44"
            height="44"
            loading="eager"
            className="h-11 w-11 rounded-full border border-[#D9A441]/50 object-cover transition-transform group-hover:scale-105"
          />
          <span className="leading-none">
            <span className="block font-display text-xl font-bold tracking-[-.03em] text-[#171717]">
              Sardaar Ji Dhaba
            </span>
            <span className="font-mono-brand text-[9px] uppercase tracking-[.22em] text-[#8E3028]">
              Est. {business.established} · Modern Punjabi Hospitality
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => {
                if (href === '/menu') void trackEvent('menu_view', 'header-nav');
                if (href === '/locations') void trackEvent('location_click', 'header-nav');
              }}
              className={`text-sm font-semibold transition-colors hover:text-[#8E3028] ${
                isActive(href) ? 'text-[#8E3028]' : 'text-[#171717]/80'
              }`}
              data-testid={`link-nav-${label.toLowerCase().replaceAll(' ', '-')}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={brand.whatsapp}
            onClick={() => void trackEvent('whatsapp_click', 'header')}
            target="_blank"
            rel="noreferrer"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#D9A441] hover:bg-[#D9A441]"
            aria-label="Chat on WhatsApp"
            data-testid="link-whatsapp-header"
          >
            <MessageCircle size={17} />
          </a>
          <Link
            href="/franchise/apply"
            onClick={() => void trackEvent('franchise_cta_click', 'header')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A441] px-5 py-2.5 text-sm font-bold text-[#171717] shadow-sm transition-transform hover:-translate-y-0.5"
            data-testid="link-franchise-header"
          >
            Apply for Franchise <ArrowRight size={14} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#171717]/20 bg-white text-[#171717] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          data-testid="button-toggle-menu"
        >
          {open ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#171717]/10 bg-[#F7F1E7] px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {[
              ['/franchise', 'Franchise Opportunity'],
              ['/franchise/formats', 'Franchise Formats & Cost'],
              ['/franchise/process', '7-Step Process'],
              ['/why-sardaar-ji', 'Why Sardaar Ji Dhaba'],
              ['/menu', 'Menu'],
              ['/locations', 'Noida & Prayagraj Locations'],
              ['/gallery', 'Gallery'],
              ['/about', 'Our Story'],
              ['/blog', 'Blog & Guides'],
              ['/contact', 'Contact Us'],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-[#171717]/10 py-3 text-base font-semibold text-[#171717]"
                data-testid={`link-mobile-${label.toLowerCase().replaceAll(/\s+/g, '-')}`}
              >
                {label}
                <ChevronRight size={16} className="text-[#8E3028]" />
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/franchise/apply"
                onClick={() => {
                  setOpen(false);
                  void trackEvent('franchise_cta_click', 'mobile-drawer');
                }}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#D9A441] px-4 py-3 text-xs font-bold text-[#171717]"
                data-testid="link-franchise-mobile-header"
              >
                Apply Now <ArrowRight size={14} />
              </Link>
              <a
                href={`tel:${brand.phoneLink}`}
                onClick={() => void trackEvent('phone_click', 'mobile-drawer')}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[#171717]/20 bg-white px-4 py-3 text-xs font-bold text-[#171717]"
                data-testid="link-call-mobile"
              >
                <Phone size={14} /> Call Us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#171717] text-[#F7F1E7]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.35fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <img
              src={brand.logo}
              alt="Sardaar Ji Dhaba logo"
              width="44"
              height="44"
              loading="lazy"
              decoding="async"
              className="h-11 w-11 rounded-full border border-[#D9A441]/50 object-cover"
            />
            <div>
              <span className="block font-display text-2xl text-white">Sardaar Ji Dhaba</span>
              <span className="font-mono-brand text-[9px] uppercase tracking-[.2em] text-[#D9A441]">
                Since {business.established} · Noida &amp; Prayagraj
              </span>
            </div>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#F7F1E7]/70">
            Authentic Punjabi and North Indian hospitality, serving families since 2018 and expanding through structured restaurant franchises across India.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={brand.whatsapp}
              onClick={() => void trackEvent('whatsapp_click', 'footer')}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#F7F1E7] transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              aria-label="WhatsApp"
              data-testid="link-whatsapp-footer"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#F7F1E7] transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              aria-label="Instagram"
              data-testid="link-instagram-footer"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Franchise</p>
          <div className="flex flex-col gap-3 text-sm text-[#F7F1E7]/75">
            <Link href="/franchise" className="hover:text-[#D9A441]" data-testid="link-footer-franchise">Franchise Overview</Link>
            <Link href="/franchise/formats" className="hover:text-[#D9A441]" data-testid="link-footer-formats">Formats &amp; Investment</Link>
            <Link href="/franchise/process" className="hover:text-[#D9A441]" data-testid="link-footer-process">7-Step Process</Link>
            <Link href="/why-sardaar-ji" className="hover:text-[#D9A441]" data-testid="link-footer-why">Why Sardaar Ji</Link>
            <Link href="/franchise/apply" className="font-semibold text-[#D9A441] hover:underline" data-testid="link-footer-apply">Apply for Franchise</Link>
            <Link href="/restaurant-consulting" className="hover:text-[#D9A441]" data-testid="link-footer-consulting">RestroGrowth Consulting</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Dining &amp; Brand</p>
          <div className="flex flex-col gap-3 text-sm text-[#F7F1E7]/75">
            <Link href="/menu" className="hover:text-[#D9A441]" data-testid="link-footer-menu">Explore Our Menu</Link>
            <Link href="/locations/noida" className="hover:text-[#D9A441]" data-testid="link-footer-noida">Noida Outlet</Link>
            <Link href="/locations/prayagraj" className="hover:text-[#D9A441]" data-testid="link-footer-prayagraj">Prayagraj Outlet</Link>
            <Link href="/about" className="hover:text-[#D9A441]" data-testid="link-footer-about">Our Story</Link>
            <Link href="/gallery" className="hover:text-[#D9A441]" data-testid="link-footer-gallery">Photo Gallery</Link>
            <Link href="/blog" className="hover:text-[#D9A441]" data-testid="link-footer-blog">Blog &amp; Guides</Link>
            <Link href="/success-story" className="hover:text-[#D9A441]" data-testid="link-footer-success">Success Story</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Connect</p>
          <div className="flex flex-col gap-3 text-sm text-[#F7F1E7]/75">
            <a href={`tel:${brand.phoneLink}`} onClick={() => void trackEvent('phone_click', 'footer')} className="hover:text-[#D9A441]" data-testid="link-footer-phone">{brand.phone}</a>
            <a href={`mailto:${brand.email}`} className="break-all hover:text-[#D9A441]" data-testid="link-footer-email">{brand.email}</a>
            <Link href="/contact" className="hover:text-[#D9A441]" data-testid="link-footer-contact">Contact Page</Link>
            <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-[#D9A441]">{brand.instagram}</a>
            <a href={business.social.zomatoUrl ?? '#'} target="_blank" rel="noreferrer" className="hover:text-[#D9A441]">Zomato Prayagraj</a>
          </div>
        </div>
      </div>

      {business.outlets.some((outlet) => outlet.fssaiLicenseNumber) && (
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 px-5 py-5 text-xs text-[#F7F1E7]/70 lg:px-8">
            {business.outlets
              .filter((outlet) => outlet.fssaiLicenseNumber)
              .map((outlet) => (
                <div key={outlet.id}>
                  <span className="font-semibold">{outlet.city} FSSAI Licence/Registration No.:</span> {outlet.fssaiLicenseNumber}
                </div>
              ))}
          </div>
        </div>
      )}

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-[#F7F1E7]/55 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© {new Date().getFullYear()} Sardaar Ji Dhaba · Est. {business.established} · Noida &amp; Prayagraj.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-[#D9A441]" data-testid="link-privacy-footer">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#D9A441]" data-testid="link-terms-footer">Terms &amp; Conditions</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-preferences'))}
              className="text-left hover:text-[#D9A441]"
            >
              Cookie preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section className="border-t border-[#171717]/10 bg-[#F7F1E7] py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <p className="font-mono-brand text-[10px] uppercase tracking-[.22em] text-[#8E3028]">Answers &amp; Transparency</p>
        <h2 className="mt-3 font-display text-3xl tracking-[-.03em] text-[#171717] md:text-5xl">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="mt-8 divide-y divide-[#171717]/12 rounded-xl border border-[#171717]/12 bg-white px-6">
          {items.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`} className="border-0">
              <AccordionTrigger
                className="py-5 text-left text-base font-semibold text-[#171717] no-underline hover:text-[#8E3028] hover:no-underline"
                data-testid={`faq-trigger-${index}`}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-3xl pb-5 text-sm leading-7 text-neutral-600">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={brand.whatsapp}
      onClick={() => void trackEvent('whatsapp_click', 'floating-button')}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp Sardaar Ji Dhaba"
      data-testid="floating-whatsapp-button"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-[#D9A441]/60 bg-[#171717] px-5 py-3 text-xs font-bold text-[#F7F1E7] shadow-xl transition-transform hover:-translate-y-1 md:inline-flex"
    >
      <MessageCircle size={18} className="text-[#D9A441]" />
      <span>WhatsApp Enquiry</span>
    </a>
  );
}

function MobileActionBar() {
  const [location] = useLocation();
  const clean = location === '/' ? '/' : location.replace(/\/+$/, '');
  const isDiningPage = clean.startsWith('/locations') || clean === '/menu';

  if (isDiningPage) {
    return (
      <nav
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-[#171717]/15 bg-[#F7F1E7]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(23,23,23,0.12)] backdrop-blur-md md:hidden"
        aria-label="Restaurant quick actions"
      >
        <Link
          href="/menu"
          onClick={() => void trackEvent('menu_view', 'mobile-bar')}
          className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#171717]"
          data-testid="link-mobile-menu"
        >
          <Utensils size={16} /> Menu
        </Link>
        <a
          href={`tel:${brand.phoneLink}`}
          onClick={() => void trackEvent('phone_click', 'mobile-bar')}
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-[#D9A441] text-[10px] font-bold uppercase tracking-wide text-[#171717]"
          data-testid="link-mobile-call"
        >
          <Phone size={16} /> Call
        </a>
        <Link
          href="/locations"
          onClick={() => void trackEvent('location_click', 'mobile-bar')}
          className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#171717]"
          data-testid="link-mobile-directions"
        >
          <MapPin size={16} /> Outlets
        </Link>
        <a
          href={brand.whatsapp}
          onClick={() => void trackEvent('whatsapp_click', 'mobile-bar')}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#171717]"
          data-testid="link-mobile-whatsapp"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
      </nav>
    );
  }

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-[#171717]/15 bg-[#171717] pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(23,23,23,0.2)] md:hidden"
      aria-label="Franchise enquiry actions"
    >
      <Link
        href="/franchise/apply"
        onClick={() => void trackEvent('franchise_cta_click', 'mobile-sticky-bar')}
        className="flex min-h-14 items-center justify-center gap-2 bg-[#D9A441] px-3 text-xs font-bold text-[#171717]"
        data-testid="link-mobile-franchise-apply"
      >
        Apply for Franchise <ArrowRight size={15} />
      </Link>
      <a
        href={brand.whatsapp}
        onClick={() => void trackEvent('whatsapp_click', 'mobile-sticky-bar')}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-14 items-center justify-center gap-2 px-3 text-xs font-bold text-[#F7F1E7]"
        data-testid="link-mobile-franchise-whatsapp"
      >
        <MessageCircle size={16} className="text-[#D9A441]" /> WhatsApp Enquiry
      </a>
    </nav>
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const storedChoice = window.localStorage.getItem('sardaar_cookie_consent');
    if (storedChoice === 'accepted') loadOptionalAnalytics();
    setVisible(storedChoice !== 'accepted' && storedChoice !== 'rejected');
    const openPreferences = () => setVisible(true);
    window.addEventListener('open-cookie-preferences', openPreferences);
    return () => window.removeEventListener('open-cookie-preferences', openPreferences);
  }, []);

  const choose = (accepted: boolean) => {
    window.localStorage.setItem('sardaar_cookie_consent', accepted ? 'accepted' : 'rejected');
    const analyticsWindow = window as Window & {
      gtag?: (...args: unknown[]) => void;
    };
    if (accepted) {
      loadOptionalAnalytics();
    } else {
      analyticsWindow.gtag?.('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <aside
      className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-3xl rounded-xl border border-[#171717]/15 bg-white p-5 text-[#171717] shadow-2xl md:bottom-5 md:p-6"
      aria-label="Cookie preferences"
      aria-live="polite"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-xl">Your privacy choices</h2>
          <p className="mt-1 text-xs leading-5 text-neutral-600">
            We use essential storage to remember your choice. Optional Google Analytics, Tag Manager and first-party interaction tracking run only if you accept. Read our{' '}
            <a href="/privacy-policy/" className="font-semibold text-[#8E3028] underline">
              privacy policy
            </a>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => choose(false)}
            className="rounded-full border border-[#171717]/20 px-4 py-2 text-xs font-bold text-[#171717]"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="rounded-full bg-[#D9A441] px-4 py-2 text-xs font-bold text-[#171717]"
          >
            Accept optional
          </button>
        </div>
      </div>
    </aside>
  );
}

export function Shell({
  children,
  showBreadcrumbs = true,
}: {
  children: ReactNode;
  showBreadcrumbs?: boolean;
}) {
  const [location] = useLocation();
  const faqItems = getFaqItems(location);

  return (
    <>
      <Header />
      {showBreadcrumbs && <Breadcrumbs route={location} />}
      <main className="min-h-[60vh]">
        {children}
        {faqItems.length > 0 && <FaqSection items={faqItems} />}
      </main>
      <SeoSchema route={location} />
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </>
  );
}
