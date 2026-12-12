export type FranchiseFormat = {
  id: string;
  name: string;
  tagline: string;
  investment: string;
  budget: number;
  area: string;
  seating: string;
  image: string;
  imageAlt: string;
  summary: string;
  features: string[];
  suitableFor: string[];
  inclusionsSummary: string;
  breakdown: { expense: string; amount: number }[];
};

export const franchiseFee = 300000;
export const franchiseRoyalty = '5% of monthly sales';
export const franchiseRoyaltyDetail = '5% of monthly net sales (excluding GST, refunds and cancelled orders, as defined in the franchise agreement)';

export const franchiseFormats: FranchiseFormat[] = [
  {
    id: 'express',
    name: 'Express Dhaba',
    tagline: 'Compact · Takeaway & QSR',
    investment: '₹10–12 lakh',
    budget: 1000000,
    area: '300–500 sq. ft.',
    seating: '8–15 guests',
    image: '/images/restaurant/signature-thali.jpg',
    imageAlt: 'Punjabi thali and fresh tandoori bread served at Sardaar Ji Dhaba',
    summary: 'A compact, high-efficiency format built for takeaway, online delivery and quick-service dining with a focused Punjabi menu.',
    features: [
      'Quick-service Punjabi & North Indian format',
      'Takeaway and delivery led with compact 8–15 seat dining',
      'Streamlined commercial kitchen layout',
      'Focused menu of signature curries, tandoor items and thalis',
    ],
    suitableFor: [
      'High-street retail corridors and food courts',
      'Tier-2 and Tier-3 commercial hubs',
      'Compact 300–500 sq. ft. commercial shops',
      'First-time food-business entrepreneurs',
    ],
    inclusionsSummary: 'Includes ₹3 lakh one-time franchise fee, kitchen equipment, basic interiors, branding, initial inventory and opening working capital.',
    breakdown: [
      { expense: 'Franchise fee (one-time, included)', amount: 300000 },
      { expense: 'Interiors and furniture', amount: 150000 },
      { expense: 'Kitchen equipment & tandoor', amount: 200000 },
      { expense: 'Electrical, plumbing and exhaust', amount: 80000 },
      { expense: 'Branding and exterior signage', amount: 40000 },
      { expense: 'Licences and registrations', amount: 30000 },
      { expense: 'POS, utensils and CCTV', amount: 50000 },
      { expense: 'Initial raw material inventory', amount: 50000 },
      { expense: 'Working capital buffer', amount: 100000 },
    ],
  },
  {
    id: 'classic',
    name: 'Classic Dhaba',
    tagline: 'Balanced · Dine-in + Delivery',
    investment: '₹18–22 lakh',
    budget: 1800000,
    area: '700–1,000 sq. ft.',
    seating: '25–40 guests',
    image: '/images/restaurant/dining-room.jpg',
    imageAlt: 'Warm dine-in seating inside Sardaar Ji Dhaba',
    summary: 'A full-service Punjabi restaurant format balancing family dine-in hospitality, takeaway counters and online food delivery.',
    features: [
      'Full-service Punjabi & North Indian dining room',
      'Balanced dine-in, takeaway and delivery channels',
      'Full commercial kitchen with dedicated tandoor and curry stations',
      'Expanded Punjabi, North Indian and Desi Chinese menu',
    ],
    suitableFor: [
      'Main commercial markets and residential catchments',
      'Family dining neighbourhoods',
      '700–1,000 sq. ft. high-visibility storefronts',
      'Entrepreneurs building a flagship local dining destination',
    ],
    inclusionsSummary: 'Includes ₹3 lakh one-time franchise fee, dining interiors, full kitchen setup, signage, POS, initial stock and working capital.',
    breakdown: [
      { expense: 'Franchise fee (one-time, included)', amount: 300000 },
      { expense: 'Interiors and dining furniture', amount: 350000 },
      { expense: 'Commercial kitchen equipment', amount: 400000 },
      { expense: 'Electrical, plumbing and exhaust', amount: 150000 },
      { expense: 'Branding and signage', amount: 60000 },
      { expense: 'Licences and registrations', amount: 40000 },
      { expense: 'POS, utensils and CCTV', amount: 80000 },
      { expense: 'Initial inventory', amount: 80000 },
      { expense: 'Working capital buffer', amount: 200000 },
      { expense: 'Setup contingency', amount: 140000 },
    ],
  },
  {
    id: 'premium',
    name: 'Premium Dhaba',
    tagline: 'Flagship · Family Dining',
    investment: '₹30–40 lakh',
    budget: 3000000,
    area: '1,200–1,800 sq. ft.',
    seating: '50–70 guests',
    image: '/images/restaurant/celebration-room.jpg',
    imageAlt: 'Spacious celebration and family dining room at Sardaar Ji Dhaba',
    summary: 'Our flagship family restaurant format featuring elevated Modern Punjabi Hospitality interiors, generous seating and celebration hosting.',
    features: [
      'Flagship family dining and celebration restaurant',
      'Premium Modern Punjabi Hospitality interiors & ambient lighting',
      'Full-scale live tandoor and multi-station kitchen',
      'Complete menu coverage including group dining and catering',
    ],
    suitableFor: [
      'Prime commercial high-streets and highway destinations',
      'Large family dining and celebration markets',
      '1,200–1,800 sq. ft. destination retail properties',
      'Multi-unit investors and hospitality operators',
    ],
    inclusionsSummary: 'Includes ₹3 lakh one-time franchise fee, flagship interior fit-out, heavy-duty kitchen equipment, branding, working capital and contingency.',
    breakdown: [
      { expense: 'Franchise fee (one-time, included)', amount: 300000 },
      { expense: 'Premium interiors and furniture', amount: 700000 },
      { expense: 'Heavy-duty kitchen & tandoor setup', amount: 700000 },
      { expense: 'Electrical, HVAC, plumbing & exhaust', amount: 300000 },
      { expense: 'Branding and architectural signage', amount: 100000 },
      { expense: 'Licences and registrations', amount: 50000 },
      { expense: 'POS, utensils and CCTV', amount: 120000 },
      { expense: 'Initial inventory', amount: 120000 },
      { expense: 'Working capital buffer', amount: 300000 },
      { expense: 'Setup contingency', amount: 310000 },
    ],
  },
];

