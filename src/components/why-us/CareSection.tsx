'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { ScrollStory, type ScrollStoryStep } from '@/components/ui/scroll-story';
import { TextRevealMask } from '@/components/ui/text-reveal-mask';
import { WHY_US_CARE } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { CARE_EXAMPLES } from './care-artifacts';
import { SectionMarkerFor, WHY_US_H2, WHY_US_LEAD } from './SectionMarker';
import { CareSymbol, useRise } from './shared';

/** Transparency and IP: five promises, each with an example of what it looks like in practice. */
export function CareSection() {
  const rise = useRise();
  const content = WHY_US_CARE;

  const steps: ScrollStoryStep[] = content.instructions.map((item, index) => {
    const Example = CARE_EXAMPLES[index];
    return {
      id: item.symbol,
      render: (active) => (
        <div className="flex gap-5">
          <CareSymbol
            name={item.symbol}
            size={30}
            strokeWidth={1.1}
            className={cn(
              'mt-1 shrink-0 transition-colors duration-500',
              active ? 'text-[var(--text-on-light)]' : 'text-[#a3a7ae]'
            )}
          />
          <div>
            <h3
              className={cn(
                'text-[clamp(1.5rem,2.1vw,1.875rem)] font-normal leading-[1.15] tracking-[-0.03em] transition-colors duration-500',
                active ? 'text-[var(--text-on-light)]' : 'text-[#868b94]'
              )}
            >
              {item.instruction}
            </h3>
            <p
              className={cn(
                'mt-3 max-w-[40ch] text-[1.0625rem] leading-[1.6] transition-colors duration-500',
                active ? 'text-[var(--text-body)]' : 'text-[#6b7079]'
              )}
            >
              {item.detail}
            </p>
          </div>
        </div>
      ),
      media: (active) => (Example ? <Example active={active} /> : null),
    };
  });

  return (
    <section
      id={content.id}
      aria-labelledby="care-heading"
      className="scroll-mt-20 bg-[var(--surface-light)] pb-16 pt-24 sm:pt-32 lg:pb-8"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMarkerFor id="transparency" />
            <TextRevealMask
              as="h2"
              id="care-heading"
              text={content.heading}
              className={cn(WHY_US_H2, 'mt-7 max-w-[13ch]')}
            />
          </div>
          <motion.p
            className={cn(WHY_US_LEAD, 'max-w-[34ch] lg:col-span-4 lg:col-start-9')}
            {...rise(0.1)}
          >
            {content.intro}
          </motion.p>
        </div>

        <div className="mt-14 lg:mt-20">
          <ScrollStory
            steps={steps}
            label={content.heading}
            mediaClassName="bg-[radial-gradient(120%_90%_at_70%_15%,#fbf5ea_0%,#f5e9d4_55%,#efdfc4_100%)]"
          />
        </div>
      </Container>
    </section>
  );
}
