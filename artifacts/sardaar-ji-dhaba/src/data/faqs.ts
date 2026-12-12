import { business, locations } from '../config/business';

const noidaOutlets = business.outlets.filter((outlet) => outlet.city === 'Noida');
const prayagrajOutlet = business.outlets.find((outlet) => outlet.city === 'Prayagraj')!;

export type FaqItem = {
  question: string;
  answer: string;
};

const homeFaqs: FaqItem[] = [
  {
    question: 'What is Sardaar Ji Dhaba?',
    answer: 'Sardaar Ji Dhaba is an established Punjabi and North Indian restaurant brand founded in 2018, operating dine-in, takeaway and delivery outlets in Noida and Prayagraj, and expanding across India through structured franchise formats.',
  },
  {
    question: 'When was Sardaar Ji Dhaba established?',
    answer: 'Sardaar Ji Dhaba was established in 2018 and has been serving authentic Punjabi and North Indian cuisine with real operating experience since then.',
  },
  {
    question: 'Where does Sardaar Ji Dhaba currently operate?',
    answer: 'Sardaar Ji Dhaba currently operates outlets in Noida (The Aranya, Sector 119) and Prayagraj (138C, Mahatma Gandhi Marg, Civil Lines) in Uttar Pradesh.',
  },
  {
    question: 'How much does a Sardaar Ji Dhaba franchise cost?',
    answer: 'Indicative total investment ranges from ₹10–12 lakh for Express Dhaba, ₹18–22 lakh for Classic Dhaba, and ₹30–40 lakh for Premium Dhaba. These estimates include the ₹3 lakh one-time franchise fee and exclude property purchase, rent, security deposits and applicable taxes.',
  },
  {
    question: 'What is the Sardaar Ji Dhaba franchise fee and monthly royalty?',
    answer: 'The one-time franchise fee is ₹3 lakh across all three formats, and the ongoing monthly royalty is 5% of monthly net sales as defined in the franchise agreement.',
  },
  {
    question: 'Does Sardaar Ji Dhaba provide training and SOPs?',
    answer: 'Yes. Sardaar Ji Dhaba provides standardised recipes, kitchen and service SOPs, initial staff onboarding and pre-opening operational guidance as specified in the franchise agreement.',
  },
  {
    question: 'How can I apply for a Sardaar Ji Dhaba franchise?',
    answer: 'You can apply online by completing the multi-step franchise application form on our website with your contact details, target city, preferred format and budget readiness.',
  },
];

const franchiseFaqs: FaqItem[] = [
  {
    question: 'How much does a Sardaar Ji Dhaba franchise cost?',
    answer: 'Indicative investment starts at ₹10–12 lakh for Express Dhaba (300–500 sq. ft.), ₹18–22 lakh for Classic Dhaba (700–1,000 sq. ft.), and ₹30–40 lakh for Premium Dhaba (1,200–1,800 sq. ft.), excluding property rent, security deposit and taxes.',
  },
  {
    question: 'What is the Sardaar Ji Dhaba franchise fee?',
    answer: 'The one-time franchise fee is ₹3 lakh across all three formats. In our indicative investment breakdowns, this ₹3 lakh fee is already included—it is not charged separately on top.',
  },
  {
    question: 'What is the monthly royalty?',
    answer: 'The monthly royalty is 5% of monthly sales (net sales excluding GST, refunds and cancelled orders, as defined in the franchise agreement).',
  },
  {
    question: 'What franchise formats are available?',
    answer: 'Three formats are available: Express Dhaba (8–15 guests, takeaway-led), Classic Dhaba (25–40 guests, dine-in and delivery), and Premium Dhaba (50–70 guests, flagship family dining).',
  },
  {
    question: 'What is the minimum space required to open a franchise?',
    answer: 'The minimum space requirement is 300–500 sq. ft. for Express Dhaba. Classic Dhaba requires 700–1,000 sq. ft., and Premium Dhaba requires 1,200–1,800 sq. ft.',
  },
  {
    question: 'What does the franchise investment include?',
    answer: 'Indicative budgets cover the ₹3 lakh franchise fee, interior fit-out and furniture, commercial kitchen equipment, electrical/plumbing/exhaust, signage, initial licences, POS/CCTV, initial inventory and working capital buffer. Property purchase, lease, advance rent and security deposits are excluded.',
  },
  {
    question: 'Is restaurant experience compulsory?',
    answer: 'No, prior restaurant experience is not compulsory. However, franchise partners must actively supervise the outlet or appoint qualified day-to-day restaurant management.',
  },
  {
    question: 'Does Sardaar Ji Dhaba provide training?',
    answer: 'Yes. Sardaar Ji Dhaba provides initial training covering standardised Punjabi recipes, portion control, kitchen workflow, hygiene standards and guest service SOPs.',
  },
  {
    question: 'Is profitability or ROI guaranteed?',
    answer: 'No. Restaurant revenue, profit and return on investment depend on location, rent, local demand, operational discipline and market conditions, and are not guaranteed.',
  },
];

