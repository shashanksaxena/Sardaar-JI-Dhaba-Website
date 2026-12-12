import { franchiseFee, franchiseFormats, franchiseRoyalty, formatRupees } from './franchise';

export type BlogAuthor = {
  name: string;
  role: string;
  url?: string;
};

export type GuidePost = {
  id: string;
  publishedAt: string;
  modifiedAt: string;
  category:
    | 'Restaurant Franchise'
    | 'Food Franchise Opportunities'
    | 'Restaurant Business'
    | 'Restaurant Management'
    | 'Punjabi Food'
    | 'Prayagraj Food Guides'
    | 'Noida Food Guides'
    | 'Restaurant Recipes';
  title: string;
  excerpt: string;
  read: string;
  image: string;
  alt: string;
  keywords: string;
  seoTitle: string;
  seoDescription: string;
  author: BlogAuthor;
  body: string[];
};

const founderAuthor: BlogAuthor = {
  name: 'Shashank Saxena',
  role: 'Co-Founder, Sardaar Ji Dhaba',
  url: 'https://www.linkedin.com/in/shashanksaxena18/',
};

const opsAuthor: BlogAuthor = {
  name: 'Rajan Singh',
  role: 'Operations & Expansion Lead, Sardaar Ji Dhaba',
  url: 'https://www.linkedin.com/in/rajan-singh-77739017/',
};

