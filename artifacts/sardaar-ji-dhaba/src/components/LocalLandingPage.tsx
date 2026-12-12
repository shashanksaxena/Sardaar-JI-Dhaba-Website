import { ArrowRight, ArrowUpRight, Clock3, MapPin, Phone, Utensils } from 'lucide-react';
import { Link } from '@/components/Layout';
import { OptimizedImage } from '@/components/OptimizedImage';
import { business } from '@/config/business';
import { trackEvent } from '@/lib/analytics';

type LocalLandingPageProps = {
  city: 'Noida' | 'Prayagraj';
  canonicalPath: string;
  heading: string;
  address: string;
  postalCode?: string;
  hours?: { display: string; opens: string; closes: string; days: string[] };
  mapUrl?: string;
  latitude?: number | null;
  longitude?: number | null;
  description: string;
  localHighlights?: string[];
  image: string;
  zomatoUrl?: string;
};

export function LocalLandingPage({
  city,
  canonicalPath,
  heading,
  address,
  postalCode,
  hours,
  mapUrl: configuredMapUrl,
  latitude,
  longitude,
  description,
  localHighlights = [],
  image,
  zomatoUrl,
}: LocalLandingPageProps) {
  const mapQuery = `${business.name}, ${address}, ${city}, Uttar Pradesh${postalCode ? ` ${postalCode}` : ''}`;
  const mapUrl = configuredMapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const searchQuery = encodeURIComponent(`${business.name} ${city}`);
  const sameAs = [business.social.instagramUrl, city === 'Prayagraj' ? business.orderUrl : null].filter(
    (profile): profile is string => Boolean(profile),
  );

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${business.siteUrl}${canonicalPath.replace(/\/+$/, '')}/#restaurant`,
    name: `${business.name} — ${city}`,
    url: `${business.siteUrl}${canonicalPath.replace(/\/+$/, '')}/`,
    telephone: business.phone.e164,
    image: `${business.siteUrl}${image}`,
    servesCuisine: business.cuisine,
    priceRange: business.priceRange,
    hasMenu: `${business.siteUrl}/menu/`,
    sameAs,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address,
      addressLocality: city,
      addressRegion: 'Uttar Pradesh',
      ...(postalCode ? { postalCode } : {}),
      addressCountry: 'IN',
    },
    ...(hours
      ? {
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: hours.days.map((day) => `https://schema.org/${day}`),
              opens: hours.opens,
              closes: hours.closes,
            },
          ],
        }
      : {}),
    ...(latitude != null && longitude != null
      ? { geo: { '@type': 'GeoCoordinates', latitude, longitude } }
      : {}),
    hasMap: mapUrl,
  };

  return (
    <>
      <template
        data-seo-jsonld=""
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, '\\u003c') }}
      />

      {/* Hero Section */}
      <section className="bg-[#171717] text-[#F7F1E7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#D9A441]">
              Punjabi &amp; North Indian Restaurant · {city}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.02] tracking-[-.04em] text-white sm:text-5xl md:text-6xl">
              {heading}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#F7F1E7]/80">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/menu"
                onClick={() => void trackEvent('menu_view', `location-${city}`)}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3 text-sm font-bold text-[#171717]"
              >
                <Utensils size={16} /> Explore Full Menu
              </Link>
              <a
                href={zomatoUrl ?? `https://www.zomato.com/search?q=${searchQuery}`}
                onClick={() => void trackEvent('order_click', `zomato-${city}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/60 px-5 py-3 text-sm font-bold text-[#D9A441] hover:bg-[#D9A441] hover:text-[#171717]"
              >
                Order on Zomato <ArrowUpRight size={16} />
              </a>
              <a
                href={`https://www.swiggy.com/search?query=${searchQuery}`}
                onClick={() => void trackEvent('order_click', `swiggy-${city}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:border-[#D9A441]"
              >
                Swiggy Search <ArrowUpRight size={16} />
              </a>
              <a
                href={`tel:${business.phone.e164}`}
                onClick={() => void trackEvent('phone_click', `location-${city}`)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:border-[#D9A441]"
              >
                <Phone size={15} /> Call Outlet
              </a>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-white/15 bg-[#171717] sm:min-h-[380px]">
            <OptimizedImage
              src={image}
              alt={`${business.name} in ${city}`}
              priority
              pictureClassName="absolute inset-0 block h-full w-full"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Outlet Details & Google Maps */}
      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
              Visit Sardaar Ji Dhaba
            </p>
            <h2 className="mt-3 font-display text-3xl text-[#171717] md:text-4xl">
              Address, Hours &amp; Contact in {city}
            </h2>
            <dl className="mt-8 divide-y divide-[#171717]/12 rounded-xl border border-[#171717]/12 bg-white px-6">
              <div className="flex gap-4 py-5">
                <MapPin className="mt-1 shrink-0 text-[#8E3028]" size={18} />
                <div>
                  <dt className="font-semibold text-[#171717]">Verified Address</dt>
                  <dd className="mt-1 text-sm leading-6 text-neutral-600">
                    {address}
                    {postalCode ? `, ${postalCode}` : ''}, {city}, Uttar Pradesh
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Phone className="mt-1 shrink-0 text-[#8E3028]" size={18} />
                <div>
                  <dt className="font-semibold text-[#171717]">Phone</dt>
                  <dd className="mt-1 text-sm">
                    <a
                      href={`tel:${business.phone.e164}`}
                      onClick={() => void trackEvent('phone_click', `location-detail-${city}`)}
                      className="font-semibold text-[#8E3028] underline underline-offset-4"
                    >
                      {business.phone.display}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Clock3 className="mt-1 shrink-0 text-[#8E3028]" size={18} />
                <div>
                  <dt className="font-semibold text-[#171717]">Opening Hours</dt>
                  <dd className="mt-1 text-sm text-neutral-600">
                    {hours?.display ?? 'Call to confirm current hours'}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={mapUrl}
                onClick={() => void trackEvent('location_click', `maps-${city}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3 text-sm font-bold text-[#171717]"
              >
                Open in Google Maps <ArrowUpRight size={16} />
              </a>
              <Link
                href="/franchise"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-3 text-sm font-bold text-[#171717]"
              >
                Interested in a Franchise? <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex min-h-[300px] flex-col items-start justify-center rounded-xl border border-[#171717]/12 bg-white p-8 shadow-sm md:p-10">
              <MapPin className="text-[#8E3028]" size={32} aria-hidden="true" />
              <p className="mt-5 font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">
                Directions &amp; Navigation
              </p>
              <h3 className="mt-2 font-display text-3xl text-[#171717]">
                Find Sardaar Ji Dhaba in {city}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-neutral-600">
                Open verified turn-by-turn directions directly in Google Maps. Map services load only when you choose to open the route.
              </p>
              <a
                href={mapUrl}
                onClick={() => void trackEvent('location_click', `maps-card-${city}`)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-[#F7F1E7]"
              >
                Get Google Maps Directions <ArrowUpRight size={16} />
              </a>
            </div>

            {localHighlights.length > 0 && (
              <div className="rounded-xl border border-[#171717]/12 bg-white p-7">
                <h3 className="font-display text-2xl text-[#171717]">Dining &amp; Cuisine Highlights in {city}</h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-neutral-700">
                  {localHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A441]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