const formatFaqs: FaqItem[] = [
  {
    question: 'Which Sardaar Ji Dhaba franchise format has the lowest investment?',
    answer: 'Express Dhaba has the lowest indicative investment at ₹10–12 lakh for a 300–500 sq. ft. space with 8–15 seats, designed around takeaway, delivery and quick-service dining.',
  },
  {
    question: 'Is the ₹3 lakh franchise fee included in the format investment estimates?',
    answer: 'Yes. The ₹3 lakh one-time franchise fee is already included inside each format’s indicative investment breakdown and should not be counted twice.',
  },
  {
    question: 'What property costs are excluded from the investment table?',
    answer: 'Commercial property purchase, monthly lease rent, security deposits, advance rent and applicable GST or local statutory taxes are excluded and vary by city and site.',
  },
];

const processFaqs: FaqItem[] = [
  {
    question: 'How can I apply for a Sardaar Ji Dhaba franchise?',
    answer: 'Start by submitting the online franchise application form. Our team reviews your target city, investment readiness and property status before scheduling an initial discussion.',
  },
  {
    question: 'What are the 7 steps to launch a Sardaar Ji Dhaba franchise?',
    answer: 'The journey covers: (1) Submit an enquiry, (2) Initial discussion, (3) Investment and city evaluation, (4) Location assessment, (5) Commercial discussion and agreement, (6) Restaurant setup and training, and (7) Restaurant launch.',
  },
  {
    question: 'Who handles the lease, local licences and staff hiring?',
    answer: 'The franchise partner arranges the commercial property, secures FSSAI and local municipal licences, and hires staff, while Sardaar Ji Dhaba guides site evaluation, kitchen specs, recipes and training.',
  },
];

const whyFaqs: FaqItem[] = [
  {
    question: 'Why choose Sardaar Ji Dhaba over starting an independent restaurant?',
    answer: 'Partnering with Sardaar Ji Dhaba gives entrepreneurs an established Punjabi food brand operating since 2018 in Noida and Prayagraj, three structured restaurant formats, standardised recipes, SOPs, training and launch guidance.',
  },
  {
    question: 'Does Sardaar Ji Dhaba operate real restaurants today?',
    answer: 'Yes. Sardaar Ji Dhaba is an active operating restaurant brand with established outlets in Noida (Sector 119) and Prayagraj (Civil Lines) since 2018.',
  },
];

const cityFaqs = (location: (typeof locations)[number]): FaqItem[] => [
  {
    question: `What cuisine does ${business.name} serve in ${location.city}?`,
    answer: 'The menu features authentic Punjabi and North Indian cuisine—such as Dal Makhani, Paneer Tikka, Tandoori Chicken and breads—alongside Desi Chinese favourites.',
  },
  {
    question: `What are the opening hours of ${business.name} in ${location.city}?`,
    answer:
      location.hours === 'Call to confirm hours'
        ? `Please call the ${location.city} outlet at ${business.phone.display} to confirm today's opening hours before visiting.`
        : `The ${location.city} outlet is open daily from ${location.hours}.`,
  },
  {
    question: `Where is ${business.name} in ${location.city} located?`,
    answer:
      location.city === 'Noida'
        ? `The Noida outlet is located at ${noidaOutlets.map((outlet) => outlet.streetAddress).join(' and ')}, Noida, Uttar Pradesh.`
        : `The Prayagraj outlet is located at ${prayagrajOutlet.streetAddress}, Prayagraj, ${prayagrajOutlet.addressRegion} ${prayagrajOutlet.postalCode}.`,
  },
  {
    question: `What signature dishes are served at ${business.name} in ${location.city}?`,
    answer: 'Guest favourites listed on the menu include Dal Makhani, Butter Chicken, Tandoori Chicken, Kadhai Chicken, Paneer Tikka and freshly baked Garlic Naan.',
  },
  {
    question: `Does ${business.name} in ${location.city} serve both vegetarian and non-vegetarian food?`,
    answer: 'Yes. The menu offers dedicated vegetarian options like Paneer Tikka, Dal Makhani and Hara Bhara Kebab alongside tandoori and curry non-vegetarian dishes. Ask our team about ingredients or dietary needs when ordering.',
  },
];

const consultingFaqs: FaqItem[] = [
  {
    question: 'Who does RestroGrowth work with?',
    answer: 'RestroGrowth is designed for small and medium restaurants, including independent single-outlet operators and growing businesses planning their next stage.',
  },
  {
    question: 'What restaurant consulting services are available?',
    answer: 'Support can cover restaurant operations and SOPs, food cost and profitability, marketing and customer growth, technology and automation, launch planning, and business performance reviews.',
  },
  {
    question: 'Is RestroGrowth consulting remote or on-site?',
    answer: 'The service is remote-first. On-site support can be discussed when the restaurant and the work require it.',
  },
  {
    question: 'How do I get started with RestroGrowth?',
    answer: 'Submit the consulting enquiry form with your restaurant details and the area where you need help. The team can then review your requirements and arrange an initial conversation.',
  },
];

export function getFaqItems(route: string): FaqItem[] {
  const clean = route === '/' ? '/' : route.replace(/\/+$/, '');
  if (clean === '/') return homeFaqs;
  if (clean === '/franchise') return franchiseFaqs;
  if (clean === '/franchise/formats') return formatFaqs;
  if (clean === '/franchise/process') return processFaqs;
  if (clean === '/why-sardaar-ji') return whyFaqs;
  if (clean === '/restaurant-consulting') return consultingFaqs;
  const location = locations.find((item) => clean === `/locations/${item.id}` || clean === `/${item.id}`);
  return location ? cityFaqs(location) : [];
}
