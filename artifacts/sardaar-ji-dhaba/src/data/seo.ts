import { business } from '../config/business';
import { brand, stories } from './content';

export type SeoMetadata = {
  title: string;
  description: string;
  image: string;
  type?: 'website' | 'article' | 'restaurant';
  indexable?: boolean;
  priority?: number;
};

export const seoRoutes: Record<string, SeoMetadata> = {
  '/': {
    title: 'Sardaar Ji Dhaba | Punjabi Restaurant & Franchise',
    description: 'Sardaar Ji Dhaba serves authentic Punjabi and North Indian hospitality since 2018 in Noida and Prayagraj. Explore franchise opportunities and our menu.',
    image: '/images/og/home-1200x630.jpg',
    type: 'website',
    priority: 1.0,
  },
  '/franchise': {
    title: 'Sardaar Ji Dhaba Franchise | Investment and Formats',
    description: 'Partner with Sardaar Ji Dhaba, an established Punjabi restaurant brand since 2018. Compare Express, Classic and Premium formats starting at ₹10–12 lakh.',
    image: '/images/og/franchise-1200x630.jpg',
    priority: 1.0,
  },
  '/franchise/formats': {
    title: 'Franchise Formats and Cost | Sardaar Ji Dhaba',
    description: 'Compare Express, Classic and Premium franchise formats, space requirements, ₹3 lakh franchise fee, 5% royalty and investment breakups.',
    image: '/images/og/formats-1200x630.jpg',
    priority: 0.9,
  },
  '/franchise/process': {
    title: '7-Step Restaurant Franchise Process | Sardaar Ji Dhaba',
    description: 'Understand the 7-step Sardaar Ji Dhaba franchise journey from initial enquiry and site assessment to setup training and restaurant launch.',
    image: '/images/og/process-1200x630.jpg',
    priority: 0.8,
  },
  '/franchise/apply': {
    title: 'Apply for Franchise | Sardaar Ji Dhaba Expansion',
    description: 'Submit your Sardaar Ji Dhaba franchise application. Share your preferred city, format and budget readiness to start an initial conversation.',
    image: '/images/og/franchise-1200x630.jpg',
    priority: 0.9,
  },
  '/why-sardaar-ji': {
    title: 'Why Sardaar Ji Dhaba | Punjabi Hospitality Since 2018',
    description: 'Discover why entrepreneurs choose Sardaar Ji Dhaba: authentic Punjabi food identity since 2018, Noida & Prayagraj operations, SOPs and training.',
    image: '/images/og/why-sardaar-ji-1200x630.jpg',
    priority: 0.8,
  },
  '/about': {
    title: `Our Story Since ${business.established} | Sardaar Ji Dhaba`,
    description: `Every great story begins around a table. Discover Sardaar Ji Dhaba’s journey since ${business.established} across Noida and Prayagraj.`,
    image: '/images/og/about-1200x630.jpg',
    priority: 0.7,
  },
  '/menu': {
    title: 'Punjabi & North Indian Menu | Sardaar Ji Dhaba',
    description: 'Browse Punjabi starters, Dal Makhani, Butter Chicken, Paneer Tikka, tandoori breads, rice, desserts & drinks at Sardaar Ji Dhaba.',
    image: '/images/og/menu-1200x630.jpg',
    priority: 0.9,
  },
  '/gallery': {
    title: 'Food & Restaurant Gallery | Sardaar Ji Dhaba',
    description: 'View authentic food, restaurant interiors, storefronts, dining experiences and brand moments from Sardaar Ji Dhaba in Noida and Prayagraj.',
    image: '/images/og/gallery-1200x630.jpg',
    priority: 0.6,
  },
  '/locations': {
    title: 'Noida & Prayagraj Outlets | Sardaar Ji Dhaba',
    description: 'Visit Sardaar Ji Dhaba in Noida (Sector 119) and Prayagraj (Civil Lines). View exact addresses, opening hours, contact details and directions.',
    image: '/images/og/locations-1200x630.jpg',
    priority: 0.8,
  },
  '/locations/noida': {
    title: 'Punjabi Restaurant in Noida | Sardaar Ji Dhaba',
    description: 'Visit Sardaar Ji Dhaba at The Aranya, Sector 119, Noida for authentic Punjabi and North Indian food, contact details and Google Maps directions.',
    image: '/images/og/noida-1200x630.jpg',
    type: 'restaurant',
    priority: 0.9,
  },
  '/locations/prayagraj': {
    title: 'Punjabi Restaurant in Prayagraj | Sardaar Ji Dhaba',
    description: 'Visit Sardaar Ji Dhaba at 138C MG Marg, Civil Lines, Prayagraj (open 11 AM–11 PM) for Punjabi and North Indian dining and directions.',
    image: '/images/og/prayagraj-1200x630.jpg',
    type: 'restaurant',
    priority: 0.9,
  },
  '/success-story': {
    title: 'Sardaar Ji Dhaba Growth Story | Noida & Prayagraj',
    description: `How Sardaar Ji Dhaba grew from its ${business.established} beginnings into established Punjabi restaurants in Noida and Prayagraj.`,
    image: '/images/og/success-story-1200x630.jpg',
    priority: 0.6,
  },
  '/restaurant-consulting': {
    title: 'Restaurant Consulting | RestroGrowth by Sardaar Ji',
    description: 'Practical restaurant consulting for Indian restaurants: operations, SOPs, food cost control, marketing and technology with RestroGrowth.',
    image: '/images/og/home-1200x630.jpg',
    priority: 0.7,
  },
  '/blog': {
    title: 'Franchise Guides, Recipes & City Food | Sardaar Ji',
    description: 'Read practical guides on restaurant franchising in India, SOPs, Noida and Prayagraj dining, and classic Punjabi recipes.',
    image: '/images/og/blog-1200x630.jpg',
    priority: 0.8,
  },
  '/contact': {
    title: 'Contact Sardaar Ji Dhaba | Noida & Prayagraj',
    description: 'Contact Sardaar Ji Dhaba for restaurant tables, catering enquiries, Noida and Prayagraj outlet queries or franchise conversations.',
    image: '/images/og/contact-1200x630.jpg',
    priority: 0.6,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Sardaar Ji Dhaba',
    description: 'Read how Sardaar Ji Dhaba collects, protects and handles personal information submitted through website forms and enquiry channels.',
    image: '/images/og/home-1200x630.jpg',
    priority: 0.3,
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Sardaar Ji Dhaba',
    description: 'Review website terms for Sardaar Ji Dhaba, including menu disclosures, outlet details and franchise enquiry disclaimers.',
    image: '/images/og/home-1200x630.jpg',
    priority: 0.3,
  },
  '/admin': {
    title: 'Admin | Sardaar Ji Dhaba',
    description: 'Private Sardaar Ji Dhaba administration page.',
    image: '/images/og/home-1200x630.jpg',
    indexable: false,
  },
};

export function getSeoMetadata(route: string): SeoMetadata | undefined {
  route = route === '/' ? route : route.replace(/\/+$/, '');
  const staticMetadata = seoRoutes[route];
  if (staticMetadata) return staticMetadata;

  const story = route.startsWith('/blog/')
    ? stories.find((item) => route === `/blog/${item.id}`)
    : undefined;
  if (!story) return undefined;

  const dishName = story.title.replace(/^How to Make (?:Restaurant Style )?/i, '');
  return {
    title: story.seoTitle ?? `${dishName} Recipe | ${brand.name}`,
    description: story.seoDescription ?? story.excerpt,
    image:
      story.category === 'Recipe guide' && story.image !== `/images/blog/${story.id}.png`
        ? '/images/og/home-1200x630.jpg'
        : story.image,
    type: 'article',
    priority: story.category === 'Recipe guide' ? 0.6 : 0.7,
  };
}
