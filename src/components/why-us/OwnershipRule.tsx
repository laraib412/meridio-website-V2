import { Container } from '@/components/ui/Container';
import { RULE_OWNERSHIP } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { Stamp } from './Stamp';
import { LeadIn, RuleHeading, rulePad, t } from './type';

/** Rule 2: ownership, agreed in writing first, with a stamp you can keep using. */
export function OwnershipRule() {
  return (
    <section
      id={RULE_OWNERSHIP.id}
      aria-labelledby={`${RULE_OWNERSHIP.id}-heading`}
      className="scroll-mt-20 overflow-hidden bg-[var(--grey-50)]"
    >
      <Container
        className={cn(rulePad, 'grid gap-y-16 lg:grid-cols-12 lg:items-center lg:gap-x-8')}
      >
        <div className="lg:col-span-5">
          <RuleHeading id={`${RULE_OWNERSHIP.id}-heading`} number={RULE_OWNERSHIP.number}>
            {RULE_OWNERSHIP.heading}
          </RuleHeading>
          <p className={cn(t.lead, 'mt-8 max-w-[30ch] lg:mt-10')}>
            <LeadIn text={RULE_OWNERSHIP.body} />
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Stamp />
        </div>
      </Container>
    </section>
  );
}
