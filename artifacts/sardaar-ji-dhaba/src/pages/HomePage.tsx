import { ArrowRight, ArrowUpRight, BadgeCheck, Clock3, MapPin, MessageCircle, ShieldCheck, Store, Utensils } from 'lucide-react';
import { FranchiseHeroQuickForm } from '@/components/FranchiseApplicationForm';
import { Link, Meta, Shell } from '@/components/Layout';
import { OptimizedImage, PhotoArt } from '@/components/OptimizedImage';
import { business } from '@/config/business';
import { brand, locations } from '@/data/content';
import { franchiseDisclaimer, franchiseFee, franchiseFormats, franchiseProcessSteps, franchiseRoyalty, formatRupees } from '@/data/franchise';
import { trackEvent } from '@/lib/analytics';

const signatureDishes = [
  {
    name: 'Dal Makhani',
    subtitle: 'Slow-simmered black lentils finished with butter & cream',
    image: '/images/blog/restaurant-style-dal-makhani.png',
    alt: 'Slow-cooked Punjabi Dal Makhani served with naan at Sardaar Ji Dhaba',
  },
  {
    name: 'Butter Chicken',
    subtitle: 'Tandoor-charred chicken in silky makhani tomato gravy',
    image: '/images/blog/restaurant-style-butter-chicken.png',
    alt: 'Butter Chicken in copper bowl with tandoori naan',
  },
  {
    name: 'Paneer Tikka',
    subtitle: 'Smoky marinated paneer cubes with bell peppers & mint chutney',
    image: '/images/blog/restaurant-style-paneer-tikka.png',
    alt: 'Charred Paneer Tikka skewers with chutney and onion rings',
  },
  {
    name: 'Tandoori Chicken',
    subtitle: 'Clay-oven roasted chicken marinated in spiced hung curd',
    image: '/images/blog/restaurant-style-tandoori-chicken.png',
    alt: 'Smoky Tandoori Chicken with lemon wedges and onion rings',
  },
  {
    name: 'Garlic Naan',
    subtitle: 'Blistered tandoor bread brushed with roasted garlic butter',
    image: '/images/blog/restaurant-style-garlic-naan.png',
    alt: 'Freshly baked Garlic Naan brushed with butter and coriander',
  },
  {
    name: 'Signature Punjabi Thali',
    subtitle: 'A generous table spread of curries, breads, salad & chutney',
    image: '/images/restaurant/signature-thali.jpg',
    alt: 'Sardaar Ji Dhaba signature Punjabi thali platter',
  },
];

const galleryPreview = [
  {
    src: '/images/restaurant/sardaar-ji-storefront-day.jpg',
    alt: 'Sardaar Ji Dhaba restaurant exterior facade during the day',
    label: 'Real Storefront',
  },
  {
    src: '/images/restaurant/dining-room.jpg',
    alt: 'Guests dining inside Sardaar Ji Dhaba',
    label: 'Warm Dining Room',
  },
  {
    src: '/images/restaurant/dining-table-service.jpg',
    alt: 'Fresh Punjabi curry and tandoori roti served at Sardaar Ji Dhaba',
    label: 'Table Service',
  },
  {
    src: '/images/people/family-table.jpg',
    alt: 'Family celebrating an occasion at Sardaar Ji Dhaba',
    label: 'Family Celebrations',
  },
];