export const formatRupees = (amount: number) =>
  `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount)}`;

export const franchiseSupport = [
  {
    title: 'Brand Identity & Guidelines',
    icon: 'brand',
    items: ['Brand name licensing and usage standards', 'Exterior fascia and signage specifications', 'Interior material and hospitality guidelines'],
  },
  {
    title: 'Site & Kitchen Setup',
    icon: 'setup',
    items: ['Site suitability review and layout planning', 'Commercial kitchen equipment & exhaust specs', 'Workflow zoning for dine-in & delivery'],
  },
  {
    title: 'Standardised Recipes & Training',
    icon: 'training',
    items: ['Standardised Punjabi & North Indian recipes', 'Portion control and spice-ratio training', 'Chef & service staff onboarding'],
  },
  {
    title: 'Operations & SOPs',
    icon: 'operations',
    items: ['Daily opening, kitchen and closing SOPs', 'Food safety, hygiene and quality checklists', 'Vendor sourcing and inventory guidance'],
  },
  {
    title: 'Local Launch & Marketing',
    icon: 'marketing',
    items: ['Pre-opening launch campaign playbook', 'Menu boards, packaging and digital templates', 'Delivery aggregator onboarding guidance'],
  },
  {
    title: 'Opening & Ongoing Guidance',
    icon: 'launch',
    items: ['Pre-opening readiness audit', 'Launch-week operational coordination', 'Periodic quality and brand compliance reviews'],
  },
];

export type FranchiseStep = {
  step: string;
  title: string;
  summary: string;
  brandProvides: string;
  partnerHandles: string;
};

