import { Container } from '@/components/ui/Container';
import { WHY_US_MADE_IN } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { grey, ink, LeadIn, t } from './type';

/** Factories: we can't say where yet, and we're upfront about how we'll decide. */
export function MadeInSection() {
  return (
    <section id={WHY_US_MADE_IN.id} aria-labelledby="made-in-heading" className="scroll-mt-20">
      <Container className="py-20 lg:py-36">
        <h2 id="made-in-heading" className={cn(t.display1, ink)}>
          {WHY_US_MADE_IN.headingStart}{' '}
          {/* The blank is drawn; the light idles along it, still looking for the right place. */}
          <span aria-hidden="true" className="relative inline-block w-[2.3em] sm:w-[3.8em]">
            <span className="absolute inset-x-0 bottom-[0.1em] h-[0.05em] rounded-full bg-[var(--text-on-light)]" />
            <span className="why-dot why-idle-roll absolute bottom-[0.15em] left-0 size-[0.3em]" />
            {' '}
          </span>
          <span className="sr-only">{WHY_US_MADE_IN.headingBlankForScreenReaders}.</span>
          <span aria-hidden="true">.</span>
        </h2>
        <p className={cn(t.lead, grey, 'mt-8 max-w-[34ch] lg:mt-12')}>{WHY_US_MADE_IN.lead}</p>

        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {WHY_US_MADE_IN.criteria.map((criterion) => (
            <li key={criterion.name} className="border-t border-[var(--text-on-light)] pt-6">
              <h3 className={cn(t.title, ink)}>{criterion.name}</h3>
              <p className={cn(t.body, grey, 'mt-3 max-w-[24ch]')}>{criterion.question}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-y-6 border-t border-[var(--stone-200)] pt-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          {WHY_US_MADE_IN.notes.map((note, i) => (
            <p
              key={note}
              className={cn(
                t.lead,
                'max-w-[30ch]',
                i === 0 ? 'lg:col-span-6' : 'lg:col-span-5 lg:col-start-8'
              )}
            >
              <LeadIn text={note} />
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
