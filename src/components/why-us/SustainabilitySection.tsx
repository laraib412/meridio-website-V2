import { Container } from '@/components/ui/Container';
import { WHY_US_SUSTAINABILITY } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { SustainabilityScene } from './scenes';
import { Stage } from './Stage';
import { grey, ink, t, TwoTone } from './type';

/** Sustainability as a numbers question first: make fewer things, and the right ones. */
export function SustainabilitySection() {
  return (
    <section
      id={WHY_US_SUSTAINABILITY.id}
      aria-labelledby="sustainability-heading"
      className="scroll-mt-20"
    >
      <Container className="grid gap-y-12 py-20 lg:grid-cols-12 lg:gap-x-8 lg:py-36">
        <h2 id="sustainability-heading" className={cn(t.display2, 'lg:col-span-12')}>
          <TwoTone text={WHY_US_SUSTAINABILITY.heading} stacked />
        </h2>
        <div className="lg:col-span-6">
          <p className={cn(t.lead, grey, 'max-w-[32ch]')}>{WHY_US_SUSTAINABILITY.body}</p>
          <ul className="mt-12 border-t border-[var(--stone-200)] lg:mt-14">
            {WHY_US_SUSTAINABILITY.points.map((point) => (
              <li key={point.value} className="border-b border-[var(--stone-200)] py-7">
                <h3 className={cn(t.title, ink)}>{point.value}</h3>
                <p className={cn(t.body, grey, 'mt-2 max-w-[44ch]')}>{point.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <Stage className="lg:col-span-6 lg:col-start-7">
          <div className="lg:sticky lg:top-28">
            <SustainabilityScene className="mx-auto block h-auto w-full max-w-[40rem]" />
          </div>
        </Stage>
      </Container>
    </section>
  );
}
