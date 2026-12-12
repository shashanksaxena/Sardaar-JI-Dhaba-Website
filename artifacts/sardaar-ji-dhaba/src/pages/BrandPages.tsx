import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Linkedin,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Utensils,
} from 'lucide-react';
import { Link, Meta, PageIntro, Shell } from '@/components/Layout';
import { PhotoArt } from '@/components/OptimizedImage';
import { SemanticMenu } from '@/components/SemanticMenu';
import { business } from '@/config/business';
import { brand, locations, menu, menuBoards, values, type MenuItem } from '@/data/content';
import { getUtmParams, trackEvent } from '@/lib/analytics';

async function sendInquiry(form: HTMLFormElement, kind: 'contact' | 'consulting') {
  const values = Object.fromEntries(new FormData(form).entries());
  const consent = values.consent === 'on';
  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...values,
      kind,
      consent,
      source: kind === 'consulting' ? 'restaurant-consulting-page' : 'contact-page',
      utm: getUtmParams(),
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message ?? 'The message could not be sent. Please try again.');
}

export function AboutPage() {
  return (
    <Shell>
      <Meta
        title={`Our Story Since ${business.established} | Sardaar Ji Dhaba`}
        description={`Every great story begins around a table. Discover Sardaar Ji Dhaba’s journey since ${business.established} across Noida and Prayagraj.`}
        image="/images/og/about-1200x630.jpg"
      />
      <PageIntro
        eyebrow={`Established ${business.established} · Modern Punjabi Hospitality`}
        title="Every great story begins around a table."
        copy="A dhaba is a pause in the journey—a familiar aroma from the live tandoor, generous Punjabi gravies, and a table where nobody checks the clock."
        dark
      />

      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.95fr_1.05fr] lg:px-8">
          <div className="space-y-4">
            <PhotoArt
              src="/images/restaurant/sardaar-ji-storefront-day.jpg"
              alt="Sardaar Ji Dhaba storefront exterior"
              label="Since 2018"
              className="min-h-[320px] rounded-xl"
              priority
            />
            <div className="grid grid-cols-2 gap-4">
              <PhotoArt
                src="/images/restaurant/dining-room.jpg"
                alt="Inside Sardaar Ji Dhaba dining room"
                label="Dining Room"
                className="min-h-[180px] rounded-xl"
              />
              <PhotoArt
                src="/images/people/family-table.jpg"
                alt="Family celebrating together at Sardaar Ji Dhaba"
                label="Family Hospitality"
                className="min-h-[180px] rounded-xl"
              />
            </div>
          </div>

          <div className="lg:pt-4">
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">
              From 2018 to Noida &amp; Prayagraj
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-.03em] text-[#171717] md:text-5xl">
              Honest Punjabi cooking, built for everyday families and travellers alike.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-7 text-neutral-700">
              <p>
                In {business.established}, Sardaar Ji Dhaba opened its doors with one simple conviction: authentic roadside Punjabi food should never feel like a compromise on cleanliness, consistency or warmth.
              </p>
              <p>
                We wanted the hospitality of a Punjabi family kitchen, the theatre of a hot clay tandoor, and slow-cooked curries like Dal Makhani and Butter Chicken that bring multiple generations back to the same table.
              </p>
              <p>
                Today, with active outlets in Noida (The Aranya, Sector 119) and Prayagraj (138C Mahatma Gandhi Marg, Civil Lines), we are bringing that tested kitchen craft and Modern Punjabi Hospitality to entrepreneurs across India through structured franchise formats.
              </p>
            </div>
            <div className="mt-8 rounded-xl border-l-4 border-[#D9A441] bg-white p-5 text-sm leading-6 text-neutral-700">
              <strong className="text-[#171717]">Our guiding promise:</strong> Serve honest food, serve it generously, and make every guest feel expected.
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/franchise"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3 text-sm font-bold text-[#171717]"
              >
                Explore Franchise Opportunities <ArrowRight size={15} />
              </Link>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717]"
              >
                Visit Our Outlets
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-16 text-[#F7F1E7] lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#D9A441]">What Has Not Changed</p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.number} className="rounded-xl border border-white/10 bg-white/[0.03] p-7">
                <span className="font-mono-brand text-xs text-[#D9A441]">{value.number}</span>
                <h3 className="mt-6 font-display text-3xl text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#F7F1E7]/75">{value.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

const galleryCategories = [
  'All',
  'Food',
  'Restaurant interiors',
  'Restaurant exteriors',
  'Kitchen',
  'Dining experiences',
  'Brand moments',
] as const;

type GalleryCategory = (typeof galleryCategories)[number];

const galleryItems: {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
}[] = [
  {
    id: 'signature-thali',
    title: 'Signature Punjabi Thali',
    category: 'Food',
    image: '/images/restaurant/signature-thali.jpg',
    alt: 'Sardaar Ji Dhaba signature Punjabi thali with paneer, curry, naan and chutneys',
  },
  {
    id: 'dal-makhani',
    title: 'Slow-Simmered Dal Makhani',
    category: 'Food',
    image: '/images/blog/restaurant-style-dal-makhani.png',
    alt: 'Rich Punjabi Dal Makhani topped with butter alongside fresh naan',
  },
  {
    id: 'butter-chicken',
    title: 'Butter Chicken & Naan',
    category: 'Food',
    image: '/images/blog/restaurant-style-butter-chicken.png',
    alt: 'Creamy Butter Chicken served in copper bowl with naan',
  },
  {
    id: 'paneer-tikka',
    title: 'Smoky Paneer Tikka',
    category: 'Food',
    image: '/images/blog/restaurant-style-paneer-tikka.png',
    alt: 'Tandoor roasted Paneer Tikka with mint chutney and onion',
  },
  {
    id: 'tandoori-chicken',
    title: 'Tandoori Chicken',
    category: 'Food',
    image: '/images/blog/restaurant-style-tandoori-chicken.png',
    alt: 'Clay-oven Tandoori Chicken garnished with lemon and onions',
  },
  {
    id: 'garlic-naan',
    title: 'Blistered Garlic Naan',
    category: 'Food',
    image: '/images/blog/restaurant-style-garlic-naan.png',
    alt: 'Freshly baked Garlic Naan brushed with butter and herbs',
  },
  {
    id: 'dining-room',
    title: 'Main Dining Room',
    category: 'Restaurant interiors',
    image: '/images/restaurant/dining-room.jpg',
    alt: 'Sardaar Ji Dhaba main restaurant interior during service',
  },
  {
    id: 'celebration-room',
    title: 'Family & Celebration Seating',
    category: 'Restaurant interiors',
    image: '/images/restaurant/celebration-room.jpg',
    alt: 'Spacious family dining area prepared for celebrations at Sardaar Ji Dhaba',
  },
  {
    id: 'storefront-day',
    title: 'Daytime Storefront',
    category: 'Restaurant exteriors',
    image: '/images/restaurant/sardaar-ji-storefront-day.jpg',
    alt: 'Sardaar Ji Dhaba restaurant exterior signage and entrance during the day',
  },
  {
    id: 'storefront-evening',
    title: 'Evening Lit Exterior',
    category: 'Restaurant exteriors',
    image: '/images/restaurant/sardaar-ji-storefront-evening.jpg',
    alt: 'Sardaar Ji Dhaba restaurant exterior illuminated in the evening',
  },
  {
    id: 'dhaba-exterior',
    title: 'Civil Lines Night Facade',
    category: 'Restaurant exteriors',
    image: '/images/restaurant/dhaba-exterior.jpg',
    alt: 'Sardaar Ji Dhaba Prayagraj exterior signage at night',
  },
  {
    id: 'dining-table-service',
    title: 'Fresh Kitchen Service',
    category: 'Kitchen',
    image: '/images/restaurant/dining-table-service.jpg',
    alt: 'Freshly plated North Indian curry, chutney and tandoori roti from the kitchen',
  },
  {
    id: 'takeaway-packaging',
    title: 'Takeaway & Delivery Packaging',
    category: 'Kitchen',
    image: '/images/restaurant/takeaway-order-packaging.jpg',
    alt: 'Branded Sardaar Ji Dhaba takeaway packaging and order dispatch',
  },
  {
    id: 'family-table',
    title: 'Family Table Moments',
    category: 'Dining experiences',
    image: '/images/people/family-table.jpg',
    alt: 'Family guests celebrating together at Sardaar Ji Dhaba',
  },
  {
    id: 'guest-table',
    title: 'Guest Dining Table',
    category: 'Dining experiences',
    image: '/images/people/guest-table.jpg',
    alt: 'Guest enjoying a meal inside Sardaar Ji Dhaba',
  },
  {
    id: 'live-music',
    title: 'Live Music Evening',
    category: 'Brand moments',
    image: '/images/people/live-music.jpg',
    alt: 'Packed dining room enjoying a live music celebration at Sardaar Ji Dhaba',
  },
  {
    id: 'kulhad-coffee-menu',
    title: 'Beverages & Menu Board',
    category: 'Brand moments',
    image: '/images/restaurant/kulhad-coffee-menu.jpg',
    alt: 'Cold coffee served over the printed Sardaar Ji Dhaba menu board',
  },
  ...menuBoards.map((board) => ({
    id: `board-${board.id}`,
    title: board.title,
    category: 'Brand moments' as const,
    image: board.image,
    alt: board.alt,
  })),
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  return (
    <Shell>
      <Meta
        title="Food & Restaurant Gallery | Sardaar Ji Dhaba"
        description="View authentic food, restaurant interiors, storefronts, dining experiences and brand moments from Sardaar Ji Dhaba in Noida and Prayagraj."
        image="/images/og/gallery-1200x630.jpg"
      />
      <PageIntro
        eyebrow="Authentic Brand Visuals"
        title="Food, Fire and Familiar Faces."
        copy="Real photographs of our dishes, operating restaurants, storefronts, packaging and guest celebrations in Noida and Prayagraj."
        dark
      />

      <section className="bg-[#F7F1E7] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  activeCategory === cat
                    ? 'border-[#171717] bg-[#171717] text-[#D9A441]'
                    : 'border-[#171717]/15 bg-white text-[#171717] hover:border-[#D9A441]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((photo) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-xl border border-[#171717]/10 bg-white shadow-sm"
              >
                <PhotoArt
                  src={photo.image}
                  alt={photo.alt}
                  label={photo.category}
                  className="min-h-[260px]"
                />
                <figcaption className="p-4 font-display text-xl text-[#171717]">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function MenuPage() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(menu.map((item) => item.category)))],
    [],
  );
  const filtered = useMemo(
    () =>
      menu.filter(
        (item) =>
          (active === 'All' || item.category === active) &&
          `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [active, query],
  );

  useEffect(() => {
    void trackEvent('menu_view', 'menu-page');
  }, []);

  return (
    <Shell>
      <Meta
        title="Punjabi & North Indian Menu | Sardaar Ji Dhaba"
        description="Browse Punjabi starters, Dal Makhani, Butter Chicken, Paneer Tikka, tandoori breads, rice, desserts & drinks at Sardaar Ji Dhaba."
        image="/images/og/menu-1200x630.jpg"
      />
      <PageIntro
        eyebrow="The Kitchen Menu"
        title="Come Hungry. Leave Happier."
        copy="Authentic Punjabi classics, North Indian curries, clay-oven breads and Desi Chinese favourites across our Noida and Prayagraj outlets."
        dark
      />

      <section className="bg-[#F7F1E7] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-5 border-y border-[#171717]/12 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => setActive(category)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                    active === category
                      ? 'border-[#171717] bg-[#171717] text-[#D9A441]'
                      : 'border-[#171717]/15 bg-white text-[#171717] hover:border-[#D9A441]'
                  }`}
                  data-testid={`button-filter-${category.toLowerCase()}`}
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-3 rounded-full border border-[#171717]/15 bg-white px-4 py-2.5 text-sm lg:w-72">
              <Search size={16} className="text-neutral-500" />
              <span className="sr-only">Search menu</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search dishes..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
                data-testid="input-menu-search"
              />
            </label>
          </div>

          <p className="mt-6 text-xs leading-6 text-neutral-600">
            Menu items, portion prices and availability may vary by outlet. Please confirm current pricing with the outlet before ordering, and inform our team of any food allergies or dietary requirements.
          </p>

          <div className="mt-8 grid gap-x-10 gap-y-8 rounded-xl border border-[#171717]/10 bg-white p-6 md:grid-cols-2 md:p-8">
            {filtered.map((item, index) => (
              <MenuCard
                item={item}
                key={item.id}
                categoryStart={index === 0 || item.category !== filtered[index - 1].category}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <Utensils className="mx-auto text-[#8E3028]" />
              <p className="mt-4 font-display text-2xl text-[#171717]">That plate is not on today’s list.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActive('All');
                }}
                className="mt-4 text-sm font-bold text-[#8E3028] underline"
                data-testid="button-reset-menu"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </Shell>
  );
}

function MenuCard({ item, categoryStart }: { item: MenuItem; categoryStart: boolean }) {
  return <SemanticMenu items={[item]} showCategoryHeadings={categoryStart} />;
}

export function LocationsPage() {
  return (
    <Shell>
      <Meta
        title="Noida & Prayagraj Outlets | Sardaar Ji Dhaba"
        description="Visit Sardaar Ji Dhaba in Noida (Sector 119) and Prayagraj (Civil Lines). View exact addresses, opening hours, contact details and directions."
        image="/images/og/locations-1200x630.jpg"
      />
      <PageIntro
        eyebrow="Two Operating Outlets"
        title="Visit Sardaar Ji Dhaba in Noida & Prayagraj"
        copy="Check verified outlet addresses, opening hours, contact numbers and Google Maps directions for your next Punjabi meal."
        dark
      />

      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {locations.map((location) => (
              <article
                key={location.id}
                className="overflow-hidden rounded-xl border border-[#171717]/12 bg-white shadow-sm"
              >
                <PhotoArt
                  src={location.image}
                  alt={`${location.city} Sardaar Ji Dhaba location`}
                  label={`${location.city} Outlet`}
                  className="min-h-[280px]"
                />
                <div className="p-6 md:p-7">
                  <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#8E3028]">
                    {location.city}, Uttar Pradesh
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-[#171717]">
                    Sardaar Ji Dhaba — {location.city}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">{location.note}</p>
                  <p className="mt-5 flex items-start gap-2 text-sm text-neutral-700">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#8E3028]" />
                    <span>{location.area}</span>
                  </p>
                  <p className="mt-2.5 flex items-center gap-2 text-sm font-semibold text-[#171717]">
                    <Clock3 size={15} className="shrink-0 text-[#8E3028]" />
                    <span>{location.hours}</span>
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/locations/${location.id}`}
                      onClick={() => void trackEvent('location_click', location.city)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-3 text-sm font-bold text-[#171717]"
                      data-testid={`link-directions-${location.city.toLowerCase()}`}
                    >
                      Outlet Details <ArrowRight size={15} />
                    </Link>
                    <a
                      href={location.mapUrl}
                      onClick={() => void trackEvent('location_click', `maps-${location.city}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-5 py-3 text-sm font-bold text-[#171717]"
                      data-testid={`link-map-${location.id}`}
                    >
                      Google Maps <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function SuccessStoryPage() {
  const teamMembers = [
    { name: 'Shashank Saxena', role: 'Co-Founder & Strategy', href: 'https://www.linkedin.com/in/shashanksaxena18/' },
    { name: 'Swati Nirkhi', role: 'Leadership & Brand', href: 'https://www.linkedin.com/in/swaati-nirkhi-7babb958/' },
    { name: 'Rajan Singh', role: 'Operations & Expansion', href: 'https://www.linkedin.com/in/rajan-singh-77739017/' },
    { name: 'Naman Mishra', role: 'Operations & Outlets', href: 'https://www.linkedin.com/in/naman-mishra-55756a183/' },
  ];

  return (
    <Shell>
      <Meta
        title="Sardaar Ji Dhaba Growth Story | Noida & Prayagraj"
        description={`How Sardaar Ji Dhaba grew from its ${business.established} beginnings into established Punjabi restaurants in Noida and Prayagraj.`}
        image="/images/og/success-story-1200x630.jpg"
      />
      <PageIntro
        eyebrow="One Table Became Two Cities"
        title="A Little Roadside Belief, Carried Forward."
        copy="From our first busy evenings in Noida to a second home in Civil Lines, Prayagraj—still built one plate and one family table at a time."
        dark
      />

      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-5 md:grid-cols-4">
            {[
              [String(business.established), 'The First Flame'],
              ['01', 'Noida · Sector 119'],
              ['02', 'Prayagraj · Civil Lines'],
              ['Next', 'Franchise Expansion'],
            ].map(([number, label], i) => (
              <div
                key={label}
                className={`rounded-xl border p-6 ${
                  i === 3 ? 'border-[#D9A441] bg-[#D9A441] text-[#171717]' : 'border-[#171717]/12 bg-white text-[#171717]'
                }`}
              >
                <span className="font-display text-5xl tracking-[-.05em]">{number}</span>
                <p className="mt-6 font-mono-brand text-[10px] uppercase tracking-[.17em] text-neutral-700">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">Built on Repeat Guests</p>
              <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-.03em] text-[#171717]">
                The best kind of growth is a guest bringing their family back.
              </h2>
              <p className="mt-5 text-base leading-7 text-neutral-700">
                What started in Noida grew into a second dining room in Prayagraj, where the same Punjabi kitchen discipline guides every service: slow-cooked dals, fresh tandoori breads, and unhurried hospitality.
              </p>
            </div>
            <PhotoArt
              src="/images/people/guest-table.jpg"
              alt="Guests dining at Sardaar Ji Dhaba"
              label="Real Dining Rooms"
              className="min-h-[340px] rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">Leadership Team</p>
          <h2 className="mt-3 font-display text-4xl tracking-[-.03em] text-[#171717]">
            The People Behind the Long Tables
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {teamMembers.map(({ name, role, href }) => (
              <div key={name} className="flex items-center gap-5 rounded-xl border border-[#171717]/12 bg-[#F7F1E7]/50 p-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#171717] font-display text-lg text-[#D9A441]">
                  {name
                    .split(' ')
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl text-[#171717]">{name}</p>
                  <p className="mt-1 text-xs text-neutral-600">{role}</p>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#8E3028] hover:underline"
                  >
                    <Linkedin size={14} /> LinkedIn Profile
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-[#171717] p-8 text-[#F7F1E7] md:flex md:items-center md:justify-between">
            <div>
              <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Next Chapter</p>
              <h3 className="mt-2 font-display text-3xl text-white">Bring Sardaar Ji Dhaba to Your City</h3>
            </div>
            <Link
              href="/franchise"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#171717] md:mt-0"
              data-testid="link-success-franchise"
            >
              Explore Franchise Partnership <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function RestaurantConsultingPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      await sendInquiry(event.currentTarget, 'consulting');
      await trackEvent('consulting_lead_submission', 'consulting-page');
      setSent(true);
      event.currentTarget.reset();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error ? submissionError.message : 'Your enquiry could not be submitted.',
      );
    } finally {
      setSending(false);
    }
  };

  const services = [
    { title: 'Restaurant operations & SOPs', copy: 'Practical checklists, service workflows, kitchen coordination and day-to-day operating discipline.' },
    { title: 'Food cost & profitability', copy: 'Menu costing, portion controls, wastage reviews and a clearer view of outlet-level margins.' },
    { title: 'Marketing & customer growth', copy: 'Local visibility, offers, repeat-customer ideas, delivery-platform presence and lead capture.' },
    { title: 'Technology & automation', copy: 'POS workflows, billing, reporting and simple automations that reduce manual work.' },
    { title: 'Launch & expansion planning', copy: 'Pre-opening priorities, vendor and process planning, and practical readiness reviews.' },
    { title: 'Business performance reviews', copy: 'A structured look at sales, costs, operations and the next actions worth prioritising.' },
  ];

  return (
    <Shell>
      <Meta
        title="Restaurant Consulting | RestroGrowth by Sardaar Ji"
        description="Practical restaurant consulting for Indian restaurants: operations, SOPs, food cost control, marketing and technology with RestroGrowth."
      />
      <section className="bg-[#171717] text-[#F7F1E7]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#D9A441]">
              Restaurant Consulting · A Sardaar Ji Dhaba Initiative
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[.96] tracking-[-.04em] text-white md:text-7xl">
              Restro<span className="text-[#D9A441]">Growth.</span>
            </h1>
            <p className="mt-5 max-w-2xl font-display text-2xl leading-tight text-white/90 md:text-3xl">
              Better systems. Healthier margins. Stronger restaurants.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#F7F1E7]/75">
              Practical, operator-minded support for small and medium restaurants across India. Start remotely; bring us on-site when needed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#consulting-enquiry"
                onClick={() => void trackEvent('consulting_form_cta_click', 'consulting-hero')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#171717]"
                data-testid="link-consulting-hero-cta"
              >
                Request a Discovery Call <ArrowRight size={16} />
              </a>
              <a
                href={brand.whatsapp}
                onClick={() => void trackEvent('whatsapp_click', 'consulting-hero')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white"
                data-testid="link-consulting-whatsapp"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.04] p-7">
            <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#D9A441]">Who We Work With</p>
            <h2 className="mt-4 font-display text-3xl text-white">Independent restaurants ready to get more organised.</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-[#F7F1E7]/80">
              <li className="flex gap-3"><span className="font-mono-brand text-[#D9A441]">01</span><span>Single-outlet restaurants looking for tighter daily controls</span></li>
              <li className="flex gap-3"><span className="font-mono-brand text-[#D9A441]">02</span><span>Growing operators preparing for a second outlet</span></li>
              <li className="flex gap-3"><span className="font-mono-brand text-[#D9A441]">03</span><span>Owners who want clearer food-cost numbers and SOPs</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.title} className="rounded-xl border border-[#171717]/12 bg-white p-6">
                <span className="font-mono-brand text-xs text-[#8E3028]">0{index + 1}</span>
                <h2 className="mt-5 font-display text-2xl text-[#171717]">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{service.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="consulting-enquiry" className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="font-mono-brand text-[11px] uppercase tracking-[.22em] text-[#8E3028]">RestroGrowth Enquiry</p>
            <h2 className="mt-3 font-display text-4xl text-[#171717]">Tell us where you want to grow.</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              Share a few details about your restaurant so we can prepare for an initial conversation.
            </p>
          </div>

          <div className="rounded-xl border border-[#171717]/12 bg-[#F7F1E7]/50 p-6 md:p-9">
            {sent ? (
              <div className="py-12">
                <h3 className="font-display text-3xl text-[#171717]">Thanks. Your enquiry is in.</h3>
                <p className="mt-3 text-sm text-neutral-600">We have received your details and will reach out soon.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-6 font-bold text-[#8E3028] underline">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-bold uppercase text-neutral-700">Your name<input name="name" required minLength={2} maxLength={100} className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]" /></label>
                  <label className="block text-xs font-bold uppercase text-neutral-700">Phone number<input name="phone" required type="tel" className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]" /></label>
                  <label className="block text-xs font-bold uppercase text-neutral-700">Email address<input name="email" required type="email" className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]" /></label>
                  <label className="block text-xs font-bold uppercase text-neutral-700">Restaurant name<input name="restaurantName" required className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]" /></label>
                  <label className="block text-xs font-bold uppercase text-neutral-700">City<input name="city" required className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]" /></label>
                  <label className="block text-xs font-bold uppercase text-neutral-700">Focus area
                    <select name="service" required defaultValue="" className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]">
                      <option value="" disabled>Select area</option>
                      <option>Operations &amp; SOPs</option>
                      <option>Food cost &amp; profitability</option>
                      <option>Marketing &amp; customer growth</option>
                      <option>Technology &amp; automation</option>
                      <option>Launch &amp; expansion planning</option>
                      <option>Business performance review</option>
                    </select>
                  </label>
                </div>
                <label className="block text-xs font-bold uppercase text-neutral-700">Main challenge<textarea name="message" required minLength={4} rows={3} className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D9A441]" /></label>
                <label className="flex items-start gap-2 text-xs text-neutral-600"><input name="consent" type="checkbox" required className="mt-0.5" /><span>I consent to Sardaar Ji Dhaba / RestroGrowth contacting me per the <Link href="/privacy-policy" className="font-semibold text-[#8E3028] underline">Privacy Policy</Link>.</span></label>
                <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717] disabled:opacity-60" data-testid="button-submit-consulting">{sending ? 'Sending...' : 'Send Consulting Enquiry'} <ArrowRight size={16} /></button>
                {error && <p role="alert" className="text-xs text-[#8E3028]">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      await sendInquiry(event.currentTarget, 'contact');
      await trackEvent('contact_submission', 'contact-page');
      setSent(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'The message could not be sent.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Shell>
      <Meta
        title="Contact Sardaar Ji Dhaba | Noida & Prayagraj"
        description="Contact Sardaar Ji Dhaba for restaurant tables, catering enquiries, Noida and Prayagraj outlet queries or franchise conversations."
        image="/images/og/contact-1200x630.jpg"
      />
      <PageIntro
        eyebrow="Get in Touch"
        title="The Kettle Is Always On."
        copy="For table questions, catering enquiries, feedback or franchise conversations, reach our team directly."
        dark
      />

      <section className="bg-[#F7F1E7] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div className="space-y-4">
            <a href={`tel:${brand.phoneLink}`} onClick={() => void trackEvent('phone_click', 'contact-page')} className="flex items-center justify-between rounded-xl border border-[#171717]/12 bg-white p-6 hover:border-[#D9A441]" data-testid="link-contact-phone">
              <div><p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">Call</p><p className="mt-1 font-display text-2xl text-[#171717]">{brand.phone}</p></div>
              <Phone className="text-[#8E3028]" />
            </a>
            <a href={`mailto:${brand.email}`} className="flex items-center justify-between rounded-xl border border-[#171717]/12 bg-white p-6 hover:border-[#D9A441]" data-testid="link-contact-email">
              <div><p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#8E3028]">Email</p><p className="mt-1 break-all font-display text-xl text-[#171717]">{brand.email}</p></div>
              <ArrowUpRight className="text-[#8E3028]" />
            </a>
            <a href={brand.whatsapp} onClick={() => void trackEvent('whatsapp_click', 'contact-page')} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[#171717]/12 bg-[#171717] p-6 text-[#F7F1E7]" data-testid="link-contact-whatsapp">
              <div><p className="font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#D9A441]">WhatsApp</p><p className="mt-1 font-display text-2xl text-white">Start a Chat</p></div>
              <MessageCircle className="text-[#D9A441]" />
            </a>
          </div>

          <div className="rounded-xl border border-[#171717]/12 bg-white p-6 md:p-9">
            <h2 className="font-display text-3xl text-[#171717]">Leave a Note</h2>
            {sent ? (
              <div className="py-12">
                <h3 className="font-display text-2xl text-[#171717]">We have received your note.</h3>
                <p className="mt-3 text-sm text-neutral-600">Thanks for writing. Our team will reply shortly.</p>
              </div>
            ) : (
              <form className="mt-6 space-y-5" onSubmit={submit}>
                <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input name="name" required minLength={2} aria-label="Your name" placeholder="Your full name" className="rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm outline-none focus:border-[#D9A441]" data-testid="input-contact-name" />
                  <input name="email" required type="email" aria-label="Email address" placeholder="Email address" className="rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm outline-none focus:border-[#D9A441]" data-testid="input-contact-email" />
                </div>
                <textarea name="message" required minLength={4} maxLength={2000} rows={5} aria-label="Your message" placeholder="How can we help you?" className="w-full resize-none rounded-lg border border-neutral-300 bg-[#F7F1E7]/40 px-4 py-3 text-sm outline-none focus:border-[#D9A441]" data-testid="input-contact-message" />
                <label className="flex items-start gap-2.5 text-xs text-neutral-600">
                  <input name="consent" type="checkbox" required className="mt-0.5" />
                  <span>I consent to Sardaar Ji Dhaba using these details to respond to my message per the <Link href="/privacy-policy" className="font-semibold text-[#8E3028] underline">Privacy Policy</Link>.</span>
                </label>
                <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#171717] disabled:opacity-60" data-testid="button-submit-contact">
                  {sending ? 'Sending...' : 'Send Message'} <ArrowRight size={16} />
                </button>
                {error && <p role="alert" className="text-xs text-[#8E3028]">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function LegalPage({ terms = false }: { terms?: boolean }) {
  const title = terms ? 'Terms & Conditions | Sardaar Ji Dhaba' : 'Privacy Policy | Sardaar Ji Dhaba';
  const description = terms ? 'Review website terms for Sardaar Ji Dhaba, including menu disclosures, outlet details and franchise enquiry disclaimers.' : 'Read how Sardaar Ji Dhaba collects, protects and handles personal information submitted through website forms and enquiry channels.';

  return (
    <Shell>
      <Meta title={title} description={description} />
      <PageIntro
        eyebrow="Policies & Disclosures"
        title={terms ? 'Terms & Conditions' : 'Privacy Policy'}
        copy={
          terms
            ? 'These terms govern your use of the Sardaar Ji Dhaba website, including menu browsing, outlet details, franchise enquiries and contact forms.'
            : 'This privacy policy explains how Sardaar Ji Dhaba handles personal information submitted via our website forms and enquiry channels.'
        }
        dark
      />
      <section className="bg-[#F7F1E7] py-16">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-sm leading-7 text-neutral-700 lg:px-8">
          <p className="text-xs text-neutral-500">Last updated: 12 December 2026</p>
          {terms ? (
            <>
              <div><h2 className="font-display text-2xl text-[#171717]">Website Use &amp; Accuracy</h2><p className="mt-2">Menu items, prices, outlet timings and operational details are provided for general reference and may change without prior notice. Always confirm current pricing and allergen details directly with the outlet.</p></div>
              <div><h2 className="font-display text-2xl text-[#171717]">Franchise Information Disclaimer</h2><p className="mt-2">All franchise investment figures are indicative and subject to site conditions, local approvals and final commercial evaluation. Submitting an enquiry does not constitute a franchise offer, territory reservation or guarantee of revenue or profit. Final terms are governed strictly by the executed franchise agreement.</p></div>
              <div><h2 className="font-display text-2xl text-[#171717]">Applicable Law</h2><p className="mt-2">These terms are governed by the laws of India. For questions, email <a href={`mailto:${brand.email}`} className="font-semibold text-[#8E3028] underline">{brand.email}</a>.</p></div>
            </>
          ) : (
            <>
              <div><h2 className="font-display text-2xl text-[#171717]">Information We Collect</h2><p className="mt-2">When you submit a franchise, consulting or contact enquiry, we collect the contact, city, format and qualification details entered in the form solely to evaluate and respond to your request. Do not submit payment card numbers or identity documents through website forms.</p></div>
              <div><h2 className="font-display text-2xl text-[#171717]">Cookies &amp; Optional Analytics</h2><p className="mt-2">Essential local storage saves your cookie choice. Google Analytics 4, Google Tag Manager and first-party conversion tracking activate only after you accept optional analytics. You may change your preference anytime via Cookie preferences in the footer.</p></div>
              <div><h2 className="font-display text-2xl text-[#171717]">Your Rights &amp; Contact</h2><p className="mt-2">To access, correct or delete submitted personal data, email <a href={`mailto:${brand.email}`} className="font-semibold text-[#8E3028] underline">{brand.email}</a> or call <a href={`tel:${brand.phoneLink}`} className="font-semibold text-[#8E3028] underline">{brand.phone}</a>.</p></div>
            </>
          )}
        </div>
      </section>
    </Shell>
  );
}

export function NotFoundPage() {
  return (
    <Shell>
      <Meta title="Page Not Found | Sardaar Ji Dhaba" />
      <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-center px-5 py-20 lg:px-8">
        <p className="font-mono-brand text-[10px] uppercase tracking-[.24em] text-[#8E3028]">404 · Wrong Turn</p>
        <h1 className="mt-4 font-display text-6xl tracking-[-.05em] text-[#171717] md:text-8xl">
          404<span className="text-[#D9A441]">.</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-neutral-600">
          This road does not lead to the dhaba. Return to our homepage, explore our franchise formats, or browse the menu.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#171717]" data-testid="link-404-home">
            Take Me Home <ArrowRight size={16} />
          </Link>
          <Link href="/franchise" className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-bold text-[#F7F1E7]">
            Franchise Info
          </Link>
          <Link href="/menu" className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3.5 text-sm font-bold text-[#171717]" data-testid="link-404-menu">
            See the Menu <Utensils size={16} />
          </Link>
        </div>
      </section>
    </Shell>
  );
}
