import { Container } from '@/components/ui/Container';
import { WHY_US_TASTE } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { TasteScene } from './scenes';
import { Stage } from './Stage';
import { grey, t, TwoTone } from './type';

/** Taste and data: the creative call, made with the numbers in view. */
export function TasteSection() {
  return (
    <section id={WHY_US_TASTE.id} aria-labelledby="taste-heading" className="scroll-mt-20">
      <Container className="py-20 lg:py-36">
        <div className="mx-auto max-w-[60rem] text-center">
          <h2 id="taste-heading" className={cn(t.display2, 'text-balance')}>
            <TwoTone text={WHY_US_TASTE.heading} stacked />
          </h2>
          <p className={cn(t.lead, grey, 'mx-auto mt-8 max-w-[40ch] text-balance lg:mt-10')}>
            {WHY_US_TASTE.body}
          </p>
        </div>
        <Stage className="mt-14 overflow-hidden rounded-[1.75rem] bg-[var(--stone-50)] lg:mt-20 lg:rounded-[2.5rem]">
          {/* On phones the chart is shown larger, cropped around the peak. */}
          <TasteScene className="-ml-[68%] block h-auto w-[185%] max-w-none sm:ml-0 sm:w-full" />
        </Stage>
      </Container>
    </section>
  );
}
