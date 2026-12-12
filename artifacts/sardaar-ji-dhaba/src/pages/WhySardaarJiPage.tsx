import { ArrowRight, BadgeCheck, Building2, ChefHat, ClipboardCheck, MapPin, Megaphone, Store } from 'lucide-react';
import { Link, Meta, PageIntro, Shell } from '@/components/Layout';
import { PhotoArt } from '@/components/OptimizedImage';
import { business } from '@/config/business';
import { locations } from '@/data/content';
import { franchiseDisclaimer } from '@/data/franchise';
import { trackEvent } from '@/lib/analytics';

export default function WhySardaarJiPage() {
  const pillars = [
    {
      icon: ChefHat,
      title: 'Authentic Punjabi & North Indian Food Identity',
      copy: 'Our menu centres on dishes Indian households love and repeat-order regularly—slow-cooked Dal Makhani, Butter Chicken, Paneer Tikka, Tandoori Chicken and fresh tandoori breads.',
    },
    {
      icon: Store,
      title: 'Established Operations Since 2018',
      copy: 'We are not a paper franchise concept. Sardaar Ji Dhaba operates real restaurants in Noida and Prayagraj with live kitchens, dine-in guests and delivery workflows.',
    },
    {
      icon: Building2,
      title: 'Three Defined Restaurant Formats',
      copy: 'Partner under Express Dhaba (300–500 sq. ft.), Classic Dhaba (700–1,000 sq. ft.) or Premium Dhaba (1,200–1,800 sq. ft.) based on your city and real estate.',
    },
    {
      icon: ClipboardCheck,
      title: 'Standardised Recipes & SOPs',
      copy: 'Documented base gravies, spice measurements, portion controls and kitchen checklists help protect taste consistency across shifts and outlets.',
    },
    {
      icon: BadgeCheck,
      title: 'Training, Onboarding & Operational Guidance',
      copy: 'Your kitchen and service teams receive hands-on onboarding on food preparation, hygiene, billing workflows and hospitality standards.',
    },
    {
      icon: Megaphone,
      title: 'Site Guidance & Launch Support',
      copy: 'From commercial site evaluation and kitchen layout planning to grand-opening collateral and delivery onboarding, we guide every milestone to opening day.',
    },
  ];

  return (
    <Shell>
      <Meta
        title="Why Sardaar Ji Dhaba | Punjabi Hospitality Since 2018"
        description="Discover why entrepreneurs choose Sardaar Ji Dhaba: authentic Punjabi food identity since 2018, Noida & Prayagraj operations, SOPs and training."
        image="/images/og/why-sardaar-ji-1200x630.jpg"
      />

      <PageIntro
        eyebrow="Why Entrepreneurs Choose Sardaar Ji Dhaba"
        title="Real Hospitality Heritage Meets Structured Restaurant Systems"
        copy="Founded in 2018 in Noida and expanding across Uttar Pradesh and India, Sardaar Ji Dhaba combines authentic Punjabi cuisine with practical franchise support."
        dark
      />

      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="rounded-xl border border-[#171717]/12 bg-white p-7 shadow-sm">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9A441]/25 text-[#8E3028]">
                    <Icon size={24} />
                  </div>
                  <h2 className="mt-5 font-display text-2xl text-[#171717]">{pillar.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{pillar.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <PhotoArt
            src="/images/restaurant/sardaar-ji-storefront-day.jpg"
            alt="Real Sardaar Ji Dhaba restaurant exterior in operation"
            label={`Operating Since ${business.established}`}
            className="min-h-[340px] rounded-xl md:min-h-[440px]"
          />
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
              Existing Presence
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[-.03em] text-[#171717] md:text-5xl">
              Visit Our Active Outlets Before You Decide
            </h2>
            <p className="mt-5 text-base leading-7 text-neutral-700">
              We encourage prospective franchise partners to visit our operating restaurants in Noida and Prayagraj, taste the food firsthand and experience the hospitality standards behind the brand.
            </p>
            <div className="mt-6 space-y-4">
              {locations.map((loc) => (
                <Link
                  key={loc.id}
                  href={`/locations/${loc.id}`}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#171717]/12 bg-[#F7F1E7]/60 p-4 hover:border-[#D9A441]"
                >
                  <div>
                    <p className="font-display text-xl text-[#171717]">Sardaar Ji Dhaba — {loc.city}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-600">
                      <MapPin size={14} className="shrink-0 text-[#8E3028]" />
                      <span>{loc.area}</span>
                    </p>
                  </div>
                  <ArrowRight size={18} className="mt-1 shrink-0 text-[#8E3028]" />
                </Link>
              ))}
            </div>
            <p className="mt-6 text-xs leading-5 text-neutral-500">{franchiseDisclaimer}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/franchise/apply"
                onClick={() => void trackEvent('franchise_cta_click', 'why-sardaar-ji')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717]"
              >
                Apply for Franchise <ArrowRight size={16} />
              </Link>
              <Link
                href="/franchise/formats"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3.5 text-sm font-bold text-[#171717]"
              >
                View Formats &amp; Investment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
