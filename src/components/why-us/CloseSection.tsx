import type { CSSProperties } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WHY_US_CLOSE } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { CLOSE_ROLL_DISTANCE, CloseScene } from './scenes';
import { grey, t, TwoTone } from './type';

/** The close: the arch is empty until you reach for the button. */
export function CloseSection() {
  return (
    <section
      id={WHY_US_CLOSE.id}
      aria-labelledby="close-heading"
      className="why-close scroll-mt-20"
      style={{ '--why-roll': `-${CLOSE_ROLL_DISTANCE.toFixed(1)}px` } as CSSProperties}
    >
      <Container className="pt-12 pb-24 text-center lg:pt-20 lg:pb-36">
        <CloseScene className="mx-auto block h-auto w-full max-w-[30rem]" />
        <h2 id="close-heading" className={cn(t.display2, 'mt-6 lg:mt-10')}>
          <TwoTone text={WHY_US_CLOSE.heading} />
        </h2>
        <p className={cn(t.lead, grey, 'mx-auto mt-6 max-w-[30ch] text-balance lg:mt-8')}>
          {WHY_US_CLOSE.body}
        </p>
        <ButtonLink href={WHY_US_CLOSE.cta.href} size="lg" className="why-close-cta mt-9 lg:mt-10">
          {WHY_US_CLOSE.cta.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
