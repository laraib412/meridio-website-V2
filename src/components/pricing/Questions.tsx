import { Container } from '@/components/ui/Container';
import { grey, ink, t } from '@/components/why-us/type';
import { PRICING_QUESTIONS } from '@/content/pricing';
import { cn } from '@/lib/cn';

/** The questions people ask before saying yes, answered out loud rather than behind accordions. */
export function PricingQuestions() {
  return (
    <section
      id={PRICING_QUESTIONS.id}
      aria-labelledby="questions-heading"
      className="scroll-mt-20 bg-[var(--grey-50)]"
    >
      <Container className="grid gap-y-12 py-24 sm:py-28 lg:grid-cols-12 lg:gap-x-8 lg:py-40">
        <h2 id="questions-heading" className={cn(t.display2, ink, 'lg:col-span-4')}>
          {PRICING_QUESTIONS.heading}
        </h2>
        <dl className="border-t border-[var(--grey-200)] lg:col-span-8">
          {PRICING_QUESTIONS.items.map((item) => (
            <div
              key={item.question}
              className="grid gap-y-3 border-b border-[var(--grey-200)] py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] sm:gap-x-10 lg:py-9"
            >
              <dt className="font-display text-[1.375rem] leading-[1.2] font-medium tracking-[-0.02em] text-balance text-[var(--text-on-light)] sm:text-[1.5rem]">
                {item.question}
              </dt>
              <dd className={cn(t.body, grey)}>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
