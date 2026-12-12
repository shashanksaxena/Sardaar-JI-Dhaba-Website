import { useState } from 'react';
import { ArrowRight, BadgeCheck, Check, ShieldAlert } from 'lucide-react';
import { FranchiseApplicationForm } from '@/components/FranchiseApplicationForm';
import { Link, Meta, PageIntro, Shell } from '@/components/Layout';
import { PhotoArt } from '@/components/OptimizedImage';
import {
  franchiseDisclaimer,
  franchiseFee,
  franchiseFormats,
  franchiseRoyalty,
  formatRupees,
} from '@/data/franchise';
import { trackEvent } from '@/lib/analytics';

export default function FranchiseFormatsPage() {
  const [selectedFormat, setSelectedFormat] = useState<string>('Classic Dhaba');

  const chooseFormat = (formatName: string) => {
    setSelectedFormat(formatName);
    void trackEvent('format_select', formatName);
    void trackEvent('franchise_cta_click', `formats-${formatName}`);
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Shell>
      <Meta
        title="Franchise Formats & Cost | Express, Classic & Premium"
        description="Compare Sardaar Ji Dhaba Express, Classic & Premium franchise formats, space requirements, ₹3 lakh franchise fee, 5% royalty & investment breakups."
        image="/images/og/formats-1200x630.jpg"
      />

      <PageIntro
        eyebrow="Franchise Formats & Investment"
        title="Compare Three Built-for-India Restaurant Formats"
        copy="Select Express Dhaba, Classic Dhaba or Premium Dhaba based on your commercial property size, city demand and capital plan."
        dark
      />

      {/* Commercial Terms Banner */}
      <section className="border-b border-[#171717]/10 bg-[#D9A441] py-8 text-[#171717]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">One-Time Franchise Fee</p>
            <p className="mt-1 font-display text-2xl font-bold">{formatRupees(franchiseFee)} Across All Formats</p>
            <p className="mt-0.5 text-xs text-[#171717]/80">Already included inside each investment estimate</p>
          </div>
          <div>
            <p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">Monthly Royalty</p>
            <p className="mt-1 font-display text-2xl font-bold">{franchiseRoyalty}</p>
            <p className="mt-0.5 text-xs text-[#171717]/80">Calculated on monthly net sales (excl. GST)</p>
          </div>
          <div>
            <p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">Property Costs</p>
            <p className="mt-1 font-display text-2xl font-bold">Excluded</p>
            <p className="mt-0.5 text-xs text-[#171717]/80">Property purchase, lease, rent &amp; deposits extra</p>
          </div>
          <div>
            <p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">Taxes &amp; Approvals</p>
            <p className="mt-1 font-display text-2xl font-bold">Disclosed Separately</p>
            <p className="mt-0.5 text-xs text-[#171717]/80">Applicable GST &amp; local municipal expenses</p>
          </div>
        </div>
      </section>

      {/* Three Comparison Cards */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-stretch gap-7 lg:grid-cols-3">
            {franchiseFormats.map((format, index) => (
              <article
                key={format.id}
                className={`flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm ${
                  index === 1 ? 'border-[#D9A441] ring-2 ring-[#D9A441]/60' : 'border-[#171717]/12'
                }`}
              >
                <PhotoArt src={format.image} alt={format.imageAlt} label={format.tagline} className="min-h-[200px]" />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-3xl text-[#171717]">{format.name}</h2>
                    <span className="font-mono-brand text-xs font-bold text-[#8E3028]">0{index + 1}</span>
                  </div>
                  <p className="mt-3 font-display text-4xl text-[#8E3028]">{format.investment}</p>
                  <p className="mt-1 text-xs text-neutral-500">Indicative total investment (includes ₹3 lakh franchise fee)</p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#171717]/10 py-4 text-sm">
                    <div>
                      <dt className="text-xs text-neutral-500">Space Required</dt>
                      <dd className="mt-0.5 font-bold text-[#171717]">{format.area}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-neutral-500">Guest Seating</dt>
                      <dd className="mt-0.5 font-bold text-[#171717]">{format.seating}</dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm leading-6 text-neutral-600">{format.summary}</p>
                  <p className="mt-3 rounded-lg bg-[#F7F1E7] p-3 text-xs leading-5 text-neutral-700">
                    <strong className="text-[#171717]">What’s included:</strong> {format.inclusionsSummary}
                  </p>

                  <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-neutral-500">Itemised Estimate ({formatRupees(format.budget)})</h3>
                  <table className="mt-2 w-full text-left text-xs">
                    <tbody>
                      {format.breakdown.map((row) => (
                        <tr key={row.expense} className="border-t border-[#171717]/10">
                          <th scope="row" className="py-2 pr-2 font-medium text-neutral-700">{row.expense}</th>
                          <td className="py-2 text-right font-semibold tabular-nums">{formatRupees(row.amount)}</td>
                        </tr>
                      ))}
                      <tr className="border-t-2 border-[#171717]/20 font-bold text-[#171717]">
                        <th scope="row" className="py-2">Total Representative Budget</th>
                        <td className="py-2 text-right tabular-nums">{formatRupees(format.budget)}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => chooseFormat(format.name)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9A441] px-5 py-3.5 text-sm font-bold text-[#171717] transition-transform hover:-translate-y-0.5"
                      data-testid={`button-select-format-${format.id}`}
                    >
                      Apply with {format.name} <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">Side-by-Side Comparison</p>
            <h2 className="mt-3 font-display text-3xl tracking-[-.03em] text-[#171717] md:text-5xl">
              Express vs Classic vs Premium Dhaba
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#171717]/12">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#171717] text-[#F7F1E7]">
                  <th className="p-4 font-mono-brand text-xs uppercase tracking-wider">Parameter</th>
                  <th className="p-4 font-display text-xl">Express Dhaba</th>
                  <th className="p-4 font-display text-xl text-[#D9A441]">Classic Dhaba</th>
                  <th className="p-4 font-display text-xl">Premium Dhaba</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/10 bg-white">
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Indicative Investment</th>
                  <td className="p-4 font-bold text-[#8E3028]">₹10–12 lakh</td>
                  <td className="p-4 font-bold text-[#8E3028]">₹18–22 lakh</td>
                  <td className="p-4 font-bold text-[#8E3028]">₹30–40 lakh</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Space Requirement</th>
                  <td className="p-4">300–500 sq. ft.</td>
                  <td className="p-4">700–1,000 sq. ft.</td>
                  <td className="p-4">1,200–1,800 sq. ft.</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Guest Seating</th>
                  <td className="p-4">8–15 guests</td>
                  <td className="p-4">25–40 guests</td>
                  <td className="p-4">50–70 guests</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Franchise Fee (Included Above)</th>
                  <td className="p-4">₹3 lakh (one-time)</td>
                  <td className="p-4">₹3 lakh (one-time)</td>
                  <td className="p-4">₹3 lakh (one-time)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Monthly Royalty</th>
                  <td className="p-4">5% of monthly sales</td>
                  <td className="p-4">5% of monthly sales</td>
                  <td className="p-4">5% of monthly sales</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Primary Revenue Channels</th>
                  <td className="p-4">Takeaway, delivery &amp; quick dining</td>
                  <td className="p-4">Dine-in, takeaway &amp; delivery</td>
                  <td className="p-4">Flagship family dining, celebrations &amp; delivery</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Property Rent &amp; Security Deposit</th>
                  <td className="p-4 text-neutral-600">Excluded (partner arranges)</td>
                  <td className="p-4 text-neutral-600">Excluded (partner arranges)</td>
                  <td className="p-4 text-neutral-600">Excluded (partner arranges)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-neutral-700">Recipes, SOPs &amp; Launch Support</th>
                  <td className="p-4"><Check size={16} className="inline text-[#8E3028]" /> Included</td>
                  <td className="p-4"><Check size={16} className="inline text-[#8E3028]" /> Included</td>
                  <td className="p-4"><Check size={16} className="inline text-[#8E3028]" /> Included</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#8E3028]/25 bg-[#F7F1E7] p-5 text-xs leading-6 text-neutral-700">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#8E3028]" />
            <div>
              <strong>Indicative Estimates Only:</strong> {franchiseDisclaimer} Property purchase, lease rent, security deposits, advance rent and applicable taxes are excluded and must be budgeted separately based on your site.
            </div>
          </div>
        </div>
      </section>

      {/* Prefilled Application Section */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">Selected Format: {selectedFormat}</p>
            <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717]">
              Apply with Your Chosen Format
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-700">
              Your preferred format is preselected in Step 2 of the form. You can switch between Express, Classic or Premium anytime before submitting.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-neutral-700">
              {franchiseFormats.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => chooseFormat(f.name)}
                    className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-xs font-bold transition-colors ${
                      selectedFormat === f.name
                        ? 'border-[#D9A441] bg-[#171717] text-[#F7F1E7]'
                        : 'border-[#171717]/12 bg-white text-[#171717] hover:border-[#D9A441]'
                    }`}
                  >
                    <span>{f.name} · {f.investment}</span>
                    <BadgeCheck size={16} className={selectedFormat === f.name ? 'text-[#D9A441]' : 'text-neutral-400'} />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-neutral-600">
              Prefer the dedicated application page?{' '}
              <Link href={`/franchise/apply?format=${encodeURIComponent(selectedFormat)}`} className="font-bold text-[#8E3028] underline">
                Open standalone application page
              </Link>
              .
            </p>
          </div>

          <FranchiseApplicationForm initialFormat={selectedFormat} source="franchise-page-form" />
        </div>
      </section>
    </Shell>
  );
}
