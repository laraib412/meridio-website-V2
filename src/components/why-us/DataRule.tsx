import { Container } from '@/components/ui/Container';
import { RULE_DATA } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { DataTiles } from './DataTiles';
import { LeadIn, RuleHeading, t } from './type';

/** Rule 1: your vision leads, and data checks it before money is spent. */
export function DataRule() {
  return (
    <section id={RULE_DATA.id} aria-labelledby={`${RULE_DATA.id}-heading`} className="scroll-mt-20">
      <Container className="pt-20 pb-24 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-40">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <RuleHeading
            id={`${RULE_DATA.id}-heading`}
            number={RULE_DATA.number}
            className="lg:col-span-7"
          >
            {RULE_DATA.heading}
          </RuleHeading>
          <p className={cn(t.lead, 'max-w-[36ch] lg:col-span-5')}>
            <LeadIn text={RULE_DATA.body} />
          </p>
        </div>
        <div className="mt-14 lg:mt-20">
          <DataTiles />
        </div>
      </Container>
    </section>
  );
}
