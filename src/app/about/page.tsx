import type { Metadata } from 'next';
import { CoreTeamRailSection } from '@/components/sections/CoreTeamRailSection';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { CareSection } from '@/components/why-us/CareSection';
import { CompositionSection } from '@/components/why-us/CompositionSection';
import { MadeInSection } from '@/components/why-us/MadeInSection';
import { SwingTagSection } from '@/components/why-us/SwingTagSection';
import { WhyUsHero } from '@/components/why-us/WhyUsHero';
import { LabelTag } from '@/components/why-us/LabelTag';
import { YourLabelSection } from '@/components/why-us/YourLabelSection';
import { WHY_US_TEAM } from '@/content/why-us';

export const metadata: Metadata = {
  title: 'Why us',
  description:
    'Fashion people who speak fluent data. How we look after your work, how we choose factories, and the six people behind every Meridio collection.',
};

/** Why us, told as the label inside a garment: composition, care, swing tag, origin and inspection. */
export default function AboutPage() {
  return (
    <>
      <WhyUsHero />
      <CompositionSection />
      <CareSection />
      <SwingTagSection />
      <MadeInSection />
      <CoreTeamRailSection
        eyebrow={<LabelTag>{WHY_US_TEAM.tag}</LabelTag>}
        heading={WHY_US_TEAM.heading}
        headingClassName="mt-4 max-w-3xl text-balance text-[clamp(2.15rem,4.2vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[var(--text-on-light)]"
      />
      <YourLabelSection />
      <EnquirySection sourcePath="/about" />
    </>
  );
}