export default function HomePage() {
  return (
    <Shell showBreadcrumbs={false}>
      <Meta
        title="Sardaar Ji Dhaba | Punjabi Restaurant & Franchise"
        description="A Taste of Punjab. A Legacy of Hospitality. Established in 2018 across Noida and Prayagraj, explore authentic Punjabi dining and structured restaurant franchise opportunities."
        image="/images/og/home-1200x630.jpg"
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#171717] text-[#F7F1E7]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#D9A441]/15" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full border border-[#8E3028]/25" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.12fr_.88fr] lg:px-8 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/30 bg-white/5 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D9A441]" />
              <span className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">
                Established {business.established} · Noida &amp; Prayagraj
              </span>
            </div>

            <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-.04em] text-white sm:text-6xl lg:text-[4.25rem]">
              A Taste of Punjab. <span className="text-[#D9A441]">A Legacy of Hospitality.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#F7F1E7]/80 md:text-lg">
              Bringing authentic Punjabi and North Indian hospitality to more cities across India.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/franchise"
                onClick={() => void trackEvent('franchise_cta_click', 'home-hero-primary')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717] shadow-lg transition-transform hover:-translate-y-0.5"
                data-testid="link-home-hero-franchise"
              >
                Explore Franchise Opportunities <ArrowRight size={16} />
              </Link>
              <Link
                href="/menu"
                onClick={() => void trackEvent('menu_view', 'home-hero-secondary')}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
                data-testid="link-home-hero-menu"
              >
                Explore Our Menu <Utensils size={16} />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="font-mono-brand text-[10px] uppercase tracking-[.16em] text-[#D9A441]">Heritage</p>
                <p className="mt-1 font-display text-lg text-white sm:text-xl">Since {business.established}</p>
              </div>
              <div>
                <p className="font-mono-brand text-[10px] uppercase tracking-[.16em] text-[#D9A441]">Operating Cities</p>
                <p className="mt-1 font-display text-lg text-white sm:text-xl">Noida &amp; Prayagraj</p>
              </div>
              <div>
                <p className="font-mono-brand text-[10px] uppercase tracking-[.16em] text-[#D9A441]">Formats</p>
                <p className="mt-1 font-display text-lg text-white sm:text-xl">₹10–40 Lakh*</p>
              </div>
            </div>
          </div>

          <div id="franchise-enquiry" className="scroll-mt-24">
            <FranchiseHeroQuickForm />
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction & Real Photography Banner */}
      <section className="border-b border-[#171717]/10 bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <PhotoArt
              src="/images/restaurant/signature-thali.jpg"
              alt="Signature Punjabi thali with paneer, curry, naan and chutneys at Sardaar Ji Dhaba"
              label="Signature Thali"
              className="min-h-[280px] rounded-xl sm:col-span-2 sm:min-h-[340px]"
              priority
            />
            <PhotoArt
              src="/images/restaurant/sardaar-ji-storefront-day.jpg"
              alt="Sardaar Ji Dhaba storefront exterior"
              label="Operating Outlet"
              className="min-h-[190px] rounded-xl"
            />
            <PhotoArt
              src="/images/restaurant/dining-room.jpg"
              alt="Busy Sardaar Ji Dhaba dining room"
              label="Family Dining"
              className="min-h-[190px] rounded-xl"
            />
          </div>

          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
              Real Operating Brand · Est. {business.established}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-[-.03em] text-[#171717] md:text-5xl">
              Built in real kitchens, around real family tables.
            </h2>
            <p className="mt-6 text-base leading-7 text-neutral-700">
              Since 2018, Sardaar Ji Dhaba has served authentic Punjabi and North Indian comfort food across Noida and Prayagraj. What began with a commitment to slow-cooked gravies, smoky clay-oven tandoor flavours and generous portions has grown into an operating restaurant brand ready for disciplined city expansion.
            </p>
            <p className="mt-4 text-base leading-7 text-neutral-700">
              Whether you are visiting our tables with your family tonight or evaluating a structured restaurant business for your city, every plate and every process reflects real hospitality operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/why-sardaar-ji"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-[#F7F1E7] transition-transform hover:-translate-y-0.5"
              >
                Why Entrepreneurs Choose Us <ArrowRight size={15} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] hover:border-[#8E3028]"
              >
                Read Our Story <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Authentic Punjabi & North Indian Food Showcase */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">The Kitchen &amp; Menu</p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
                Signature Punjabi Classics Guests Return For
              </h2>
            </div>
            <Link
              href="/menu"
              onClick={() => void trackEvent('menu_view', 'home-food-showcase')}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3 text-sm font-bold text-[#171717] hover:border-[#D9A441] hover:bg-[#D9A441]"
            >
              View Full Menu <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {signatureDishes.map((dish) => (
              <article key={dish.name} className="group overflow-hidden rounded-xl border border-[#171717]/10 bg-[#F7F1E7]/55 transition-shadow hover:shadow-lg">
                <div className="relative h-56 overflow-hidden bg-[#171717]">
                  <OptimizedImage
                    src={dish.image}
                    alt={dish.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl text-[#171717]">{dish.name}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-neutral-600">{dish.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Sardaar Ji Dhaba */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
              Why Entrepreneurs Choose Sardaar Ji Dhaba
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
              An Authentic Food Identity Backed by Structured Systems
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              [
                '01',
                'Operating Since 2018',
                'Real restaurants in Noida and Prayagraj testing menus, portions, packaging and guest hospitality daily.',
              ],
              [
                '02',
                'Three Defined Formats',
                'Choose Express (300–500 sq. ft.), Classic (700–1,000 sq. ft.) or Premium (1,200–1,800 sq. ft.) to fit your market.',
              ],
              [
                '03',
                'Standardised Recipes & SOPs',
                'Documented spice ratios, portion controls, kitchen checklists and service routines for consistent taste.',
              ],
              [
                '04',
                'Training & Launch Support',
                'Site layout guidance, staff onboarding, pre-opening checks and delivery-platform launch assistance.',
              ],
            ].map(([num, title, copy]) => (
              <article key={title} className="rounded-xl border border-[#171717]/10 bg-white p-6 shadow-sm">
                <span className="font-mono-brand text-xs font-medium text-[#8E3028]">{num}</span>
                <h3 className="mt-5 font-display text-2xl text-[#171717]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Franchise Opportunity & Three Format Cards */}
      <section className="bg-[#171717] py-16 text-[#F7F1E7] lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#D9A441]">
                Franchise Expansion Programme
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-white md:text-5xl">
                Three Structured Formats for Indian Cities
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#F7F1E7]/75 md:text-base">
                Transparent FOFO commercial terms: {formatRupees(franchiseFee)} one-time franchise fee (included in the indicative investments below) and {franchiseRoyalty} royalty.
              </p>
            </div>
            <Link
              href="/franchise/formats"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D9A441]/50 px-5 py-2.5 text-xs font-bold text-[#D9A441] hover:bg-[#D9A441] hover:text-[#171717]"
            >
              Compare Full Table <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {franchiseFormats.map((format, index) => (
              <article
                key={format.id}
                className={`flex flex-col overflow-hidden rounded-xl border bg-[#F7F1E7] text-[#171717] ${
                  index === 1 ? 'border-[#D9A441] ring-2 ring-[#D9A441]/40' : 'border-white/10'
                }`}
              >
                <div className="relative h-48 overflow-hidden bg-[#171717]">
                  <OptimizedImage src={format.image} alt={format.imageAlt} className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#171717]/90 px-3 py-1 font-mono-brand text-[10px] uppercase tracking-[.16em] text-[#D9A441]">
                    {format.tagline}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl text-[#171717]">{format.name}</h3>
                    <span className="font-mono-brand text-xs text-[#8E3028]">0{index + 1}</span>
                  </div>
                  <p className="mt-3 font-display text-3xl text-[#8E3028]">{format.investment}</p>
                  <p className="text-[11px] text-neutral-500">Indicative investment (incl. ₹3L franchise fee)</p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#171717]/12 py-4 text-xs">
                    <div>
                      <dt className="font-mono-brand uppercase tracking-wider text-neutral-500">Space</dt>
                      <dd className="mt-1 font-bold text-[#171717]">{format.area}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-brand uppercase tracking-wider text-neutral-500">Seating</dt>
                      <dd className="mt-1 font-bold text-[#171717]">{format.seating}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 space-y-2 text-xs leading-5 text-neutral-700">
                    {format.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <BadgeCheck size={14} className="mt-0.5 shrink-0 text-[#8E3028]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/franchise/apply?format=${encodeURIComponent(format.name)}#application-form`}
                    onClick={() => {
                      void trackEvent('format_select', format.name);
                      void trackEvent('franchise_cta_click', `home-card-${format.id}`);
                    }}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#D9A441] px-5 py-3 text-sm font-bold text-[#171717] transition-transform hover:-translate-y-0.5"
                    data-testid={`link-home-format-${format.id}`}
                  >
                    Apply for {format.name} <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-6 text-[#F7F1E7]/60">
            * {franchiseDisclaimer} Property purchase, commercial rent, security deposit and applicable taxes are excluded from indicative investment estimates.
          </p>
        </div>
      </section>

      {/* 6. Existing Operating Locations */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
                Visit Our Real Restaurants
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
                Operating Outlets in Noida &amp; Prayagraj
              </h2>
            </div>
            <Link
              href="/locations"
              onClick={() => void trackEvent('location_click', 'home-all-locations')}
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#8E3028] underline underline-offset-4"
            >
              View All Outlet Details <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {locations.map((loc) => (
              <article key={loc.id} className="overflow-hidden rounded-xl border border-[#171717]/12 bg-white shadow-sm">
                <PhotoArt
                  src={loc.image}
                  alt={`Sardaar Ji Dhaba ${loc.city} restaurant`}
                  label={`${loc.city} Outlet`}
                  className="min-h-[260px]"
                />
                <div className="p-6">
                  <h3 className="font-display text-3xl text-[#171717]">Sardaar Ji Dhaba — {loc.city}</h3>
                  <p className="mt-3 flex items-start gap-2 text-sm text-neutral-600">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#8E3028]" />
                    <span>{loc.area}</span>
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#171717]">
                    <Clock3 size={15} className="shrink-0 text-[#8E3028]" />
                    <span>{loc.hours}</span>
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/locations/${loc.id}`}
                      onClick={() => void trackEvent('location_click', loc.city)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-bold text-[#F7F1E7]"
                    >
                      Explore {loc.city} Outlet <ArrowRight size={14} />
                    </Link>
                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-5 py-2.5 text-xs font-bold text-[#171717] hover:border-[#D9A441]"
                    >
                      Google Maps <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 7-Step Franchise Process Preview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
                Structured Expansion Journey
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
                7 Steps from Enquiry to Opening Day
              </h2>
            </div>
            <Link
              href="/franchise/process"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3 text-sm font-bold text-[#171717] hover:bg-[#F7F1E7]"
            >
              Detailed 7-Step Process <ArrowRight size={15} />
            </Link>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {franchiseProcessSteps.map((item) => (
              <li key={item.step} className="rounded-xl border border-[#171717]/10 bg-[#F7F1E7]/50 p-5">
                <span className="font-mono-brand text-xs font-bold text-[#8E3028]">STEP {item.step}</span>
                <h3 className="mt-3 font-display text-xl text-[#171717]">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-neutral-600">{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Brand Story & Gallery Strip + Real Guest Proof */}
      <section className="border-t border-[#171717]/10 bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
                Our Story &amp; Real Dining Moments
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
                Every great story begins around a table.
              </h2>
              <p className="mt-5 text-base leading-7 text-neutral-700">
                From live music evenings and family birthday celebrations to busy weekend dinner tables, Sardaar Ji Dhaba was built on unhurried Punjabi warmth. Inspect our real outlet listings on Google Maps and Zomato directly—we never fabricate guest testimonials or business numbers.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-[#F7F1E7]"
                >
                  Explore Photo Gallery <ArrowRight size={15} />
                </Link>
                {business.social.zomatoUrl && (
                  <a
                    href={business.social.zomatoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717]"
                  >
                    Verified Zomato Listing <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {galleryPreview.map((item) => (
                <PhotoArt
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  label={item.label}
                  className="min-h-[190px] rounded-xl sm:min-h-[220px]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Bottom Franchise CTA Banner */}
      <section className="bg-[#D9A441] py-16 text-[#171717]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">
              <ShieldCheck size={14} /> Transparent FOFO Partnership
            </div>
            <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-.03em] md:text-5xl">
              Ready to Explore Sardaar Ji Dhaba in Your City?
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#171717]/80">
              Complete our 4-step franchise application to evaluate format suitability, indicative capex and territory availability.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/franchise/apply"
              onClick={() => void trackEvent('franchise_cta_click', 'home-bottom-cta')}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-7 py-4 text-sm font-bold text-[#F7F1E7] shadow-lg transition-transform hover:-translate-y-0.5"
              data-testid="link-home-bottom-apply"
            >
              <Store size={16} className="text-[#D9A441]" /> Apply for Franchise
            </Link>
            <a
              href={brand.whatsapp}
              onClick={() => void trackEvent('whatsapp_click', 'home-bottom-cta')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/30 bg-white/80 px-6 py-4 text-sm font-bold text-[#171717]"
            >
              <MessageCircle size={16} /> WhatsApp Desk
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