export const extraBlogGuides: GuidePost[] = [
  {
    id: 'how-to-start-restaurant-franchise-india',
    publishedAt: '2026-12-01',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Franchise',
    title: 'How to Start a Restaurant Franchise in India: Complete Guide',
    excerpt: 'A practical roadmap from format selection and investment budgeting to site assessment, FSSAI licensing and opening day.',
    read: '7 min read',
    image: '/images/restaurant/sardaar-ji-storefront-day.jpg',
    alt: 'Sardaar Ji Dhaba storefront exterior with brand signage',
    keywords: 'how to start a restaurant franchise in India, Punjabi restaurant franchise, food franchise process India',
    seoTitle: 'How to Start a Restaurant Franchise in India',
    seoDescription: 'Learn how to start a restaurant franchise in India step by step: budgeting, format selection, site evaluation, FSSAI licensing and launch.',
    author: founderAuthor,
    body: [
      'Starting a restaurant franchise in India combines the speed of an established food identity with the local execution of an independent business owner. Rather than inventing recipes, brand positioning and kitchen workflows from scratch, a franchise partner invests in an operating system that has already been tested in live markets.',
      '## How much capital do you need to start a restaurant franchise?',
      `Total capital depends on the format and city. At Sardaar Ji Dhaba, indicative investment ranges from ${franchiseFormats[0].investment} for Express Dhaba (300–500 sq. ft.) and ${franchiseFormats[1].investment} for Classic Dhaba (700–1,000 sq. ft.) to ${franchiseFormats[2].investment} for Premium Dhaba (1,200–1,800 sq. ft.). Each estimate includes the one-time ${formatRupees(franchiseFee)} franchise fee and excludes property rent, security deposits and applicable taxes.`,
      '## What are the steps from enquiry to launch?',
      '- Submit an enquiry sharing your target city, available budget and operational readiness.',
      '- Complete an initial discovery call to align on formats, FOFO commercial terms and 5% monthly net-sales royalty.',
      '- Evaluate city demand and shortlisted commercial sites for frontage, exhaust routing and parking.',
      '- Sign the franchise agreement after legal review, then complete interior fit-out, kitchen installation and local licences.',
      '- Complete standardised recipe and SOP training before launching dine-in, takeaway and delivery channels.',
      '## What licences are typically required in India?',
      'Depending on your state and municipal jurisdiction, a restaurant outlet generally requires FSSAI registration or state licence, GST registration, municipal trade or eating-house licence, fire-safety NOC where applicable, commercial LPG compliance and Shops and Establishments registration.',
      '## Is restaurant profitability guaranteed in a franchise?',
      'No. A franchise provides brand rights, recipes, training and operational SOPs, but sales and profitability depend on location quality, rent-to-revenue discipline, staff execution and local competition. Always stress-test your working capital before signing a lease.',
    ],
  },
  {
    id: 'express-vs-full-service-restaurant-franchise',
    publishedAt: '2026-11-28',
    modifiedAt: '2026-12-10',
    category: 'Food Franchise Opportunities',
    title: 'How to Choose Between Express and Full-Service Restaurants',
    excerpt: 'Compare Express QSR takeaways with full-service family dine-in restaurants across space, capex, staffing and customer behaviour.',
    read: '6 min read',
    image: '/images/restaurant/dining-room.jpg',
    alt: 'Full-service dining room at Sardaar Ji Dhaba',
    keywords: 'express vs full service restaurant, QSR vs dine in franchise India, restaurant formats comparison',
    seoTitle: 'Express vs Full-Service Restaurant Formats Compared',
    seoDescription: 'Compare Express QSR and full-service dine-in restaurant franchises in India across space, investment, staffing and location fit.',
    author: opsAuthor,
    body: [
      'Choosing the right restaurant format is often more decisive than choosing the city itself. A compact takeaway counter in a residential family neighbourhood can leave dine-in revenue on the table, while an oversized dining room in a high-rent office corridor can strain fixed overheads.',
      '## What defines an Express restaurant format?',
      'An Express format—such as Sardaar Ji Dhaba’s Express Dhaba (300–500 sq. ft., 8–15 seats, ₹10–12 lakh indicative investment)—focuses on fast order turnaround, takeaway packaging and aggregator delivery. Kitchen footprint is tight, seating is minimal, and fixed rent and staffing commitments stay comparatively lean.',
      '## When does a Classic or Premium full-service format make sense?',
      'Full-service formats—such as Classic Dhaba (700–1,000 sq. ft., 25–40 seats, ₹18–22 lakh) and Premium Dhaba (1,200–1,800 sq. ft., 50–70 seats, ₹30–40 lakh)—are designed for family meals, group celebrations and higher dine-in hospitality. They require stronger front-of-house service, comfortable seating and thoughtful interior ambience.',
      '## Which format should you choose?',
      '- Choose Express if your site is under 500 sq. ft., high-rent per sq. ft., or surrounded by delivery-heavy apartments, hostels and office commuters.',
      '- Choose Classic if you have a 700–1,000 sq. ft. market frontage where families dine out regularly and also order online.',
      '- Choose Premium if you control a 1,200+ sq. ft. destination site with parking and demand for group celebrations.',
      'Every format carries the same ₹3 lakh franchise fee and 5% monthly sales royalty, so matching real estate reality to format scale protects your capital.',
    ],
  },
  {
    id: 'things-to-check-before-investing-restaurant-franchise',
    publishedAt: '2026-11-25',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Franchise',
    title: 'Things to Check Before Investing in a Restaurant Franchise',
    excerpt: 'An essential due-diligence checklist covering real operating outlets, fee transparency, exclusions, SOPs and lease terms.',
    read: '6 min read',
    image: '/images/restaurant/sardaar-ji-storefront-evening.jpg',
    alt: 'Sardaar Ji Dhaba evening restaurant facade with customers inside',
    keywords: 'restaurant franchise checklist India, things to check before buying food franchise, franchise due diligence',
    seoTitle: 'Checklist Before Investing in a Restaurant Franchise',
    seoDescription: 'Review key due-diligence checks before buying a restaurant franchise in India: real outlets, fee inclusions, lease terms and realistic projections.',
    author: founderAuthor,
    body: [
      'Before committing capital to any food or restaurant franchise in India, treat the evaluation like any serious business acquisition. Attractive pitch decks never replace real kitchens, transparent terms and conservative financial modelling.',
      '## Does the brand operate real restaurants today?',
      'Always verify whether the franchisor runs active, customer-facing outlets—not just a studio kitchen or franchise sales office. Sardaar Ji Dhaba has operated since 2018 with live outlets in Noida and Prayagraj, allowing prospective partners to inspect real food, service and guest experiences.',
      '## Are investment figures honest about exclusions?',
      'Watch out for brochures that omit working capital, commercial kitchen exhaust, or property security deposits. Confirm whether the one-time franchise fee is included inside the headline investment estimate or billed separately, and model rent, deposits and GST separately.',
      '## What should you inspect in the franchise agreement?',
      '- Clear FOFO (Franchise Owned, Franchise Operated) rights and obligations.',
      '- Exact royalty base (for example, net sales excluding GST, refunds and cancellations).',
      '- Agreement duration, renewal terms and territory guidelines.',
      '- Scope of initial training, recipe manuals and launch support.',
      'Never sign a commercial lease before the franchisor reviews the site and approves kitchen exhaust and utility feasibility.',
    ],
  },
  {
    id: 'restaurant-space-requirements-india',
    publishedAt: '2026-11-22',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Business',
    title: 'How Much Space Is Required to Open a Restaurant in India?',
    excerpt: 'Understand square-footage ratios between commercial kitchens, tandoor stations, storage and guest seating across three formats.',
    read: '5 min read',
    image: '/images/restaurant/celebration-room.jpg',
    alt: 'Dining room seating layout at Sardaar Ji Dhaba',
    keywords: 'space required to open a restaurant, restaurant sq ft requirements India, dhaba kitchen and seating area',
    seoTitle: 'Space Required to Open a Restaurant in India',
    seoDescription: 'Learn how much commercial space is needed for Express, Classic and Premium Punjabi restaurants, including kitchen-to-seating ratios.',
    author: opsAuthor,
    body: [
      'Commercial real estate is typically a restaurant’s largest ongoing fixed commitment. Understanding how square footage divides between back-of-house kitchen workflows and front-of-house dining prevents costly layout compromises.',
      '## How much area do Sardaar Ji Dhaba formats require?',
      '- Express Dhaba: 300–500 sq. ft. accommodating 8–15 guests with a compact takeaway-led kitchen.',
      '- Classic Dhaba: 700–1,000 sq. ft. accommodating 25–40 guests with a full commercial kitchen and dine-in hall.',
      '- Premium Dhaba: 1,200–1,800 sq. ft. accommodating 50–70 guests with live tandoor visibility and family dining zones.',
      '## Why kitchen ergonomics matter more than raw floor area',
      'A North Indian and Punjabi kitchen needs safe clearance for a clay tandoor or gas tandoor, high-pressure burners, refrigeration, prep tables, dishwashing and fresh-air/exhaust ducting. Even a generous 1,200 sq. ft. shop can fail site assessment if its ceiling height, electrical load or exhaust routing cannot support commercial cooking.',
      '## What site dimensions work best?',
      'Aim for a rectangular shop layout with strong street frontage (at least 12–20 feet depending on format), ground-floor accessibility, water supply and drainage, and clear landlord permission for restaurant operations and signage.',
    ],
  },
  {
    id: 'restaurant-operating-costs-explained',
    publishedAt: '2026-11-15',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Management',
    title: 'Restaurant Operating Costs Explained for New Owners',
    excerpt: 'Break down the ongoing monthly expenses of running a Punjabi restaurant: raw materials, staff, rent, utilities, aggregators and royalty.',
    read: '6 min read',
    image: '/images/restaurant/dining-table-service.jpg',
    alt: 'Freshly served North Indian curry and naan on a restaurant table',
    keywords: 'restaurant operating costs India, monthly restaurant expenses, food cost percentage India',
    seoTitle: 'Restaurant Operating Costs Explained for Owners',
    seoDescription: 'Understand monthly restaurant operating costs in India: food cost, staffing, rent, utilities, delivery commissions and royalty.',
    author: opsAuthor,
    body: [
      'Many first-time restaurant entrepreneurs focus intently on opening capital expenditure while underestimating monthly operating expenses. Healthy unit economics depend on monitoring every cost line from week one.',
      '## What are the primary monthly expenses in a restaurant?',
      '- Raw materials and packaging (COGS): Fresh dairy, paneer, chicken, spices, cooking oils, dry goods and takeaway containers.',
      '- Staff payroll: Head chef, tandoor specialist, curry cooks, service staff, cleaner and outlet manager.',
      '- Commercial rent and common-area maintenance: Ideally kept balanced relative to realistic local sales volume.',
      '- Utilities: Commercial LPG or PNG, three-phase electricity, refrigeration load and water.',
      '- Aggregator commissions & local marketing: Delivery-platform service fees, packaging charges and local promotions.',
      '- Ongoing franchise royalty: 5% of monthly net sales under the Sardaar Ji Dhaba FOFO model.',
      '## How do disciplined recipes protect margins?',
      'Unmeasured butter, cream, oil and meat portions silently erode kitchen margins. Standardised recipe cards, portion scoops and daily inventory reconciliations ensure guests get the exact same taste every visit while keeping wastage low.',
    ],
  },
  {
    id: 'how-to-choose-restaurant-location-india',
    publishedAt: '2026-11-10',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Business',
    title: 'How to Choose a Restaurant Location That Fits Your Format',
    excerpt: 'Evaluate neighbourhood demographics, evening footfall, delivery radius density, parking and visibility before signing a lease.',
    read: '6 min read',
    image: '/images/restaurant/dhaba-exterior.jpg',
    alt: 'Sardaar Ji Dhaba storefront lit up at night',
    keywords: 'how to choose restaurant location India, restaurant site selection checklist, food business location guide',
    seoTitle: 'How to Choose a Restaurant Location in India',
    seoDescription: 'Use this practical site-selection framework to evaluate footfall, visibility, delivery demand, parking and lease terms before opening.',
    author: founderAuthor,
    body: [
      'A great Punjabi kitchen still needs guests to discover it effortlessly. Location selection is about matching where people live, work or commute with the dining or delivery format you plan to operate.',
      '## What makes a strong restaurant location?',
      '- Clear evening visibility: North Indian and Punjabi dining peaks at dinner and weekends, so storefront lighting and signage sightlines matter.',
      '- Multi-daypart demand: Proximity to both residential societies (dinner/weekends) and offices or coaching/college hubs (lunch/evening snacks).',
      '- Delivery catchment density: For Express and Classic formats, check active residential pin-codes within a 3–5 km delivery radius.',
      '- Convenient two-wheeler and family car access: Easy pickup parking improves both dine-in visits and delivery-partner dispatch speed.',
      '## Always visit the site across three time slots',
      'Inspect any shortlisted property on a weekday afternoon, a weekday evening around 8:30 PM, and a Sunday evening. Watch actual traffic, parking bottlenecks and nearby dining activity before negotiating lease terms.',
    ],
  },
  {
    id: 'punjabi-restaurant-business-opportunities-india',
    publishedAt: '2026-11-05',
    modifiedAt: '2026-12-10',
    category: 'Food Franchise Opportunities',
    title: 'Punjabi Restaurant Business Opportunities Across Indian Cities',
    excerpt: 'Why authentic Punjabi and North Indian dining remains one of India’s most resilient, repeat-visit restaurant categories.',
    read: '5 min read',
    image: '/images/restaurant/signature-thali.jpg',
    alt: 'Authentic Punjabi meal platter with tandoori naan and gravies',
    keywords: 'Punjabi restaurant business opportunities, North Indian food franchise India, dhaba franchise business',
    seoTitle: 'Punjabi Restaurant Business Opportunities in India',
    seoDescription: 'Explore why Punjabi and North Indian cuisine offers resilient repeat demand for restaurant franchises across Indian cities.',
    author: founderAuthor,
    body: [
      'Food trends come and go, yet Punjabi and North Indian cuisine remains the backbone of everyday family dining, weekend outings and comfort delivery orders across India.',
      '## Why does Punjabi cuisine perform across Tier-1, Tier-2 and Tier-3 cities?',
      'Dishes like Dal Makhani, Paneer Tikka, Butter Chicken, Kadhai Chicken and fresh Tandoori Naan appeal across generations—from students and office teams to multi-generational families. Guests do not need to be educated on the menu, and repeat frequency is naturally high for both dine-in celebrations and weekday dinner orders.',
      '## Why structured formats matter in modern dhaba hospitality',
      'Traditional roadside dhabas earned trust through generous portions and honest fire, but many struggled with hygiene consistency or scalable systems. Modern Punjabi Hospitality pairs that warmth and authentic taste with clean dining rooms, documented SOPs, transparent menu boards and POS controls.',
      'Sardaar Ji Dhaba’s expansion across Noida, Prayagraj and new partner cities focuses on bringing that dependable hospitality to entrepreneurs ready to build locally.',
    ],
  },
  {
    id: 'how-restaurant-sops-improve-operations',
    publishedAt: '2026-10-30',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Management',
    title: 'How Restaurant SOPs Improve Consistency and Guest Trust',
    excerpt: 'Why documented kitchen prep, hygiene checklists and service routines allow owners to scale without compromising food quality.',
    read: '5 min read',
    image: '/images/restaurant/kulhad-coffee-menu.jpg',
    alt: 'Beverages and printed menu on wooden table at Sardaar Ji Dhaba',
    keywords: 'restaurant SOPs, standard operating procedures restaurant, restaurant quality control',
    seoTitle: 'How Restaurant SOPs Improve Operations & Quality',
    seoDescription: 'See how restaurant standard operating procedures (SOPs) protect food consistency, kitchen hygiene, staff training and guest satisfaction.',
    author: opsAuthor,
    body: [
      'If a signature curry tastes extraordinary on Tuesday but different on Saturday because a different cook was on shift, guest trust erodes quickly. Standard Operating Procedures (SOPs) turn individual kitchen talent into repeatable brand quality.',
      '## What do practical restaurant SOPs cover?',
      '- Standardised base gravies and spice ratios weighed in grams rather than estimated by hand.',
      '- Opening and closing checklists covering cold-chain temperatures, prep freshness and station sanitisation.',
      '- Order ticket sequencing so tandoor breads and hot curries arrive at the guest table together.',
      '- Delivery packaging checks to prevent leaks and preserve crispness.',
      '## How SOPs empower franchise partners',
      'When recipes, portion standards and service routines are documented and trained before launch, franchise owners can oversee operations with clear metrics rather than relying on one indispensable chef.',
    ],
  },
  {
    id: 'restaurant-franchise-vs-independent-restaurant',
    publishedAt: '2026-10-20',
    modifiedAt: '2026-12-10',
    category: 'Restaurant Franchise',
    title: 'Restaurant Franchise vs Independent Restaurant: Which Fits You?',
    excerpt: 'An honest comparison of brand recognition, recipe R&D, startup speed, commercial fees and creative freedom.',
    read: '6 min read',
    image: '/images/people/family-table.jpg',
    alt: 'Family celebrating a meal together at Sardaar Ji Dhaba',
    keywords: 'restaurant franchise vs independent restaurant, should I open a franchise or own restaurant',
    seoTitle: 'Restaurant Franchise vs Independent Restaurant',
    seoDescription: 'Compare opening a restaurant franchise versus an independent restaurant in India across brand trust, recipes, setup speed and fees.',
    author: founderAuthor,
    body: [
      'Aspiring restaurateurs often weigh two paths: building an independent restaurant brand from zero, or partnering with an established franchise like Sardaar Ji Dhaba.',
      '## Where a restaurant franchise offers clear advantages',
      '- Proven menu & recipes: You start with dishes already tested on real paying customers since 2018.',
      '- Faster setup decisions: Kitchen layout specs, equipment lists and signage guidelines save months of trial and error.',
      '- Training & SOPs: Staff onboarding follows documented standards from day one.',
      '- Recognisable identity: Guests immediately understand the Punjabi hospitality promise.',
      '## When an independent restaurant makes more sense',
      'If your goal is to experiment daily with an ever-changing chef’s menu without any brand guidelines, franchise fee or 5% royalty, an independent concept gives full creative freedom—though you also carry 100% of recipe R&D, branding and operational learning curves alone.',
    ],
  },
  {
    id: 'punjabi-food-guide-sector-119-noida',
    publishedAt: '2026-10-15',
    modifiedAt: '2026-12-10',
    category: 'Noida Food Guides',
    title: 'A Punjabi Food Guide to Sector 119, Noida | Sardaar Ji Dhaba',
    excerpt: 'Looking for authentic Punjabi curries, smoky tandoori platters and fresh naan in Noida? Visit our Sector 119 outlet at The Aranya.',
    read: '4 min read',
    image: '/images/restaurant/dining-room.jpg',
    alt: 'Sardaar Ji Dhaba dining room in Noida',
    keywords: 'Punjabi restaurant in Noida, North Indian food Sector 119 Noida, Sardaar Ji Dhaba Noida, best dhaba in Noida',
    seoTitle: 'Punjabi Food Guide to Sector 119, Noida',
    seoDescription: 'Explore authentic Punjabi and North Indian dining in Sector 119, Noida at Sardaar Ji Dhaba, The Aranya—signature dishes and directions.',
    author: founderAuthor,
    body: [
      'Sector 119 and the surrounding residential corridors along Sector 118, Sector 120 and Sector 74–79 in Noida have grown into lively family neighbourhoods where residents look for comforting, honest Punjabi meals close to home.',
      '## What to order at Sardaar Ji Dhaba in Noida',
      'Located at The Aranya, Sector 119, Noida, Sardaar Ji Dhaba serves slow-cooked Dal Makhani, Paneer Tikka, Butter Chicken, Tandoori Chicken, Kadhai Chicken and crisp Garlic Naan alongside Desi Chinese favourites.',
      '## Planning your visit to Sector 119, Noida',
      'Before travelling for a family dinner or group order, check our Noida location page for verified Google Maps directions or call +91 88828 97431 to confirm current hours and dish availability.',
    ],
  },
];
