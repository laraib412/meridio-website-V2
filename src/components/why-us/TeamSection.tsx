import { Container } from '@/components/ui/Container';
import { WHY_US_TEAM } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { grey, ink, t } from './type';

/** The team, set like credits: what each person looks after, then their name. */
export function TeamSection() {
  return (
    <section id={WHY_US_TEAM.id} aria-labelledby="team-heading" className="scroll-mt-20">
      <Container className="py-20 lg:py-36">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <h2 id="team-heading" className={cn(t.display2, ink, 'max-w-[13ch] lg:col-span-7')}>
            {WHY_US_TEAM.heading}
          </h2>
          <p className={cn(t.lead, grey, 'max-w-[26ch] lg:col-span-4 lg:col-start-9')}>
            {WHY_US_TEAM.body}
          </p>
        </div>
        <ul className="mt-14 border-t border-[var(--stone-200)] lg:mt-20">
          {WHY_US_TEAM.credits.map((person) => (
            <li
              key={person.id}
              className="group grid gap-y-2 border-b border-[var(--stone-200)] py-7 lg:grid-cols-12 lg:items-baseline lg:gap-x-8 lg:py-9"
            >
              <p className={cn(t.body, grey, 'lg:col-span-3')}>{person.role}</p>
              <h3
                className={cn(
                  'font-display text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1] font-medium tracking-[-0.04em]',
                  ink,
                  'relative lg:col-span-4'
                )}
              >
                <span
                  aria-hidden="true"
                  className="why-dot absolute top-1/2 -left-[0.55em] hidden size-[0.26em] -translate-y-1/2 scale-50 opacity-0 transition duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 lg:block"
                />
                <span className="inline-block transition-transform duration-300 ease-out lg:group-hover:translate-x-[0.12em]">
                  {person.name}
                </span>
              </h3>
              <p className={cn(t.body, grey, 'max-w-[40ch] lg:col-span-5')}>{person.line}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