export const franchiseProcessSteps: FranchiseStep[] = [
  {
    step: '01',
    title: 'Submit an Enquiry',
    summary: 'Complete the multi-step franchise application with your contact details, target city, preferred format and investment readiness.',
    brandProvides: 'Structured review of your application by our franchise expansion team.',
    partnerHandles: 'Accurate submission of city preference, capital readiness and background.',
  },
  {
    step: '02',
    title: 'Initial Discussion',
    summary: 'We connect for an introductory call to explain the Sardaar Ji Dhaba operating model, format options and mutual expectations.',
    brandProvides: 'Walkthrough of formats, commercial terms, SOPs and support scope.',
    partnerHandles: 'Sharing local market context, operational bandwidth and supervision plan.',
  },
  {
    step: '03',
    title: 'Investment and City Evaluation',
    summary: 'Together we evaluate whether your target city, trade area and available capital align with Express, Classic or Premium Dhaba.',
    brandProvides: 'Indicative capex benchmarks, format fit advice and territory check.',
    partnerHandles: 'Confirming capital availability (excluding property deposits and rent).',
  },
  {
    step: '04',
    title: 'Location Assessment',
    summary: 'If you have shortlisted a commercial property, we assess frontage, footfall, kitchen exhaust feasibility, parking and seating layout.',
    brandProvides: 'Site evaluation checklist and preliminary floor-plan feasibility review.',
    partnerHandles: 'Identifying and negotiating commercial lease or property readiness.',
  },
  {
    step: '05',
    title: 'Commercial Discussion and Agreement',
    summary: 'Once the site and format are approved, both parties review the formal franchise agreement, commercial terms and launch schedule.',
    brandProvides: 'Draft franchise agreement, fee schedule and setup milestone plan.',
    partnerHandles: 'Legal review, agreement execution and franchise fee remittance.',
  },
  {
    step: '06',
    title: 'Restaurant Setup and Training',
    summary: 'Interior fit-out, kitchen equipment installation, local licensing, staff hiring and standardised recipe & SOP training take place.',
    brandProvides: 'Layout guidelines, kitchen specs, recipe manuals and initial staff training.',
    partnerHandles: 'Executing civil/interior works, FSSAI & local licences, and hiring staff.',
  },
  {
    step: '07',
    title: 'Restaurant Launch',
    summary: 'Final pre-opening audit, dry-run kitchen trials, delivery platform setup and grand opening with launch guidance.',
    brandProvides: 'Pre-opening readiness checklist, launch collateral and opening guidance.',
    partnerHandles: 'Day-to-day outlet management, hospitality standards and local marketing.',
  },
];

export const franchiseProcess = franchiseProcessSteps.map((item) => item.title);

export const franchisePartnerResponsibilities = [
  'Arrange and fund the outlet investment (capex + working capital)',
  'Secure suitable commercial property (lease, rent and security deposit)',
  'Obtain FSSAI registration, GST, fire, health and local municipal licences',
  'Recruit, employ and manage kitchen and service staff',
  'Oversee daily restaurant operations, customer service and hygiene',
  'Pay rent, utilities, staff salaries, vendor bills and monthly 5% royalty',
  'Uphold Sardaar Ji Dhaba recipes, portion standards and brand guidelines',
];

export const brandResponsibilities = [
  'Grant licensed use of the Sardaar Ji Dhaba brand name and visual identity',
  'Provide standardised recipes, menu architecture and kitchen SOPs',
  'Guide site evaluation, kitchen zoning and restaurant layout planning',
  'Deliver initial kitchen and service team training per the agreement',
  'Supply interior, signage and packaging design specifications',
  'Provide launch-week guidance and delivery aggregator onboarding support',
  'Conduct periodic food quality, hygiene and brand compliance reviews',
];

export const franchiseDisclaimer =
  'All investment figures are indicative and subject to site conditions, local approvals and final commercial evaluation. Restaurant performance is not guaranteed. Final terms are governed by the franchise agreement.';
