import { ArrowDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { grey, ink, t } from '@/components/why-us/type';
import { lit } from '@/components/why-us/room/parts';
import { PRICING_DOORS, PRICING_OPENING, STAGES } from '@/content/pricing';
import { cn } from '@/lib/cn';

/**
 * "Made to measure." The full stop is the light from the logo, as on Why us. Then three doors,
 * one per starting point, all the same size: you pick where you are, not how much you get.
 */
export function PricingOpening() {
  const words = PRICING_OPENING.heading.split(' ');
  return (
    <section aria-labelledby="pricing-heading">
      <Container className="pt-16 sm:pt-24 lg:pt-32">
        <h1 id="pricing-heading" className={cn(t.hero, ink)}>
          {words.slice(0, -1).join(' ')}{' '}
          <span className="whitespace-nowrap">
            {words.at(-1)}
            <span className="sr-only">.</span>
            <span
              aria-hidden="true"
              className="why-dot house-stop relative top-[0.015em] ml-[0.05em] inline-block size-[0.19em]"
            />
          </span>
        </h1>
        <p className={cn(t.lead, grey, 'mt-8 max-w-[33ch] lg:mt-10')}>
          <span className={ink}>{PRICING_OPENING.lead}</span> {PRICING_OPENING.body}
        </p>
      </Container>

      <Container className="pt-20 pb-24 sm:pt-24 lg:pt-32 lg:pb-32">
        <h2 id="doors-heading" className={cn(t.title, ink)}>
          {PRICING_DOORS.label}
        </h2>
        <ul aria-labelledby="doors-heading" className="mt-8 grid gap-3 sm:gap-4 lg:grid-cols-3">
          {STAGES.map((stage) => (
            <li key={stage.id} className="flex">
              <a
                href={`#${stage.id}`}
                className="door group relative flex min-h-[17rem] w-full flex-col rounded-[1.75rem] bg-[var(--grey-50)] p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)] sm:p-8 lg:min-h-[23rem]"
              >
                <span aria-hidden="true" className="door-swatch" style={lit(stage.colour)} />
                <ArrowDown
                  aria-hidden="true"
                  className="door-arrow door-arrow-down absolute top-6 right-6 size-6 text-[var(--grey-500)] sm:top-8 sm:right-8"
                />
                <span className="mt-auto block pt-10">
                  <span className={cn(t.title, ink, 'block')}>{stage.name}</span>
                  <span className={cn(t.lead, ink, 'mt-3 block text-balance')}>
                    {stage.question}
                  </span>
                  <span className={cn(t.body, grey, 'mt-3 block max-w-[30ch]')}>{stage.door}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className={cn(t.body, grey, 'mt-8')}>
          {PRICING_DOORS.note}{' '}
          <a
            href={PRICING_DOORS.noteLink.href}
            className={cn(
              ink,
              'font-medium underline decoration-[var(--grey-300)] underline-offset-4 hover:decoration-[var(--text-on-light)]'
            )}
          >
            {PRICING_DOORS.noteLink.label}
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
