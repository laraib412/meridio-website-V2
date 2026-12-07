import { Host_Grotesk } from 'next/font/google';
import { ArcGallery } from '@/components/ui/arc-gallery';
import { SectionBand } from '@/components/ui/SectionBand';

const hostGrotesk = Host_Grotesk({ subsets: ['latin'], display: 'swap' });

export const HOW_WE_DO_IT_STEPS = [
  {
    title: 'Read the room.',
    subtitle:
      'Guessing is the most expensive part of a collection. Our analysis turns market data into a dashboard you can actually decide from.',
    image: '/videos/step-01-cover.jpg',
    video: '/videos/step-01-will-it-sell.mp4',
    alt: 'Will it sell? title card',
  },
  {
    title: 'Give the idea shape.',
    subtitle:
      'A pile of good pieces isn’t a collection. We plan the range and assortment so original designs stand out and still work as one.',
    image: '/videos/step-02-cover.jpg',
    video: '/videos/step-02-give-it-shape.mp4',
    alt: 'Now give it shape. title card',
  },
  {
    title: 'Work out the details.',
    subtitle:
      'Every extra sample round costs weeks and money. Detailed tech packs and virtual samples catch mistakes before the factory makes them.',
    image: '/videos/step-03-cover.jpg',
    video: '/videos/step-03-work-out-the-details.mp4',
    alt: 'Now sweat the small stuff. title card',
  },
  {
    title: 'Find the right fit.',
    subtitle:
      'The cheapest quote is rarely the cheapest order. We assess factories, compare quotes line by line and negotiate before you commit.',
    image: '/videos/step-04-cover.jpg',
    video: '/videos/step-04-find-the-right-fit.mp4',
    alt: 'Now find who makes it. title card',
  },
  {
    title: 'Stay on the floor.',
    subtitle:
      'A fault found on arrival is a fault you’ve already paid for. We check quality during production, against the sample you approved.',
    image: '/videos/step-05-cover.jpg',
    video: '/videos/step-05-stay-on-the-floor.mp4',
    alt: '300 pieces, 300 chances to slip title card',
  },
  {
    title: 'Get it out the door.',
    subtitle:
      'A late shipment can cost you the launch. We run final inspections, track the shipment and flag delays early, not after the fact.',
    image: '/videos/step-06-cover.jpg',
    video: '/videos/step-06-get-it-out-the-door.mp4',
    alt: 'Now the hard part. title card',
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
        leadInk="#181d26"
        ink="#5f646d"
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
