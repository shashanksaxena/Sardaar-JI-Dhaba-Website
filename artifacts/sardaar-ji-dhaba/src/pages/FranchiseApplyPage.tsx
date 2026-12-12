import { useEffect, useState } from 'react';
import { ChevronLeft, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { FranchiseApplicationForm } from '@/components/FranchiseApplicationForm';
import { Link, Meta, Shell } from '@/components/Layout';
import { brand } from '@/data/content';
import { franchiseDisclaimer, franchiseFee, franchiseFormats, franchiseRoyalty, formatRupees } from '@/data/franchise';
import { trackEvent } from '@/lib/analytics';

export default function FranchiseApplyPage() {
  const [selectedFormat, setSelectedFormat] = useState('');

  useEffect(() => {
    const format = new URLSearchParams(window.location.search).get('format');
    if (format && franchiseFormats.some((item) => item.name === format)) {
      setSelectedFormat(format);
    }
    if (window.location.hash === '#application-form') {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <Shell>
      <Meta
        title="Apply for Franchise | Sardaar Ji Dhaba Expansion"
        description="Submit your Sardaar Ji Dhaba franchise application. Share your preferred city, format and budget readiness to start an initial conversation."
        image="/images/og/franchise-1200x630.jpg"
      />

      <section className="bg-[#F7F1E7] py-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.78fr_1.22fr] lg:px-8">
          <div>
            <Link
              href="/franchise"
              className="inline-flex items-center gap-1.5 font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]"
              data-testid="link-back-franchise"
            >
              <ChevronLeft size={14} /> Franchise Overview
            </Link>
            <h1 className="mt-6 font-display text-4xl leading-[1.02] tracking-[-.04em] text-[#171717] md:text-6xl">
              Let’s Talk About <span className="text-[#8E3028]">Your City.</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-neutral-700">
              Complete the 4-step application to share your personal details, preferred format, budget readiness and property status.
            </p>

            <div className="mt-8 rounded-xl border border-[#171717]/12 bg-white p-6">
              <p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">Commercial Snapshot</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#171717]/10 pb-2">
                  <dt className="text-neutral-600">Indicative Investment</dt>
                  <dd className="font-bold text-[#171717]">₹10–40 lakh</dd>
                </div>
                <div className="flex justify-between border-b border-[#171717]/10 pb-2">
                  <dt className="text-neutral-600">Franchise Fee (Included)</dt>
                  <dd className="font-bold text-[#171717]">{formatRupees(franchiseFee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-600">Monthly Royalty</dt>
                  <dd className="font-bold text-[#171717]">{franchiseRoyalty}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${brand.phoneLink}`}
                onClick={() => void trackEvent('phone_click', 'apply-sidebar')}
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#171717]"
                data-testid="link-application-phone"
              >
                <Phone size={14} className="text-[#8E3028]" /> {brand.phone}
              </a>
              <a
                href={brand.whatsapp}
                onClick={() => void trackEvent('whatsapp_click', 'apply-sidebar')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-bold text-[#F7F1E7]"
              >
                <MessageCircle size={14} className="text-[#D9A441]" /> WhatsApp Desk
              </a>
            </div>

            <p className="mt-6 flex items-start gap-2 text-[11px] leading-5 text-neutral-600">
              <ShieldAlert size={14} className="mt-0.5 shrink-0 text-[#8E3028]" />
              <span>{franchiseDisclaimer}</span>
            </p>
          </div>

          <div>
            <FranchiseApplicationForm initialFormat={selectedFormat} source="franchise-application" />
          </div>
        </div>
      </section>
    </Shell>
  );
}
