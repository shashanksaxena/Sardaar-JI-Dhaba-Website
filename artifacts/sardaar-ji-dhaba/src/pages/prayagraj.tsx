import { business } from '@/config/business';
import { LocalLandingPage } from '@/components/LocalLandingPage';

const outlet = business.outlets.find((location) => location.id === 'prayagraj');

export default function PrayagrajPage() {
  return (
    <LocalLandingPage
      city="Prayagraj"
      canonicalPath="/locations/prayagraj"
      heading="Punjabi Restaurant in Civil Lines, Prayagraj"
      address={outlet?.streetAddress ?? '138C, Mahatma Gandhi Marg, near El Chico, Civil Lines'}
      postalCode={outlet?.postalCode ?? undefined}
      hours={outlet?.hours ?? undefined}
      mapUrl={outlet?.mapUrl ?? undefined}
      latitude={outlet?.latitude ?? null}
      longitude={outlet?.longitude ?? null}
      description="Find Sardaar Ji Dhaba in Civil Lines, Prayagraj, at 138C, Mahatma Gandhi Marg, near El Chico. Our Prayagraj restaurant serves Punjabi and North Indian classics alongside Desi Chinese dishes, featuring guest favourites such as Dal Makhani, Paneer Tikka, Tandoori Chicken, Kadhai Chicken and freshly baked Garlic Naan. Open daily from 11:00 AM to 11:00 PM, it welcomes families, students and travellers across Prayagraj. Call +91 88828 97431 to confirm dish availability, current pricing, group seating or dietary and allergy requirements before visiting."
      localHighlights={[
        'Prime Civil Lines location at 138C, Mahatma Gandhi Marg, near El Chico (PIN 211001).',
        'Open daily from 11:00 AM to 11:00 PM for lunch, evening snacks and family dinners.',
        'Verified listing on Zomato Civil Lines Prayagraj for browsing and delivery.',
      ]}
      image={outlet?.image ?? '/images/restaurant/dhaba-exterior.jpg'}
      zomatoUrl={business.orderUrl}
    />
  );
}
