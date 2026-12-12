import { ArrowRight, BadgeCheck, Building2, CheckCircle2 } from 'lucide-react';
import { Link, Meta, PageIntro, Shell } from '@/components/Layout';
import {
  brandResponsibilities,
  franchiseDisclaimer,
  franchisePartnerResponsibilities,
  franchiseProcessSteps,
} from '@/data/franchise';
import { trackEvent } from '@/lib/analytics';

export default function FranchiseProcessPage() {
  return (
    <Shell>
      <Meta
        title="7-Step Restaurant Franchise Process | Sardaar Ji Dhaba"
        description="Understand the 7-step Sardaar Ji Dhaba franchise journey from initial enquiry and site assessment to setup training and restaurant launch."
        image="/images/og/process-1200x630.jpg"
      />

      <PageIntro
        eyebrow="From Enquiry to Opening Day"
        title="A Transparent 7-Step Franchise Onboarding Journey"
        copy="Every Sardaar Ji Dhaba franchise partnership follows a structured evaluation, site-approval, setup and training roadmap before launch."
        dark
      />

      {/* 7-Step Journey */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <ol className="space-y-6">
            {franchiseProcessSteps.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-[#171717]/12 bg-white p-6 shadow-sm md:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="rounded-full bg-[#171717] px-3.5 py-1 font-mono-brand text-[10px] font-bold uppercase tracking-[.2em] text-[#D9A441]">
                    Step {item.step}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl text-[#171717] md:text-3xl">{item.title}</h2>
                <p className="mt-2.5 text-sm leading-7 text-neutral-700">{item.summary}</p>
                <div className="mt-5 grid gap-4 border-t border-[#171717]/10 pt-5 text-xs md:grid-cols-2">
                  <div className="rounded-lg bg-[#F7F1E7] p-4">
                    <p className="font-mono-brand text-[10px] uppercase tracking-wider text-[#8E3028]">
                      What Sardaar Ji Dhaba Provides
                    </p>
                    <p className="mt-1.5 leading-5 text-neutral-700">{item.brandProvides}</p>
                  </div>
                  <div className="rounded-lg bg-neutral-50 p-4">
                    <p className="font-mono-brand text-[10px] uppercase tracking-wider text-[#171717]">
                      Franchise Partner Responsibility
                    </p>
                    <p className="mt-1.5 leading-5 text-neutral-700">{item.partnerHandles}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Complete Responsibility Matrix */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
              FOFO Partnership Clarity
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[-.03em] text-[#171717] md:text-5xl">
              Clear Division of Responsibilities
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="rounded-xl border border-[#171717]/12 bg-[#F7F1E7]/50 p-7">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={22} className="text-[#8E3028]" />
                <h3 className="font-display text-2xl text-[#171717]">What Sardaar Ji Dhaba Provides</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-neutral-700">
                {brandResponsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <BadgeCheck size={16} className="mt-1 shrink-0 text-[#8E3028]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-[#171717]/12 bg-[#F7F1E7]/50 p-7">
              <div className="flex items-center gap-3">
                <Building2 size={22} className="text-[#171717]" />
                <h3 className="font-display text-2xl text-[#171717]">What the Franchise Partner Handles</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-neutral-700">
                {franchisePartnerResponsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <BadgeCheck size={16} className="mt-1 shrink-0 text-[#171717]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <p className="mt-8 text-xs leading-6 text-neutral-600">{franchiseDisclaimer}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/franchise/apply"
              onClick={() => void trackEvent('franchise_cta_click', 'process-page')}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717]"
            >
              Start Step 1: Submit Enquiry <ArrowRight size={16} />
            </Link>
            <Link
              href="/franchise/formats"
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3.5 text-sm font-bold text-[#171717]"
            >
              Compare Formats &amp; Cost
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
