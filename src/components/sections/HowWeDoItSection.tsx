import { Host_Grotesk } from 'next/font/google';
import { ArcGallery } from '@/components/ui/arc-gallery';
import { SectionBand } from '@/components/ui/SectionBand';

const hostGrotesk = Host_Grotesk({ subsets: ['latin'], display: 'swap' });

export const HOW_WE_DO_IT_STEPS = [
  {
    title: 'Read the room.',
    subtitle:
      'Market intelligence, competitor analysis and trend forecasts, focused on your customer.',
    image: '/videos/step-01-cover.jpg',
    video: '/videos/step-01-will-it-sell.mp4',
    alt: 'Will it sell? opening frame',
  },
  {
    title: 'Give the idea shape.',
    subtitle:
      'Collection strategy, design, colours and materials, built around your brand and target price.',
    image: '/videos/step-02-cover.jpg',
    video: '/videos/step-02-give-it-shape.mp4',
    alt: 'Now you know opening frame',
  },
  {
    title: 'Work out the details.',
    subtitle:
      'Tech packs, patterns, virtual samples and physical fittings. Review, refine, approve.',
    image: '/videos/step-03-cover.jpg',
    video: '/videos/step-03-work-out-the-details.mp4',
    alt: 'Shaped and signed opening frame',
  },
  {
    title: 'Find the right fit.',
    subtitle: 'Source fabrics and trims, assess factories, compare quotes and negotiate costs.',
    image: '/videos/step-04-cover.jpg',
    video: '/videos/step-04-find-the-right-fit.mp4',
    alt: 'Nothing left to guess opening frame',
  },
  {
    title: 'Stay on the floor.',
    subtitle:
      'Coordinate production, follow up with suppliers and check quality against approved standards.',
    image: '/videos/step-05-cover.jpg',
    video: '/videos/step-05-stay-on-the-floor.mp4',
    alt: '300 pieces, 300 chances to slip opening frame',
  },
  {
    title: 'Get it out the door.',
    subtitle:
      'Coordinate final inspections, packing and dispatch. Track shipment progress and flag delays.',
    image: '/videos/step-06-cover.jpg',
    video: '/videos/step-06-get-it-out-the-door.mp4',
    alt: 'Packed box opening frame',
  },
] as const;

/** Six-step collection journey with 4:3 artwork ready for future video posters. */
export function HowWeDoItSection() {
  return (
    <SectionBand
      id="how-we-do-it"
      surface="light"
      spacing="none"
      hairlineTop
      hairlineBottom
      aria-label="How we do it"
      className={hostGrotesk.className}
    >
      <ArcGallery
        items={HOW_WE_DO_IT_STEPS.map((step, index) => ({
          stepNumber: index + 1,
          title: step.title,
          caption: step.subtitle,
          image: step.image,
          imageZoom: 1,
          video: 'video' in step ? step.video : undefined,
        }))}
        ratio={4 / 3}
        accent="#181d26"
        ink="#41454d"
        titleWeight={500}
        captionWeight={400}
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#181d26] text-sm font-medium text-white shadow-lg">
            <span data-cursor-label>Step</span>
          </span>
        }
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto max-w-[80rem] px-5 pt-[9svh] text-center md:px-8">
          <h2
            className="arc-gallery-heading text-[clamp(2rem,4.7vw,4.75rem)] leading-[1.22] font-semibold tracking-[-0.045em] text-[var(--text-on-light)]"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            How we do it
          </h2>
        </div>
      </ArcGallery>
    </SectionBand>
  );
}
