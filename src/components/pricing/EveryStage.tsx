import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { grey, ink, LeadIn, rulePad, t, TwoTone } from '@/components/why-us/type';
import { EVERY_STAGE } from '@/content/pricing';
import { cn } from '@/lib/cn';

/** What every stage gets, whichever you pick: the house rules from Why us. No tiers, no extras. */
export function EveryStage() {
  return (
    <section
      id={EVERY_STAGE.id}
      aria-labelledby="every-stage-heading"
      className="scroll-mt-20 bg-[var(--grey-50)]"
    >
      <Container className={rulePad}>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <h2 id="every-stage-heading" className={cn(t.display2, 'text-balance lg:col-span-8')}>
            <TwoTone text={EVERY_STAGE.heading} stacked />
          </h2>
          <p className={cn(t.lead, 'max-w-[30ch] lg:col-span-4')}>
            <LeadIn text={EVERY_STAGE.body} />
          </p>
        </div>
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-20 lg:grid-cols-3">
          {EVERY_STAGE.rules.map((rule) => (
            <li key={rule.href} className="flex">
              <Link
                href={rule.href}
                className="door group relative flex min-h-[14rem] w-full flex-col rounded-[1.75rem] bg-white p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.04em] text-[var(--grey-300)] tabular-nums"
                >
                  {rule.number}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="door-arrow door-arrow-out absolute top-6 right-6 size-6 text-[var(--grey-500)] sm:top-8 sm:right-8"
                />
                <span className="mt-auto block pt-8">
                  <span className={cn(t.title, ink, 'block text-balance')}>{rule.title}</span>
                  <span className={cn(t.body, grey, 'mt-3 block max-w-[34ch]')}>{rule.detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
