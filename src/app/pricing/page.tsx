import type { Metadata } from 'next';
import { PricingClose } from '@/components/pricing/Close';
import { EveryStage } from '@/components/pricing/EveryStage';
import { Jargon } from '@/components/pricing/Jargon';
import { Measurements } from '@/components/pricing/Measurements';
import { PricingOpening } from '@/components/pricing/Opening';
import { PricingQuestions } from '@/components/pricing/Questions';
import { SortedWeek } from '@/components/pricing/SortedWeek';
import { StageSection } from '@/components/pricing/StageSection';
import { TeamWeek } from '@/components/pricing/TeamWeek';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { STAGE_GROW, STAGE_LAUNCH, STAGE_SCALE } from '@/content/pricing';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Made to measure: how Meridio prices Launch, Grow and Scale, what every stage includes, and how you get your number in writing before anything starts.',
};

/**
 * Pricing, made to measure. Pick where you are, see how each starting point works, see what
 * every stage gets, take your measurements, then get your number.
 */
export default function PricingPage() {
  return (
    <>
      <PricingOpening />
      <StageSection stage={STAGE_LAUNCH}>
        <Jargon />
      </StageSection>
      <StageSection stage={STAGE_GROW} band>
        <TeamWeek />
      </StageSection>
      <StageSection stage={STAGE_SCALE}>
        <SortedWeek />
      </StageSection>
      <EveryStage />
      <Measurements />
      <PricingQuestions />
      <PricingClose />
      <EnquirySection sourcePath="/pricing" appearance="studio" />
    </>
  );
}
