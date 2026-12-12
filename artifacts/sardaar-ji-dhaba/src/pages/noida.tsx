import { business } from '@/config/business';
import { LocalLandingPage } from '@/components/LocalLandingPage';

const outlet = business.outlets.find((location) => location.id === 'noida');

export default function NoidaPage() {
  return (
    <LocalLandingPage
      city="Noida"
      canonicalPath="/locations/noida"
      heading="Punjabi Restaurant in Sector 119, Noida"
      address={outlet?.streetAddress ?? 'The Aranya, Sector 119'}
      postalCode={outlet?.postalCode ?? undefined}
      hours={outlet?.hours ?? undefined}
      mapUrl={outlet?.mapUrl ?? undefined}
      latitude={outlet?.latitude ?? null}
      longitude={outlet?.longitude ?? null}
      description="Visit Sardaar Ji Dhaba in Noida for authentic Punjabi and North Indian food, including tandoori starters, Dal Makhani, Butter Chicken, Paneer Tikka, freshly baked breads and dhaba-style comfort dishes. Located at The Aranya, Sector 119, Noida, Uttar Pradesh, this outlet serves local residents and families across surrounding Noida sectors. Use this page to check the verified outlet address, contact number and Google Maps directions before travelling. Menu availability and prices can vary, so call +91 88828 97431 to confirm current hours or discuss dietary preferences and food allergies before ordering."
      localHighlights={[
        'Located at The Aranya, Sector 119, serving nearby residential societies across Sector 118, 120, 74–79 and central Noida.',
        'Signature Punjabi favourites including Dal Makhani, Paneer Tikka, Butter Chicken, Kadhai Chicken and Tandoori Breads.',
        'Both vegetarian and non-vegetarian North Indian & Desi Chinese dishes listed on the menu.',
      ]}
      image={outlet?.image ?? '/images/restaurant/dining-room.jpg'}
    />
  );
}
