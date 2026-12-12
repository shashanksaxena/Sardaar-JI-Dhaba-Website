import { business } from '@/config/business';
import { menu, stories } from '@/data/content';
import { getFaqItems } from '@/data/faqs';
import { getSeoMetadata } from '@/data/seo';

const sameAs = [
  business.social.instagramUrl,
  business.social.facebookUrl,
  business.social.swiggyUrl,
  business.social.zomatoUrl,
].filter((profile): profile is string => Boolean(profile));

function canonicalUrl(route: string) {
  const path = route === '/' ? route : `/${route.replace(/^\/+|\/+$/g, '')}/`;
  return `${business.siteUrl}${path}`;
}

function buildRestaurantSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${business.siteUrl}/#restaurant`,
    name: business.name,
    url: business.siteUrl,
    telephone: business.phone.e164,
    image: `${business.siteUrl}${business.logo}`,
    servesCuisine: business.cuisine,
    priceRange: business.priceRange,
    hasMenu: canonicalUrl('/menu'),
    sameAs,
    department: business.outlets.map((outlet) => ({
      '@type': 'Restaurant',
      '@id': `${canonicalUrl(`/locations/${outlet.id}`)}#restaurant`,
      name: `${business.name} — ${outlet.city}`,
      url: canonicalUrl(`/locations/${outlet.id}`),
      telephone: business.phone.e164,
      image: `${business.siteUrl}${outlet.image}`,
      servesCuisine: business.cuisine,
      priceRange: business.priceRange,
      hasMenu: canonicalUrl('/menu'),
      sameAs: [
        business.social.instagramUrl,
        ...(outlet.id === 'prayagraj' && business.social.zomatoUrl ? [business.social.zomatoUrl] : []),
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: outlet.streetAddress,
        addressLocality: outlet.city,
        addressRegion: outlet.addressRegion,
        ...(outlet.postalCode ? { postalCode: outlet.postalCode } : {}),
        addressCountry: 'IN',
      },
      ...(outlet.latitude !== null && outlet.longitude !== null
        ? { geo: { '@type': 'GeoCoordinates', latitude: outlet.latitude, longitude: outlet.longitude } }
        : {}),
      ...(outlet.hours
        ? {
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: outlet.hours.days,
                opens: outlet.hours.opens,
                closes: outlet.hours.closes,
              },
            ],
          }
        : {}),
      hasMap: outlet.mapUrl,
    })),
  };
}

function buildBreadcrumbSchema(route: string, storyTitle?: string) {
  const items: { name: string; item: string }[] = [{ name: business.name, item: business.siteUrl }];

  if (route.startsWith('/franchise/')) {
    items.push({ name: 'Franchise', item: canonicalUrl('/franchise') });
  } else if (route.startsWith('/locations/')) {
    items.push({ name: 'Locations', item: canonicalUrl('/locations') });
  } else if (route.startsWith('/blog/')) {
    items.push({ name: 'Blog', item: canonicalUrl('/blog') });
  }

  items.push({
    name: storyTitle ?? getSeoMetadata(route)?.title ?? route,
    item: canonicalUrl(route),
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

function buildFaqSchema(route: string) {
  const faqItems = getFaqItems(route);
  if (faqItems.length === 0) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function buildRouteSchemas(route: string) {
  route = route === '/' ? route : route.replace(/\/+$/, '');
  const schemas: Record<string, unknown>[] = [];
  const faqSchema = buildFaqSchema(route);
  const story = route.startsWith('/blog/')
    ? stories.find((item) => route === `/blog/${item.id}`)
    : undefined;

  if (route === '/') {
    schemas.push(
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${business.siteUrl}/#organization`,
        name: business.name,
        url: business.siteUrl,
        logo: `${business.siteUrl}${business.logo}`,
        sameAs,
        foundingDate: String(business.established),
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: business.phone.e164,
          contactType: 'customer service and franchise enquiries',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: business.name,
        url: business.siteUrl,
        publisher: { '@id': `${business.siteUrl}/#organization` },
      },
      buildRestaurantSchema(),
    );
  }

  if (route !== '/') {
    schemas.push(buildBreadcrumbSchema(route, story?.title));
  }

  if (route === '/restaurant-consulting') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonicalUrl('/restaurant-consulting')}#service`,
      name: 'RestroGrowth Restaurant Consulting',
      serviceType: 'Restaurant consulting',
      description: getSeoMetadata(route)?.description,
      url: canonicalUrl('/restaurant-consulting'),
      provider: {
        '@type': 'Organization',
        name: 'Sardaar Ji Dhaba',
        url: business.siteUrl,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
    });
  }

  if (route === '/menu') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Menu',
      name: `${business.name} Menu`,
      url: canonicalUrl('/menu'),
      hasMenuSection: Array.from(new Set(menu.map((item) => item.category))).map((category) => ({
        '@type': 'MenuSection',
        name: category,
        hasMenuItem: menu
          .filter((item) => item.category === category)
          .map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            ...(item.description?.trim() && !/pending confirmation/i.test(item.description)
              ? { description: item.description }
              : {}),
          })),
      })),
    });
  }

  if (story) {
    const authorSchema = story.author
      ? {
          '@type': 'Person',
          name: story.author.name,
          jobTitle: story.author.role,
          ...(story.author.url ? { url: story.author.url } : {}),
        }
      : { '@type': 'Organization', name: business.name };

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: story.title,
      description: story.excerpt,
      ...(story.category !== 'Recipe guide' || story.image === `/images/blog/${story.id}.png`
        ? { image: `${business.siteUrl}${story.image}` }
        : {}),
      author: authorSchema,
      publisher: {
        '@type': 'Organization',
        name: business.name,
        url: business.siteUrl,
        logo: { '@type': 'ImageObject', url: `${business.siteUrl}${business.logo}` },
      },
      ...(story.publishedAt ? { datePublished: story.publishedAt } : {}),
      ...(story.modifiedAt
        ? { dateModified: story.modifiedAt }
        : story.publishedAt
          ? { dateModified: story.publishedAt }
          : {}),
      mainEntityOfPage: canonicalUrl(route),
    });

    if (story.ingredients?.length && story.method?.length && story.image === `/images/blog/${story.id}.png`) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        '@id': `${canonicalUrl(route)}#recipe`,
        name: story.title,
        description: story.excerpt,
        image: `${business.siteUrl}${story.image}`,
        author: authorSchema,
        ...(story.publishedAt ? { datePublished: story.publishedAt } : {}),
        ...(story.modifiedAt ? { dateModified: story.modifiedAt } : {}),
        recipeIngredient: story.ingredients,
        recipeInstructions: story.method.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          text: step,
        })),
        keywords: story.keywords,
        mainEntityOfPage: canonicalUrl(route),
      });
    }
  }

  if (faqSchema) schemas.push(faqSchema);
  return schemas;
}

export function SeoSchema({ route }: { route: string }) {
  return (
    <>
      {buildRouteSchemas(route).map((schema, index) => (
        <template
          key={`${route}-schema-${index}`}
          data-seo-jsonld=""
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
