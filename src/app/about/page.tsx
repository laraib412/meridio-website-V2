import type { Metadata } from 'next';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { CloseSection } from '@/components/why-us/CloseSection';
import { MadeInSection } from '@/components/why-us/MadeInSection';
import { PainPointsSection } from '@/components/why-us/PainPointsSection';
import { SustainabilitySection } from '@/components/why-us/SustainabilitySection';
import { TasteSection } from '@/components/why-us/TasteSection';
import { TeamSection } from '@/components/why-us/TeamSection';
import { WhyUsHero } from '@/components/why-us/WhyUsHero';

export const metadata: Metadata = {
  title: 'Why us',
  description:
    'Meridio is a design and development studio. Who owns the designs, what the price covers, how production is checked, how we choose factories, and the people behind your collection.',
};

/**
 * Why us, in the new direction: a white page where the colour comes from the objects, big plain
 * type, and the questions founders actually ask, answered in order.
 */
export default function AboutPage() {
  return (
    <div className="bg-white">
      <WhyUsHero />
      <PainPointsSection />
      <TasteSection />
      <TeamSection />
      <MadeInSection />
      <SustainabilitySection />
      <CloseSection />
      <EnquirySection sourcePath="/about" appearance="studio" />
    </div>
  );
}
