export type AnalyticsEventName =
  | 'franchise_cta_click'
  | 'franchise_form_start'
  | 'franchise_step_complete'
  | 'franchise_form_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'format_select'
  | 'menu_view'
  | 'location_click'
  | 'order_click'
  | 'contact_submission'
  | 'consulting_form_cta_click'
  | 'consulting_lead_submission';

const UTM_STORAGE_KEY = 'sardaar_utm_attribution';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landingPage?: string;
  referrer?: string;
};

export function captureUtmParams() {
  if (typeof window === 'undefined') return;
  try {
    const search = new URLSearchParams(window.location.search);
    const existingRaw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    const existing: UtmParams = existingRaw ? JSON.parse(existingRaw) : {};
    const next: UtmParams = { ...existing };

    for (const key of UTM_KEYS) {
      const value = search.get(key);
      if (value && value.trim()) next[key] = value.trim().slice(0, 160);
    }
    if (!next.landingPage) {
      next.landingPage = `${window.location.pathname}${window.location.search}`.slice(0, 200);
    }
    if (!next.referrer && document.referrer && !document.referrer.startsWith(window.location.origin)) {
      next.referrer = document.referrer.slice(0, 200);
    }
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage access may be restricted in private browsing contexts.
  }
}

export function getUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function trackEvent(name: AnalyticsEventName, label?: string) {
  if (typeof window === 'undefined') return;
  if (window.localStorage.getItem('sardaar_cookie_consent') !== 'accepted') return;

  const analyticsWindow = window as Window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  analyticsWindow.gtag?.('event', name, {
    event_label: label,
    page_path: window.location.pathname,
  });
  analyticsWindow.dataLayer?.push({
    event: name,
    event_label: label,
    page_path: window.location.pathname,
  });

  try {
    await fetch('/api/analytics/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        path: window.location.pathname,
        ...(label ? { label: label.slice(0, 120) } : {}),
        consent: true,
      }),
      keepalive: true,
    });
  } catch {
    // Analytics must never block user interactions.
  }
}

export function loadOptionalAnalytics() {
  if (typeof window === 'undefined') return;
  const analyticsWindow = window as Window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.gtag =
    analyticsWindow.gtag ||
    function () {
      // eslint-disable-next-line prefer-rest-params
      analyticsWindow.dataLayer?.push(arguments);
    };
  analyticsWindow.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  analyticsWindow.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  if (!document.getElementById('sardaar-google-analytics')) {
    analyticsWindow.gtag('js', new Date());
    analyticsWindow.gtag('config', 'G-XFGBQ9E94J');
    const analyticsScript = document.createElement('script');
    analyticsScript.id = 'sardaar-google-analytics';
    analyticsScript.async = true;
    analyticsScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-XFGBQ9E94J';
    document.head.appendChild(analyticsScript);
  }

  if (!document.getElementById('sardaar-google-tag-manager')) {
    analyticsWindow.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const tagManagerScript = document.createElement('script');
    tagManagerScript.id = 'sardaar-google-tag-manager';
    tagManagerScript.async = true;
    tagManagerScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-T32V895H';
    document.head.appendChild(tagManagerScript);
  }
}
