import { Container } from '@/components/ui/Container';
import { RULE_ROOM } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { ClientRoom } from './room/ClientRoom';
import { grey, RuleHeading, rulePad, t, TwoTone } from './type';

/** Rule 3: one shared workspace instead of a group chat, shown working rather than described. */
export function RoomRule() {
  return (
    <section id={RULE_ROOM.id} aria-labelledby={`${RULE_ROOM.id}-heading`} className="scroll-mt-20">
      <Container className={rulePad}>
        <div className="mx-auto max-w-[62rem] text-center">
          <RuleHeading id={`${RULE_ROOM.id}-heading`} number={RULE_ROOM.number}>
            <TwoTone text={RULE_ROOM.heading} />
          </RuleHeading>
          <p className={cn(t.lead, grey, 'mx-auto mt-8 max-w-[44ch] text-balance lg:mt-10')}>
            {RULE_ROOM.body}
          </p>
        </div>
        {/* The room sits on a softly lit stage, tinted by the season's colours. */}
        <div className="room-stage mt-14 -mx-[calc(var(--gutter-x)-0.75rem)] rounded-[2rem] p-3 sm:mx-0 sm:p-6 lg:mt-20 lg:rounded-[2.5rem] lg:p-14">
          <ClientRoom />
        </div>
      </Container>
    </section>
  );
}
