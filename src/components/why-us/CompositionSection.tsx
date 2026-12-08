'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { TextRevealMask } from '@/components/ui/text-reveal-mask';
import { WHY_US_COMPOSITION, type CompositionPart } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { DemandChart, SwatchFan, VirtualSample } from './composition-visuals';
import { SectionMarkerFor, WHY_US_H2, WHY_US_LEAD } from './SectionMarker';
import { useRise } from './shared';

/** One cell of the bento: the part of the label it stands for, then a visual of it at work. */
function BentoCard({
  part,
  className,
  children,
}: {
  part: CompositionPart;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-[1.25rem] bg-[var(--surface-light)] shadow-[0_0_0_1px_rgba(24,29,38,0.06),0_1px_2px_rgba(24,29,38,0.04)] transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(24,29,38,0.08),0_24px_48px_-24px_rgba(24,29,38,0.28)]',
        className
      )}
    >
      <header className="p-7 pb-5">
        <p className="text-[0.8125rem] text-[#5d626b]">{part.part}</p>
        <h3 className="mt-1.5 text-[1.75rem] font-normal leading-[1.1] tracking-[-0.035em] text-[var(--text-on-light)]">
          {part.fibre}
        </h3>
        <p className="mt-2 text-[0.9375rem] text-[var(--text-body)]">{part.detail}</p>
      </header>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

/** What we're made of: fashion, data and technology, each shown doing its job. */
export function CompositionSection() {
  const rise = useRise();
  const content = WHY_US_COMPOSITION;
  // Each part of the label, shown at work, and how wide it sits in the bento.
  const cells = [
    { visual: <SwatchFan />, span: 'md:col-span-2 lg:col-span-7' },
    { visual: <DemandChart />, span: 'lg:col-span-5' },
    { visual: <VirtualSample />, span: 'lg:col-span-5' },
  ];

  return (
    <section
      id={content.id}
      aria-labelledby="composition-heading"
      className="scroll-mt-20 bg-[var(--surface-sand)] py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMarkerFor id="composition" />
            <TextRevealMask
              as="h2"
              id="composition-heading"
              text={content.heading}
              className={cn(WHY_US_H2, 'mt-7 max-w-[14ch]')}
            />
          </div>
          <motion.p
            className={cn(WHY_US_LEAD, 'max-w-[40ch] lg:col-span-4 lg:col-start-9')}
            {...rise(0.1)}
          >
            {content.body}
          </motion.p>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-2 lg:grid-cols-12">
          {content.parts.map((part, index) => (
            <BentoCard key={part.part} part={part} className={cells[index]?.span}>
              {cells[index]?.visual}
            </BentoCard>
          ))}
          <figure className="flex flex-col justify-between rounded-[1.25rem] bg-[linear-gradient(150deg,#fffaf3_0%,#fde6d3_100%)] p-8 shadow-[0_0_0_1px_rgba(170,45,0,0.08)] sm:p-10 lg:col-span-7">
            <span aria-hidden="true" className="size-2 rounded-full bg-[var(--signature-coral)]" />
            <blockquote className="mt-16 text-[clamp(1.875rem,3.4vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.04em] text-[var(--text-on-light)]">
              <p>{content.pullQuote[0]}</p>
              <p className="text-[#8c6a55]">{content.pullQuote[1]}</p>
            </blockquote>
          </figure>
        </div>
      </Container>
    </section>
  );
}
