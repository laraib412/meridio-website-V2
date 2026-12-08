import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { grey, t, TwoTone } from '@/components/why-us/type';
import { PRICING_CLOSE } from '@/content/pricing';
import { cn } from '@/lib/cn';

/** The close: everything but the number, and the way to get it. */
export function PricingClose() {
  return (
    <section id={PRICING_CLOSE.id} aria-labelledby="your-number-heading" className="scroll-mt-20">
      <Container className="py-28 text-center lg:py-44">
        <h2
          id="your-number-heading"
          className="font-display text-[clamp(2.5rem,7vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.045em] text-balance"
        >
          <TwoTone text={PRICING_CLOSE.heading} stacked="always" />
        </h2>
        <p className={cn(t.lead, grey, 'mx-auto mt-8 max-w-[32ch] text-balance lg:mt-10')}>
          {PRICING_CLOSE.body}
        </p>
        <ButtonLink href={PRICING_CLOSE.cta.href} size="lg" className="mt-10 lg:mt-12">
          {PRICING_CLOSE.cta.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
