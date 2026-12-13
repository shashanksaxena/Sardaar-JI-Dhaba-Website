import { json, requireAdmin } from '../_utils';
import type { Env, PagesFunction } from '../_utils';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const access = await requireAdmin(request, env);
    if (access instanceof Response) return access;
    const [inquiryCount, eventCount, recentInquiriesResult, eventCountsResult] = await Promise.all([
      access.db.prepare('SELECT COUNT(*) AS count FROM inquiries').first<{ count: number }>(),
      access.db.prepare('SELECT COUNT(*) AS count FROM analytics_events').first<{ count: number }>(),
      access.db.prepare('SELECT data_json FROM inquiries ORDER BY created_at DESC LIMIT 50').all<{ data_json: string }>(),
      access.db.prepare('SELECT name AS _id, COUNT(*) AS count FROM analytics_events GROUP BY name ORDER BY count DESC').all<{ _id: string; count: number }>(),
    ]);
    return json({
      inquiries: inquiryCount?.count ?? 0,
      events: eventCount?.count ?? 0,
      eventCounts: eventCountsResult.results,
      recentInquiries: recentInquiriesResult.results.map(({ data_json }) => JSON.parse(data_json)),
    });
  } catch (error) {
    console.error('Could not load admin summary', error);
    return json({ message: 'Admin data is temporarily unavailable. Check the database connection.' }, 503);
  }
};
