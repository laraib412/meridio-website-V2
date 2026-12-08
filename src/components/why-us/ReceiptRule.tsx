import { Container } from '@/components/ui/Container';
import { RULE_RECEIPT } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { Receipt } from './Receipt';
import { LeadIn, RuleHeading, rulePad, t } from './type';

/** Rule 6: sustainability claims come with proof, or they don't go on the label. */
export function ReceiptRule() {
  return (
    <section
      id={RULE_RECEIPT.id}
      aria-labelledby={`${RULE_RECEIPT.id}-heading`}
      className="scroll-mt-20 overflow-hidden bg-[var(--grey-50)]"
    >
      <Container
        className={cn(rulePad, 'grid gap-y-16 lg:grid-cols-12 lg:items-center lg:gap-x-8')}
      >
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
          <RuleHeading id={`${RULE_RECEIPT.id}-heading`} number={RULE_RECEIPT.number}>
            {RULE_RECEIPT.heading}
          </RuleHeading>
          <p className={cn(t.lead, 'mt-8 max-w-[32ch] lg:mt-10')}>
            <LeadIn text={RULE_RECEIPT.body} />
          </p>
        </div>
        <div className="lg:order-1 lg:col-span-5">
          <Receipt />
        </div>
      </Container>
    </section>
  );
}
