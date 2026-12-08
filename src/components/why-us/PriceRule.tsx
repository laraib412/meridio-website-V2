import { Container } from '@/components/ui/Container';
import { RULE_PRICE } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { PriceSplit } from './PriceSplit';
import { LeadIn, RuleHeading, rulePad, t } from './type';

/** Rule 2: the price comes apart, and it only changes when you say so. */
export function PriceRule() {
  return (
    <section
      id={RULE_PRICE.id}
      aria-labelledby={`${RULE_PRICE.id}-heading`}
      className="scroll-mt-20"
    >
      <Container className={rulePad}>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <RuleHeading
            id={`${RULE_PRICE.id}-heading`}
            number={RULE_PRICE.number}
            className="lg:col-span-7"
          >
            {RULE_PRICE.heading}
          </RuleHeading>
          <p className={cn(t.lead, 'max-w-[34ch] lg:col-span-5')}>
            <LeadIn text={RULE_PRICE.body} />
          </p>
        </div>
        <div className="mt-14 lg:mt-24">
          <PriceSplit />
        </div>
      </Container>
    </section>
  );
}
