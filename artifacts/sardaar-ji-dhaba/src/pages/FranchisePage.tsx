import { ArrowRight, ArrowUpRight, BadgeCheck, Building2, ChefHat, ClipboardCheck, MapPin, Megaphone, ShieldAlert, Store } from 'lucide-react';
import { FranchiseApplicationForm } from '@/components/FranchiseApplicationForm';
import { Link, Meta, Shell } from '@/components/Layout';
import { PhotoArt } from '@/components/OptimizedImage';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { business } from '@/config/business';
import { locations } from '@/data/content';
import {
  brandResponsibilities,
  franchiseDisclaimer,
  franchiseFee,
  franchiseFormats,
  franchisePartnerResponsibilities,
  franchiseProcessSteps,
  franchiseRoyalty,
  franchiseRoyaltyDetail,
  franchiseSupport,
  formatRupees,
} from '@/data/franchise';
import { trackEvent } from '@/lib/analytics';

export default function FranchisePage() {
  const supportIcons = [BadgeCheck, Building2, ChefHat, ClipboardCheck, Megaphone, Store];

  return (
    <Shell>
      <Meta
        title="Sardaar Ji Dhaba Franchise | Investment & Formats"
        description="Bring Sardaar Ji Dhaba to your city. Compare Express, Classic and Premium formats, ₹3 lakh franchise fee, 5% royalty, SOP support and apply online."
        image="/images/og/franchise-1200x630.jpg"
      />

      {/* Hero */}
      <section className="bg-[#171717] text-[#F7F1E7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#D9A441]">
              Franchise Expansion · Since {business.established}
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-.04em] text-white sm:text-6xl">
              Bring Sardaar Ji Dhaba <span className="text-[#D9A441]">to Your City.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#F7F1E7]/80 md:text-lg">
              Partner with an established Punjabi restaurant brand and explore a structured restaurant franchise opportunity.
            </p>
            <ul className="mt-7 grid gap-3 text-sm sm:grid-cols-2">
              {[
                'Operating since 2018 (Noida & Prayagraj)',
                '3 formats: ₹10–40 lakh indicative*',
                '₹3 lakh one-time franchise fee',
                '5% monthly net sales royalty',
                'Standardised recipes & kitchen SOPs',
                'Site evaluation, setup & launch support',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[#F7F1E7]/90">
                  <BadgeCheck size={16} className="mt-0.5 shrink-0 text-[#D9A441]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href="#application-form"
                onClick={() => void trackEvent('franchise_cta_click', 'franchise-hero')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717] transition-transform hover:-translate-y-0.5"
                data-testid="link-franchise-apply"
              >
                Apply for Franchise <ArrowRight size={16} />
              </a>
              <Link
                href="/franchise/formats"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white hover:border-[#D9A441] hover:text-[#D9A441]"
                data-testid="link-explore-franchise-plans"
              >
                Compare Formats &amp; Cost <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <PhotoArt
            src="/images/restaurant/sardaar-ji-storefront-evening.jpg"
            alt="Operating Sardaar Ji Dhaba restaurant facade during evening service"
            label="Real Operating Brand"
            className="min-h-[340px] rounded-xl md:min-h-[460px]"
            priority
          />
        </div>
      </section>

      {/* Brand History & Active Operating Locations */}
      <section className="border-b border-[#171717]/10 bg-[#F7F1E7] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
                Proven Operations Since {business.established}
              </p>
              <h2 className="mt-3 font-display text-3xl tracking-[-.03em] text-[#171717] md:text-5xl">
                Built on Live Restaurants, Not Just Concepts
              </h2>
              <p className="mt-5 text-base leading-7 text-neutral-700">
                Founded in 2018, Sardaar Ji Dhaba operates real dining rooms and delivery kitchens in Noida and Prayagraj. Our franchise model packages seven-plus years of Punjabi kitchen experience, portion engineering and guest hospitality into clear formats.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {locations.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/locations/${loc.id}`}
                    className="rounded-xl border border-[#171717]/12 bg-white p-4 transition-shadow hover:shadow-md"
                  >
                    <p className="font-mono-brand text-[10px] uppercase tracking-wider text-[#8E3028]">{loc.city} Outlet</p>
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-neutral-700">
                      <MapPin size={14} className="mt-0.5 shrink-0 text-[#8E3028]" />
                      <span>{loc.streetAddress}</span>
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#171717]/12 bg-white p-7 shadow-sm">
              <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">Franchise Business Model</p>
              <h3 className="mt-3 font-display text-3xl text-[#171717]">FOFO: Franchise Owned, Franchise Operated</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                Under the FOFO structure, the franchise partner invests in, owns and manages day-to-day outlet operations while Sardaar Ji Dhaba provides brand licensing, recipes, SOPs, training and launch guidance.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#171717]/10 pt-5 text-sm">
                <div>
                  <dt className="text-xs text-neutral-500">One-Time Franchise Fee</dt>
                  <dd className="mt-1 font-display text-2xl text-[#171717]">{formatRupees(franchiseFee)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Monthly Royalty</dt>
                  <dd className="mt-1 font-display text-2xl text-[#171717]">{franchiseRoyalty}</dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Agreement Tenure</dt>
                  <dd className="mt-1 font-semibold text-[#171717]">5 years (renewable per terms)</dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Royalty Definition</dt>
                  <dd className="mt-1 text-xs text-neutral-600">{franchiseRoyaltyDetail}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Three Formats & Investment Breakdown */}
      <section id="franchise-plans" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
                Three Available Formats
              </p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
                Indicative Investment Breakdown
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                The ₹3 lakh one-time franchise fee is already included inside each format’s representative budget below—never double-counted. Property rent, lease deposits and applicable taxes are excluded.
              </p>
            </div>
            <Link href="/franchise/formats" className="text-sm font-bold text-[#8E3028] underline underline-offset-4">
              Full Format Comparison Table →
            </Link>
          </div>

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-3">
            {franchiseFormats.map((format, index) => (
              <article
                key={format.id}
                className={`overflow-hidden rounded-xl border bg-[#F7F1E7]/50 ${
                  index === 1 ? 'border-[#D9A441] ring-2 ring-[#D9A441]/50' : 'border-[#171717]/12'
                }`}
              >
                {index === 1 && (
                  <div className="bg-[#D9A441] px-4 py-1.5 text-center font-mono-brand text-[10px] font-bold uppercase tracking-[.2em] text-[#171717]">
                    Most Popular Format
                  </div>
                )}
                <PhotoArt src={format.image} alt={format.imageAlt} label={format.name} className="min-h-[190px]" />
                <div className="p-6">
                  <h3 className="font-display text-3xl text-[#171717]">{format.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{format.summary}</p>
                  <p className="mt-5 font-mono-brand text-[10px] uppercase tracking-[.16em] text-neutral-500">Indicative investment</p>
                  <p className="mt-1 font-display text-4xl text-[#8E3028]">{format.investment}</p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#171717]/10 py-4 text-xs">
                    <div><dt className="text-neutral-500">Space</dt><dd className="mt-1 font-bold">{format.area}</dd></div>
                    <div><dt className="text-neutral-500">Seating</dt><dd className="mt-1 font-bold">{format.seating}</dd></div>
                    <div><dt className="text-neutral-500">Franchise fee (incl.)</dt><dd className="mt-1 font-bold">{formatRupees(franchiseFee)}</dd></div>
                    <div><dt className="text-neutral-500">Royalty</dt><dd className="mt-1 font-bold">{franchiseRoyalty}</dd></div>
                  </dl>

                  <Accordion type="single" collapsible className="mt-4 border-b border-[#171717]/10">
                    <AccordionItem value={`${format.id}-budget`} className="border-0">
                      <AccordionTrigger
                        className="py-3 text-left text-xs font-bold uppercase tracking-wider text-[#171717] no-underline hover:no-underline"
                        data-testid={`button-investment-breakdown-${format.id}`}
                      >
                        View Itemised Estimate ({formatRupees(format.budget)})
                      </AccordionTrigger>
                      <AccordionContent>
                        <table className="w-full text-left text-xs">
                          <tbody>
                            {format.breakdown.map((row) => (
                              <tr key={row.expense} className="border-t border-[#171717]/10">
                                <th scope="row" className="py-2 pr-2 font-medium text-neutral-700">{row.expense}</th>
                                <td className="py-2 text-right font-semibold tabular-nums">{formatRupees(row.amount)}</td>
                              </tr>
                            ))}
                            <tr className="border-t-2 border-[#171717]/20 font-bold text-[#171717]">
                              <th scope="row" className="py-2">Total Representative Estimate</th>
                              <td className="py-2 text-right tabular-nums">{formatRupees(format.budget)}</td>
                            </tr>
                          </tbody>
                        </table>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <Link
                    href={`/franchise/apply?format=${encodeURIComponent(format.name)}#application-form`}
                    onClick={() => void trackEvent('format_select', format.name)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9A441] px-5 py-3 text-sm font-bold text-[#171717]"
                    data-testid={`link-enquire-plan-${format.id}`}
                  >
                    Apply for {format.name} <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Disclaimer */}
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#8E3028]/25 bg-[#F7F1E7] p-5 text-xs leading-6 text-neutral-700">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#8E3028]" />
            <div>
              <strong className="text-[#171717]">Profitability &amp; Commercial Disclosure:</strong> {franchiseDisclaimer} Restaurant profitability is not guaranteed and depends on location, rent, local demand, staff operations, management discipline and market conditions.
            </div>
          </div>
        </div>
      </section>

      {/* Training & Operational Support */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">End-to-End Guidance</p>
            <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
              Training, Site Selection, Setup &amp; Opening Support
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseSupport.map((support, index) => {
              const Icon = supportIcons[index];
              return (
                <article key={support.title} className="rounded-xl border border-[#171717]/10 bg-white p-6 shadow-sm">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#D9A441]/20 text-[#8E3028]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-[#171717]">{support.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-neutral-600">
                    {support.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A441]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">Clear Expectations</p>
            <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
              Brand &amp; Partner Responsibilities
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              ['Franchise Partner Responsibilities', franchisePartnerResponsibilities],
              ['Sardaar Ji Dhaba Support Scope', brandResponsibilities],
            ].map(([heading, items]) => (
              <article key={heading as string} className="rounded-xl border border-[#171717]/12 bg-[#F7F1E7]/50 p-7">
                <h3 className="font-display text-2xl text-[#171717]">{heading as string}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-neutral-700">
                  {(items as string[]).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <BadgeCheck size={16} className="mt-1 shrink-0 text-[#8E3028]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Step Process */}
      <section className="bg-[#171717] py-16 text-[#F7F1E7] lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#D9A441]">From Enquiry to Launch</p>
              <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-white md:text-5xl">
                7-Step Application Process
              </h2>
            </div>
            <Link href="/franchise/process" className="text-sm font-bold text-[#D9A441] underline underline-offset-4">
              View Full Step-by-Step Guide →
            </Link>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {franchiseProcessSteps.map((s) => (
              <li key={s.step} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono-brand text-xs text-[#D9A441]">STEP {s.step}</span>
                <h3 className="mt-3 font-display text-xl text-white">{s.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#F7F1E7]/70">{s.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Embedded Multi-Step Franchise Application Form */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">Start Your Application</p>
            <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717] md:text-5xl">
              Apply for a Sardaar Ji Dhaba Franchise
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-700">
              Complete the 4-step application to share your target city, format preference, property readiness and budget. Our expansion team reviews every application personally.
            </p>
            <div className="mt-6 rounded-xl border border-[#171717]/12 bg-white p-5 text-xs leading-6 text-neutral-600">
              <strong className="text-[#171717]">Important notice:</strong> {franchiseDisclaimer}
            </div>
          </div>

          <FranchiseApplicationForm source="franchise-page-form" />
        </div>
      </section>
    </Shell>
  );
}
