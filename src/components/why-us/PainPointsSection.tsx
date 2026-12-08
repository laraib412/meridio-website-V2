import { Container } from '@/components/ui/Container';
import { WHY_US_PAIN_POINTS } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { grey, ink, t } from './type';

/** The things founders actually say when a collection goes wrong, each with our answer. */
export function PainPointsSection() {
  return (
    <section
      id={WHY_US_PAIN_POINTS.id}
      aria-labelledby="pain-points-heading"
      className="scroll-mt-20"
    >
      <Container className="pt-10 pb-20 lg:pt-16 lg:pb-36">
        <h2 id="pain-points-heading" className={cn(t.display2, ink, 'max-w-[18ch]')}>
          {WHY_US_PAIN_POINTS.heading}
        </h2>
        <ul className="mt-14 border-t border-[var(--stone-200)] lg:mt-24">
          {WHY_US_PAIN_POINTS.items.map((item) => (
            <li
              key={item.question}
              className="grid gap-y-4 border-b border-[var(--stone-200)] py-9 lg:grid-cols-12 lg:gap-x-8 lg:py-12"
            >
              <h3 className={cn(t.title, ink, 'lg:col-span-6')}>{item.question}</h3>
              <p
                className={cn(
                  t.body,
                  grey,
                  'max-w-[38ch] lg:col-span-5 lg:col-start-8 lg:pt-1.5 lg:text-[1.3125rem]'
                )}
              >
                <span className={cn(ink, 'font-medium')}>{item.answer}</span> {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
