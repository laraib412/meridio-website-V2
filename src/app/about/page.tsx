import type { Metadata } from 'next';
import { CoreTeamRailSection } from '@/components/sections/CoreTeamRailSection';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { PageGlowBackground } from '@/components/ui/background-components';
import { CareSection } from '@/components/why-us/CareSection';
import { CompositionSection } from '@/components/why-us/CompositionSection';
import { MadeInSection } from '@/components/why-us/MadeInSection';
import { SectionMarkerFor } from '@/components/why-us/SectionMarker';
import { SustainabilitySection } from '@/components/why-us/SustainabilitySection';
import { WhyUsHero } from '@/components/why-us/WhyUsHero';
import { YourLabelSection } from '@/components/why-us/YourLabelSection';
import { WHY_US_TEAM } from '@/content/why-us';

export const metadata: Metadata = {
  title: 'Why us',
  description:
    'Fashion people who speak fluent data. How we look after your work, how we choose factories, and the six people behind every Meridio collection.',
};

/**
 * Why us: what we're made of, how we look after your work, sustainability, sourcing and the team.
 * The page sits on a light sky blue glow; the white sections leave their background clear to show it.
 */
export default function AboutPage() {
  return (
    <PageGlowBackground>
      <WhyUsHero />
      <CompositionSection />
      <CareSection />
      <SustainabilitySection />
      <MadeInSection />
      <CoreTeamRailSection
        eyebrow={<SectionMarkerFor id="core-team-rail" />}
        heading={WHY_US_TEAM.heading}
        headingClassName="mt-6 max-w-[18ch] text-balance text-[clamp(2.5rem,5.4vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--text-on-light)]"
        className="border-t-0! bg-transparent!"
      />
      <YourLabelSection />
      <EnquirySection sourcePath="/about" />
    </PageGlowBackground>
  );
}
