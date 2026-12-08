import { Container } from '@/components/ui/Container';
import { RULE_CHECKS } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { Misregistration } from './Misregistration';
import { LeadIn, RuleHeading, rulePad, t } from './type';

/** Rule 4: production is held to the approved sample, like plates brought into register. */
export function ChecksRule() {
  return (
    <section
      id={RULE_CHECKS.id}
      aria-labelledby={`${RULE_CHECKS.id}-heading`}
      className="scroll-mt-20 overflow-hidden"
    >
      <Container className={rulePad}>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <RuleHeading
            id={`${RULE_CHECKS.id}-heading`}
            number={RULE_CHECKS.number}
            className="lg:col-span-7"
          >
            {RULE_CHECKS.heading}
          </RuleHeading>
          <p className={cn(t.lead, 'max-w-[34ch] lg:col-span-5')}>
            <LeadIn text={RULE_CHECKS.body} />
          </p>
        </div>
        <div className="mt-16 lg:mt-24">
          <Misregistration />
        </div>
      </Container>
    </section>
  );
}
