import { getDatabase, json, readJson, requireSameOrigin } from './_utils';
import type { Env, PagesFunction } from './_utils';

const allowedFormats = new Set(['Express Dhaba', 'Classic Dhaba', 'Premium Dhaba', 'Need guidance choosing']);
const allowedPropertyOptions = new Set(['Yes', 'No', 'In the process of identifying']);
const allowedTimelines = new Set(['Within 3 months', '3–6 months', '6–12 months', 'More than 12 months', 'Not decided']);

function cleanPhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\s\-().]/g, '');
}

function isValidPhone(value: unknown): boolean {
  const digits = cleanPhone(value);
  if (!/^\+?\d{7,15}$/.test(digits)) return false;
  // If 10 digits or +91/91 prefix, validate standard Indian mobile pattern (starts with 6-9)
  const indian = digits.replace(/^(?:\+91|91|0)/, '');
  if (digits.startsWith('+91') || (digits.length === 10 && !digits.startsWith('+'))) {
    return /^[6-9]\d{9}$/.test(indian);
  }
  return true;
}

function sanitizeUtm(raw: unknown): Record<string, string> | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const allowedKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'landingPage', 'referrer'];
  const out: Record<string, string> = {};
  for (const key of allowedKeys) {
    const val = (raw as Record<string, unknown>)[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      out[key] = val.trim().slice(0, 200);
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function isInquiry(inquiry: Record<string, unknown>) {
  if (inquiry.website !== undefined && typeof inquiry.website !== 'string') return false;
  if (typeof inquiry.website === 'string' && inquiry.website.trim().length > 0) return false;
  if (inquiry.source !== undefined && (typeof inquiry.source !== 'string' || inquiry.source.length > 100)) return false;

  const validBase =
    (inquiry.kind === 'contact' || inquiry.kind === 'franchise' || inquiry.kind === 'consulting') &&
    typeof inquiry.name === 'string' &&
    inquiry.name.trim().length >= 2 &&
    inquiry.name.length <= 100 &&
    typeof inquiry.email === 'string' &&
    inquiry.email.length <= 160 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email.trim());

  if (!validBase) return false;
  if (inquiry.phone !== undefined && !isValidPhone(inquiry.phone)) return false;
  if (inquiry.whatsappNumber !== undefined && inquiry.whatsappNumber !== '' && !isValidPhone(inquiry.whatsappNumber)) return false;
  if (inquiry.city !== undefined && (typeof inquiry.city !== 'string' || inquiry.city.length > 100)) return false;
  if (inquiry.state !== undefined && (typeof inquiry.state !== 'string' || inquiry.state.trim().length < 2 || inquiry.state.length > 100)) return false;
  if (inquiry.franchiseFormat !== undefined && (typeof inquiry.franchiseFormat !== 'string' || inquiry.franchiseFormat.length > 80)) return false;
  if (inquiry.ownsCommercialProperty !== undefined && (typeof inquiry.ownsCommercialProperty !== 'string' || inquiry.ownsCommercialProperty.length > 60)) return false;
  if (inquiry.openingTimeline !== undefined && (typeof inquiry.openingTimeline !== 'string' || inquiry.openingTimeline.length > 60)) return false;
  if (inquiry.profession !== undefined && (typeof inquiry.profession !== 'string' || inquiry.profession.length > 100)) return false;
  if (inquiry.supervisionTime !== undefined && (typeof inquiry.supervisionTime !== 'string' || inquiry.supervisionTime.length > 100)) return false;

  if (inquiry.kind === 'contact') {
    return (
      typeof inquiry.message === 'string' &&
      inquiry.message.trim().length >= 4 &&
      inquiry.message.length <= 2000 &&
      inquiry.consent === true
    );
  }

  if (inquiry.kind === 'consulting') {
    return (
      isValidPhone(inquiry.phone) &&
      typeof inquiry.restaurantName === 'string' &&
      inquiry.restaurantName.trim().length >= 2 &&
      inquiry.restaurantName.length <= 120 &&
      typeof inquiry.city === 'string' &&
      inquiry.city.trim().length >= 2 &&
      typeof inquiry.service === 'string' &&
      inquiry.service.trim().length >= 2 &&
      inquiry.service.length <= 100 &&
      typeof inquiry.message === 'string' &&
      inquiry.message.trim().length >= 4 &&
      inquiry.message.length <= 2000 &&
      inquiry.consent === true
    );
  }

  // Franchise enquiries (multi-step application or quick franchise form)
  if (inquiry.kind === 'franchise') {
    const isFullApplication = inquiry.source === 'franchise-application' || inquiry.source === 'franchise-page-form';
    const validFullDetails = !isFullApplication || (
      typeof inquiry.state === 'string' &&
      inquiry.state.trim().length >= 2 &&
      allowedFormats.has(String(inquiry.franchiseFormat)) &&
      allowedPropertyOptions.has(String(inquiry.ownsCommercialProperty)) &&
      allowedTimelines.has(String(inquiry.openingTimeline))
    );
    const messageOk =
      inquiry.message === undefined ||
      (typeof inquiry.message === 'string' && inquiry.message.length <= 2000);

    return (
      validFullDetails &&
      messageOk &&
      isValidPhone(inquiry.phone) &&
      typeof inquiry.city === 'string' &&
      inquiry.city.trim().length >= 2 &&
      typeof inquiry.investmentRange === 'string' &&
      inquiry.investmentRange.trim().length >= 2 &&
      inquiry.investmentRange.length <= 100 &&
      (inquiry.experience === undefined || (typeof inquiry.experience === 'string' && inquiry.experience.length <= 120)) &&
      inquiry.consent === true
    );
  }

  return false;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (!isInquiry(body)) {
    return json({ message: 'Please check your name, Indian mobile number, email and required fields.' }, 400);
  }

  const email = String(body.email).trim().toLowerCase();
  const kind = String(body.kind);
  const utm = sanitizeUtm(body.utm);
  const inquiry: Record<string, unknown> = { ...body };
  delete inquiry.website;
  delete inquiry.utm;

  const trimmedMessage = typeof body.message === 'string' && body.message.trim().length > 0
    ? body.message.trim()
    : `Franchise application for ${String(body.franchiseFormat || 'Sardaar Ji Dhaba')} in ${String(body.city || '').trim()}.`;

  try {
    const db = await getDatabase(env);
    const now = Date.now();
    const fiveMinutesAgo = now - 5 * 60 * 1000;
    const duplicate = await db.prepare(
      'SELECT id FROM inquiries WHERE email = ? AND kind = ? AND created_at >= ? LIMIT 1',
    ).bind(email, kind, fiveMinutesAgo).first<{ id: number }>();

    if (duplicate) {
      return json(
        { message: 'We already received your enquiry recently. Our team will reach out shortly, or you can message us on WhatsApp.' },
        409,
      );
    }

    const inquiryData = {
      ...inquiry,
      name: String(body.name).trim(),
      email,
      phone: typeof body.phone === 'string' ? body.phone.trim() : undefined,
      whatsappNumber: typeof body.whatsappNumber === 'string' && body.whatsappNumber.trim() ? body.whatsappNumber.trim() : undefined,
      city: typeof body.city === 'string' ? body.city.trim() : undefined,
      state: typeof body.state === 'string' ? body.state.trim() : undefined,
      message: trimmedMessage,
      ...(utm ? { utm } : {}),
      createdAt: new Date(now).toISOString(),
      consentGivenAt: new Date(now).toISOString(),
      consentNoticeVersion: '2026-12-12-v2',
    };
    await db.prepare(
      'INSERT INTO inquiries (email, kind, created_at, data_json) VALUES (?, ?, ?, ?)',
    ).bind(email, kind, now, JSON.stringify(inquiryData)).run();

    return json({ status: 'saved' }, 201);
  } catch (error) {
    console.error('Could not persist inquiry', error);
    return json({ message: 'The enquiry could not be saved. Please call or WhatsApp the dhaba directly.' }, 503);
  }
};
