import { type FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';
import { brand } from '@/config/business';
import { franchiseFormats } from '@/data/franchise';
import { getUtmParams, trackEvent } from '@/lib/analytics';

const INDIAN_STATES = [
  'Uttar Pradesh',
  'Delhi NCR',
  'Haryana',
  'Punjab',
  'Uttarakhand',
  'Rajasthan',
  'Madhya Pradesh',
  'Bihar',
  'Jharkhand',
  'Maharashtra',
  'Gujarat',
  'Karnataka',
  'Telangana',
  'West Bengal',
  'Chandigarh',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Other State / UT',
];

function canonicalHref(path: string) {
  if (!path.startsWith('/') || path === '/' || path.endsWith('/')) return path;
  return `${path}/`;
}

export function validateIndianPhone(value: string): boolean {
  const digits = value.replace(/[\s\-().]/g, '');
  if (!/^\+?\d{7,15}$/.test(digits)) return false;
  const indian = digits.replace(/^(?:\+91|91|0)/, '');
  if (digits.startsWith('+91') || (digits.length === 10 && !digits.startsWith('+'))) {
    return /^[6-9]\d{9}$/.test(indian);
  }
  return true;
}

export function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

type FormState = {
  name: string;
  phone: string;
  sameAsMobile: boolean;
  whatsappNumber: string;
  email: string;
  city: string;
  state: string;
  franchiseFormat: string;
  investmentRange: string;
  experience: string;
  profession: string;
  ownsCommercialProperty: string;
  supervisionTime: string;
  openingTimeline: string;
  message: string;
  consent: boolean;
  privacyAccepted: boolean;
  website: string;
};

const stepLabels = [
  { step: 1, title: 'Personal Info' },
  { step: 2, title: 'Opportunity' },
  { step: 3, title: 'Qualification' },
  { step: 4, title: 'Review & Submit' },
];

const formatBudgetMap: Record<string, string> = {
  'Express Dhaba': '₹10–12 lakh',
  'Classic Dhaba': '₹18–22 lakh',
  'Premium Dhaba': '₹30–40 lakh',
};

export function FranchiseApplicationForm({
  initialFormat = '',
  source = 'franchise-application',
  id = 'application-form',
}: {
  initialFormat?: string;
  source?: string;
  id?: string;
}) {
  const [step, setStep] = useState(1);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const startedRef = useRef(false);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    sameAsMobile: true,
    whatsappNumber: '',
    email: '',
    city: '',
    state: '',
    franchiseFormat: initialFormat,
    investmentRange: initialFormat && formatBudgetMap[initialFormat] ? formatBudgetMap[initialFormat] : '',
    experience: '',
    profession: '',
    ownsCommercialProperty: '',
    supervisionTime: '',
    openingTimeline: '',
    message: '',
    consent: false,
    privacyAccepted: false,
    website: '',
  });

  useEffect(() => {
    if (initialFormat && franchiseFormats.some((f) => f.name === initialFormat)) {
      setForm((prev) => ({
        ...prev,
        franchiseFormat: initialFormat,
        investmentRange: prev.investmentRange || formatBudgetMap[initialFormat] || '',
      }));
    }
  }, [initialFormat]);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      void trackEvent('franchise_form_start', source);
    }
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    markStarted();
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name (at least 2 characters).';
      if (!validateIndianPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (or +91 number).';
      if (!form.sameAsMobile && form.whatsappNumber.trim() && !validateIndianPhone(form.whatsappNumber)) {
        nextErrors.whatsappNumber = 'Enter a valid WhatsApp number.';
      }
      if (!validateEmail(form.email)) nextErrors.email = 'Please enter a valid email address.';
    }

    if (targetStep === 2) {
      if (form.city.trim().length < 2) nextErrors.city = 'Enter your preferred city.';
      if (form.state.trim().length < 2) nextErrors.state = 'Select or enter your state.';
      if (!form.franchiseFormat) nextErrors.franchiseFormat = 'Select a preferred franchise format.';
      if (!form.investmentRange) nextErrors.investmentRange = 'Select your available investment budget.';
    }

    if (targetStep === 3) {
      if (!form.experience) nextErrors.experience = 'Select your restaurant or business experience.';
      if (!form.profession) nextErrors.profession = 'Select your current profession.';
      if (!form.ownsCommercialProperty) nextErrors.ownsCommercialProperty = 'Indicate commercial property status.';
      if (!form.supervisionTime) nextErrors.supervisionTime = 'Select available supervision time.';
      if (!form.openingTimeline) nextErrors.openingTimeline = 'Select your expected launch timeline.';
    }

    if (targetStep === 4) {
      if (!form.consent) nextErrors.consent = 'Please confirm consent to be contacted regarding your enquiry.';
      if (!form.privacyAccepted) nextErrors.privacyAccepted = 'Please accept the Privacy Policy to continue.';
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    setError('');
    if (!validateStep(step)) return;
    void trackEvent('franchise_step_complete', `step-${step}`);
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (!validateStep(4)) return;

    setSending(true);
    const whatsappVal = form.sameAsMobile ? form.phone.trim() : form.whatsappNumber.trim();
    const utm = getUtmParams();

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'franchise',
          source,
          website: form.website,
          name: form.name.trim(),
          phone: form.phone.trim(),
          whatsappNumber: whatsappVal || undefined,
          email: form.email.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          franchiseFormat: form.franchiseFormat,
          investmentRange: form.investmentRange,
          experience: form.experience,
          profession: form.profession,
          ownsCommercialProperty: form.ownsCommercialProperty,
          supervisionTime: form.supervisionTime,
          openingTimeline: form.openingTimeline,
          message: form.message.trim() || `Franchise enquiry for ${form.franchiseFormat} in ${form.city.trim()}, ${form.state.trim()}.`,
          consent: form.consent && form.privacyAccepted,
          utm,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message ?? 'Your application could not be submitted. Please try again or contact us on WhatsApp.');
      }
      await trackEvent('franchise_form_submit', form.franchiseFormat || source);
      setSent(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Submission failed. Please try again.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    const whatsappFollowup = `https://wa.me/${brand.phoneLink.slice(1)}?text=${encodeURIComponent(
      `Hi Sardaar Ji Dhaba team, I just submitted a franchise application for ${form.franchiseFormat || 'a franchise'} in ${form.city}, ${form.state}. Name: ${form.name}.`
    )}`;
    return (
      <div id={id} className="rounded-xl border border-[#171717]/10 bg-white p-8 shadow-sm md:p-10" data-testid="franchise-confirmation">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D9A441]/20 text-[#171717]">
          <CheckCircle2 size={28} className="text-[#8E3028]" />
        </div>
        <h3 className="mt-6 font-display text-3xl text-[#171717]">Franchise Application Received</h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-neutral-600">
          Thank you, <strong className="text-[#171717]">{form.name}</strong>. Your enquiry for <strong className="text-[#171717]">{form.city}, {form.state}</strong> ({form.franchiseFormat || 'Franchise'}) has been logged for review by our expansion team.
        </p>
        <div className="mt-6 rounded-lg border border-[#171717]/10 bg-[#F7F1E7] p-4 text-xs leading-6 text-neutral-700">
          <p><strong className="text-[#171717]">Next step:</strong> Our franchise coordinator will evaluate your city &amp; format fit and contact you on {form.phone}.</p>
          <p className="mt-1 text-neutral-500">Submitting an application is an initial enquiry, not a territory reservation or approval.</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={whatsappFollowup}
            target="_blank"
            rel="noreferrer"
            onClick={() => void trackEvent('whatsapp_click', 'franchise-confirmation')}
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-[#F7F1E7] transition-transform hover:-translate-y-0.5"
            data-testid="link-confirmation-whatsapp"
          >
            <MessageCircle size={16} className="text-[#D9A441]" /> Connect on WhatsApp Now
          </a>
          <a
            href={`tel:${brand.phoneLink}`}
            onClick={() => void trackEvent('phone_click', 'franchise-confirmation')}
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3 text-sm font-bold text-[#171717] hover:bg-[#F7F1E7]"
          >
            Call {brand.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div id={id} className="rounded-xl border border-[#171717]/12 bg-white p-6 shadow-[0_24px_48px_-24px_rgba(23,23,23,0.16)] md:p-9">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-neutral-600">
          <span className="font-mono-brand uppercase tracking-[.16em] text-[#8E3028]">Step {step} of 4</span>
          <span>{stepLabels[step - 1].title}</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={4}>
          {stepLabels.map((item) => {
            const active = item.step === step;
            const completed = item.step < step;
            return (
              <button
                key={item.step}
                type="button"
                disabled={!completed}
                onClick={() => completed && setStep(item.step)}
                className="group text-left disabled:cursor-default"
              >
                <div className={`h-1.5 w-full rounded-full transition-colors ${active || completed ? 'bg-[#D9A441]' : 'bg-neutral-200'}`} />
                <span className={`mt-1.5 hidden text-[11px] font-medium sm:block ${active ? 'font-bold text-[#171717]' : completed ? 'text-neutral-700 underline-offset-2 group-hover:underline' : 'text-neutral-400'}`}>
                  {item.step}. {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <input
          name="website"
          type="text"
          value={form.website}
          onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {step === 1 && (
          <div className="space-y-5" data-testid="franchise-step-1">
            <div>
              <h3 className="font-display text-2xl text-[#171717]">Personal Information</h3>
              <p className="mt-1 text-xs text-neutral-500">Share your contact details so our expansion desk can reach you.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Full Name *
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    autoComplete="name"
                    data-testid="input-application-name"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  />
                </label>
                {fieldErrors.name && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Mobile Number *
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    autoComplete="tel"
                    data-testid="input-application-phone-number"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  />
                </label>
                {fieldErrors.phone && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Email Address *
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    data-testid="input-application-email"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  />
                </label>
                {fieldErrors.email && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-center gap-2.5 text-xs font-medium text-neutral-700">
                  <input
                    type="checkbox"
                    checked={form.sameAsMobile}
                    onChange={(e) => updateField('sameAsMobile', e.target.checked)}
                    className="h-4 w-4 accent-[#171717]"
                  />
                  WhatsApp number is the same as mobile number
                </label>
                {!form.sameAsMobile && (
                  <div className="mt-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      WhatsApp Number
                      <input
                        type="tel"
                        value={form.whatsappNumber}
                        onChange={(e) => updateField('whatsappNumber', e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                      />
                    </label>
                    {fieldErrors.whatsappNumber && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.whatsappNumber}</p>}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5" data-testid="franchise-step-2">
            <div>
              <h3 className="font-display text-2xl text-[#171717]">Business Opportunity</h3>
              <p className="mt-1 text-xs text-neutral-500">Tell us which city, format and budget range you are evaluating.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Preferred City *
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Lucknow, Kanpur, Jaipur"
                    autoComplete="address-level2"
                    data-testid="input-application-city"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  />
                </label>
                {fieldErrors.city && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.city}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  State *
                  <select
                    required
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    data-testid="input-application-state"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select state</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </label>
                {fieldErrors.state && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.state}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Preferred Franchise Format *
                  <select
                    required
                    value={form.franchiseFormat}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateField('franchiseFormat', val);
                      if (val) void trackEvent('format_select', val);
                      if (formatBudgetMap[val] && !form.investmentRange) {
                        updateField('investmentRange', formatBudgetMap[val]);
                      }
                    }}
                    data-testid="select-application-format"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select a format</option>
                    {franchiseFormats.map((f) => (
                      <option key={f.id} value={f.name}>{f.name} ({f.investment} · {f.area})</option>
                    ))}
                    <option value="Need guidance choosing">Need guidance choosing</option>
                  </select>
                </label>
                {fieldErrors.franchiseFormat && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.franchiseFormat}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Available Investment Budget *
                  <select
                    required
                    value={form.investmentRange}
                    onChange={(e) => updateField('investmentRange', e.target.value)}
                    data-testid="select-application-budget"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select budget range</option>
                    <option value="₹10–12 lakh">₹10–12 lakh (Express Dhaba)</option>
                    <option value="₹18–22 lakh">₹18–22 lakh (Classic Dhaba)</option>
                    <option value="₹30–40 lakh">₹30–40 lakh (Premium Dhaba)</option>
                    <option value="Above ₹40 lakh">Above ₹40 lakh</option>
                    <option value="Other / need guidance">Other / need guidance</option>
                  </select>
                </label>
                <span className="mt-1 block text-[11px] text-neutral-500">Excludes property purchase, rent deposit &amp; taxes.</span>
                {fieldErrors.investmentRange && <p className="mt-1 text-xs text-[#8E3028]">{fieldErrors.investmentRange}</p>}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5" data-testid="franchise-step-3">
            <div>
              <h3 className="font-display text-2xl text-[#171717]">Qualification Details</h3>
              <p className="mt-1 text-xs text-neutral-500">Helps us tailor the initial discovery discussion to your background and property readiness.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Restaurant Experience *
                  <select
                    required
                    value={form.experience}
                    onChange={(e) => updateField('experience', e.target.value)}
                    data-testid="select-application-experience"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select experience</option>
                    <option value="Currently operate a restaurant">Currently operate a restaurant</option>
                    <option value="Worked in hospitality">Worked in hospitality</option>
                    <option value="First-time entrepreneur">First-time entrepreneur</option>
                    <option value="Other business experience">Other business experience</option>
                  </select>
                </label>
                {fieldErrors.experience && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.experience}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Current Profession *
                  <select
                    required
                    value={form.profession}
                    onChange={(e) => updateField('profession', e.target.value)}
                    data-testid="select-application-profession"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select profession</option>
                    <option value="Business owner">Business owner</option>
                    <option value="Salaried professional">Salaried professional</option>
                    <option value="Hospitality / F&B operator">Hospitality / F&amp;B operator</option>
                    <option value="Real estate / Investor">Real estate / Investor</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                {fieldErrors.profession && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.profession}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Do you own commercial property? *
                  <select
                    required
                    value={form.ownsCommercialProperty}
                    onChange={(e) => updateField('ownsCommercialProperty', e.target.value)}
                    data-testid="select-application-property"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select an option</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No (Will lease)</option>
                    <option value="In the process of identifying">In the process of identifying</option>
                  </select>
                </label>
                {fieldErrors.ownsCommercialProperty && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.ownsCommercialProperty}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Supervision Availability *
                  <select
                    required
                    value={form.supervisionTime}
                    onChange={(e) => updateField('supervisionTime', e.target.value)}
                    data-testid="select-application-supervision"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select supervision model</option>
                    <option value="Full-time operator">Full-time operator</option>
                    <option value="10–20 hrs/week with dedicated manager">10–20 hrs/week with dedicated manager</option>
                    <option value="Partner / Family-managed">Partner / Family-managed</option>
                    <option value="Evaluating staffing plan">Still evaluating staffing plan</option>
                  </select>
                </label>
                {fieldErrors.supervisionTime && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.supervisionTime}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Expected Launch Timeline *
                  <select
                    required
                    value={form.openingTimeline}
                    onChange={(e) => updateField('openingTimeline', e.target.value)}
                    data-testid="select-application-timeline"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                  >
                    <option value="">Select expected timeline</option>
                    <option value="Within 3 months">Within 3 months</option>
                    <option value="3–6 months">3–6 months</option>
                    <option value="6–12 months">6–12 months</option>
                    <option value="More than 12 months">More than 12 months</option>
                    <option value="Not decided">Not decided yet</option>
                  </select>
                </label>
                {fieldErrors.openingTimeline && <p className="mt-1.5 text-xs text-[#8E3028]">{fieldErrors.openingTimeline}</p>}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5" data-testid="franchise-step-4">
            <div>
              <h3 className="font-display text-2xl text-[#171717]">Additional Information &amp; Consent</h3>
              <p className="mt-1 text-xs text-neutral-500">Review your summary and submit your franchise enquiry.</p>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-[#F7F1E7]/70 p-4 text-xs leading-6 text-neutral-700">
              <div className="grid gap-1 sm:grid-cols-2">
                <p><strong className="text-[#171717]">Applicant:</strong> {form.name} ({form.phone})</p>
                <p><strong className="text-[#171717]">Location:</strong> {form.city}, {form.state}</p>
                <p><strong className="text-[#171717]">Format:</strong> {form.franchiseFormat}</p>
                <p><strong className="text-[#171717]">Budget:</strong> {form.investmentRange}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                Additional Comments (Optional)
                <textarea
                  rows={3}
                  maxLength={2000}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share preferred locality, property frontage, or questions for our franchise team."
                  data-testid="input-application-message"
                  className="mt-2 w-full resize-y rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#D9A441] focus:bg-white"
                />
              </label>
            </div>

            <div className="space-y-3 border-t border-neutral-200 pt-4 text-xs leading-5 text-neutral-600">
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  data-testid="checkbox-application-consent"
                  className="mt-0.5 h-4 w-4 accent-[#171717]"
                />
                <span>I consent to Sardaar Ji Dhaba contacting me by phone, WhatsApp, or email regarding this franchise enquiry.</span>
              </label>
              {fieldErrors.consent && <p className="text-xs text-[#8E3028]">{fieldErrors.consent}</p>}

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={form.privacyAccepted}
                  onChange={(e) => updateField('privacyAccepted', e.target.checked)}
                  data-testid="checkbox-application-privacy"
                  className="mt-0.5 h-4 w-4 accent-[#171717]"
                />
                <span>
                  I have read and accept the <Link href={canonicalHref('/privacy-policy')} className="font-semibold text-[#8E3028] underline">Privacy Policy</Link> and understand that submitting this form is an enquiry, not a franchise offer or guarantee of profitability.
                </span>
              </label>
              {fieldErrors.privacyAccepted && <p className="text-xs text-[#8E3028]">{fieldErrors.privacyAccepted}</p>}
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-[#8E3028]/30 bg-[#8E3028]/10 px-4 py-3 text-xs font-medium text-[#8E3028]">
            {error}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setError('');
                setStep((prev) => Math.max(1, prev - 1));
              }}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-xs font-bold text-[#171717] hover:bg-[#F7F1E7]"
              data-testid="button-step-back"
            >
              <ArrowLeft size={15} /> Back
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-500">
              <ShieldCheck size={14} className="text-[#8E3028]" /> Private &amp; confidential review
            </span>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3 text-sm font-bold text-[#171717] transition-transform hover:-translate-y-0.5"
              data-testid="button-step-next"
            >
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              data-testid="button-submit-application"
            >
              {sending ? 'Submitting Application...' : 'Submit Franchise Application'} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export function FranchiseHeroQuickForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [investmentRange, setInvestmentRange] = useState('₹18–22 lakh');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const startedRef = useRef(false);

  const onStart = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      void trackEvent('franchise_form_start', 'homepage-hero-form');
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!validateIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (city.trim().length < 2) {
      setError('Please enter your preferred city.');
      return;
    }
    if (!consent) {
      setError('Please agree to the privacy notice so we can contact you.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'franchise',
          source: 'homepage-franchise-form',
          website,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          investmentRange,
          message: `Homepage franchise enquiry for ${city.trim()} (Budget: ${investmentRange}).`,
          consent,
          utm: getUtmParams(),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message ?? 'Could not save your enquiry. Please try again.');
      }
      await trackEvent('franchise_form_submit', 'homepage-hero-form');
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your enquiry. Please try again.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    const waUrl = `https://wa.me/${brand.phoneLink.slice(1)}?text=${encodeURIComponent(
      `Hi Sardaar Ji Dhaba, I just requested franchise details for ${city}. Name: ${name}, Budget: ${investmentRange}.`
    )}`;
    return (
      <div className="rounded-xl border border-white/15 bg-white p-7 text-[#171717] shadow-2xl md:p-8" data-testid="home-franchise-confirmation">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#D9A441]/25 text-[#8E3028]">
          <CheckCircle2 size={24} />
        </div>
        <h2 className="mt-5 font-display text-3xl text-[#171717]">Enquiry Received</h2>
        <p className="mt-3 text-sm leading-6 text-neutral-600">
          Thank you, {name}. Our franchise team will review your interest for <strong>{city}</strong> and get in touch shortly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => void trackEvent('whatsapp_click', 'home-confirmation')}
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-bold text-[#F7F1E7]"
          >
            <MessageCircle size={15} className="text-[#D9A441]" /> Follow up on WhatsApp
          </a>
          <Link href={canonicalHref('/franchise/apply')} className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-4 py-2.5 text-xs font-bold text-[#171717]">
            Full Application <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/15 bg-white p-6 text-[#171717] shadow-2xl md:p-8">
      <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">Franchise Enquiry Desk</p>
      <h2 className="mt-2.5 font-display text-2xl leading-tight tracking-[-.03em] text-[#171717] md:text-3xl">
        Request Franchise Information
      </h2>
      <p className="mt-2 text-xs leading-5 text-neutral-600">
        Explore Express, Classic, or Premium formats for your city. Initial review is complimentary.
      </p>

      <form onSubmit={submit} className="mt-5 space-y-3.5" noValidate>
        <input
          name="website"
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
            Full Name
            <input
              type="text"
              required
              value={name}
              onFocus={onStart}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              autoComplete="name"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441] focus:bg-white"
            />
          </label>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
            Mobile Number
            <input
              type="tel"
              required
              value={phone}
              onFocus={onStart}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              autoComplete="tel"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441] focus:bg-white"
            />
          </label>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
            Email Address
            <input
              type="email"
              required
              value={email}
              onFocus={onStart}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441] focus:bg-white"
            />
          </label>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
            Preferred City
            <input
              type="text"
              required
              value={city}
              onFocus={onStart}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City name"
              autoComplete="address-level2"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441] focus:bg-white"
            />
          </label>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
            Indicative Budget
            <select
              value={investmentRange}
              onFocus={onStart}
              onChange={(e) => setInvestmentRange(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-[#F7F1E7]/50 px-3 py-2.5 text-sm outline-none focus:border-[#D9A441] focus:bg-white"
            >
              <option value="₹10–12 lakh">₹10–12 lakh (Express)</option>
              <option value="₹18–22 lakh">₹18–22 lakh (Classic)</option>
              <option value="₹30–40 lakh">₹30–40 lakh (Premium)</option>
              <option value="Other / need guidance">Need guidance</option>
            </select>
          </label>
        </div>

        <label className="flex items-start gap-2 pt-1 text-[11px] leading-4 text-neutral-600">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-3.5 w-3.5 accent-[#171717]"
          />
          <span>
            I consent to be contacted by Sardaar Ji Dhaba regarding this franchise enquiry per the{' '}
            <Link href={canonicalHref('/privacy-policy')} className="font-semibold text-[#8E3028] underline">Privacy Policy</Link>.
          </span>
        </label>

        {error && <p role="alert" className="text-xs font-medium text-[#8E3028]">{error}</p>}

        <button
          type="submit"
          disabled={sending}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#171717] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          data-testid="button-home-franchise-submit"
        >
          {sending ? 'Submitting...' : 'Request Franchise Details'} <ArrowRight size={16} />
        </button>
        <p className="text-center text-[10px] text-neutral-500">
          Enquiry only · No territory reservation or guaranteed returns.
        </p>
      </form>
    </div>
  );
}
