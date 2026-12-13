import { getDatabase, json, readJson, requireSameOrigin } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

const allowedEvents = new Set([
  'franchise_cta_click',
  'franchise_form_start',
  'franchise_step_complete',
  'franchise_form_submit',
  'franchise_form_submission',
  'whatsapp_click',
  'phone_click',
  'format_select',
  'menu_view',
  'menu_click',
  'location_click',
  'directions_click',
  'order_click',
  'contact_submission',
  'page_view',
  'consulting_form_cta_click',
  'consulting_lead_submission',
]);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const { name, path, consent, label } = body;
  if (typeof name !== 'string' || !allowedEvents.has(name) || typeof path !== 'string' || path.length > 300 || consent !== true) {
    return json({ message: 'Invalid analytics event.' }, 400);
  }
  try {
    const data = {
      name,
      path: path.slice(0, 300),
      ...(typeof label === 'string' && label.length <= 120 ? { label } : {}),
      createdAt: new Date().toISOString(),
    };
    await getDatabase(env).prepare(
      'INSERT INTO analytics_events (name, created_at, data_json) VALUES (?, ?, ?)',
    ).bind(name, Date.now(), JSON.stringify(data)).run();
    return json({ status: 'accepted' }, 202);
  } catch (error) {
    console.error('Could not save analytics event', error);
    return json({ message: 'The event could not be saved.' }, 503);
  }
};
