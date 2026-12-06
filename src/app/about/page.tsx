import type { Metadata } from 'next';
import { CoreTeamRailSection } from '@/components/sections/CoreTeamRailSection';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { FluidTileGrid, type FluidPaletteName } from '@/components/sections/FluidTileGrid';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import { ABOUT_SUSTAINABILITY_CONTENT, ABOUT_TRANSPARENCY_CONTENT } from '@/content/about';

export const metadata: Metadata = {
  title: 'About',
  description:
    'The people behind Meridio, and how we work: clear costs, known factories, honest updates and sustainability claims we can back up.',
};

const sectionHeading =
  'mx-auto max-w-3xl text-center text-3xl leading-[1.12] font-medium tracking-[-0.04em] text-[var(--text-on-light)] sm:text-5xl';

function ValuesSection({
  content,
  surface,
  palettes,
}: {
  content: typeof ABOUT_TRANSPARENCY_CONTENT | typeof ABOUT_SUSTAINABILITY_CONTENT;
  surface: 'light' | 'sand';
  palettes?: readonly FluidPaletteName[];
}) {
  const headingId = `${content.id}-heading`;
  return (
    <SectionBand
      id={content.id}
      surface={surface}
      spacing="default"
      hairlineBottom
      aria-labelledby={headingId}
      className="scroll-mt-20"
    >
      <Container className="space-y-10">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 id={headingId} className={sectionHeading}>
            {content.heading}
          </h2>
          <p className="text-body-lead text-[var(--text-body)]">{content.body}</p>
        </div>
        <FluidTileGrid items={content.points} columns={4} palettes={palettes} />
      </Container>
    </SectionBand>
  );
}

export default function AboutPage() {
  return (
    <>
      <CoreTeamRailSection headingLevel="h1" />
      <ValuesSection content={ABOUT_TRANSPARENCY_CONTENT} surface="light" />
      <ValuesSection
        content={ABOUT_SUSTAINABILITY_CONTENT}
        surface="sand"
        palettes={['partners', 'intelligence', 'leadTime', 'fob']}
      />
      <EnquirySection sourcePath="/about" />
    </>
  );
}
