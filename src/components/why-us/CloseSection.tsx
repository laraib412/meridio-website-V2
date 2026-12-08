import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WHY_US_CLOSE } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { grey, t, TwoTone } from './type';

/** The close: no summary, no deck. Just the way in. */
export function CloseSection() {
  return (
    <section id={WHY_US_CLOSE.id} aria-labelledby="close-heading" className="scroll-mt-20">
      <Container className="py-28 text-center lg:py-44">
        <h2
          id="close-heading"
          className="font-display text-[clamp(2.5rem,7vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.045em] text-balance"
        >
          <TwoTone text={WHY_US_CLOSE.heading} stacked="always" />
        </h2>
        <p className={cn(t.lead, grey, 'mx-auto mt-8 max-w-[32ch] text-balance lg:mt-10')}>
          {WHY_US_CLOSE.body}
        </p>
        <ButtonLink href={WHY_US_CLOSE.cta.href} size="lg" className="mt-10 lg:mt-12">
          {WHY_US_CLOSE.cta.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
