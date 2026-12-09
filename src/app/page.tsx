import { LockedComparisonTable } from '@/components/comparison/LockedComparisonTable';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { DesignInPracticeSection } from '@/components/sections/DesignInPracticeSection';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { HowWeDoItSection } from '@/components/sections/HowWeDoItSection';
import { MeridioStudioGameSection } from '@/components/sections/MeridioStudioGameSection';
import { ResourcesPreviewSection } from '@/components/sections/ResourcesPreviewSection';

/** Homepage section order; the shared footer renders in the root layout. */
export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <ChallengeSection />
      <MeridioStudioGameSection />
      <HowWeDoItSection />
      <DesignInPracticeSection />
      <LockedComparisonTable />
      <ResourcesPreviewSection />
      <FaqSection />
      <EnquirySection sourcePath="/" />
    </>
  );
}
