import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { grey, ink, LeadIn, rulePad, t, TwoTone } from '@/components/why-us/type';
import { STAGE_LABELS, type StageCopy } from '@/content/pricing';
import { cn } from '@/lib/cn';
import { StageCta } from './parts';

/**
 * One starting point, laid out the same way for all three: who it's for, a piece you can try,
 * how it goes, what the scope can include, what it means for you, and the way in.
 */
export function StageSection({
  stage,
  band = false,
  children,
}: {
  stage: StageCopy;
  /** A soft grey band, to set the middle stage apart from its neighbours. */
  band?: boolean;
  children: ReactNode;
}) {
  const headingId = `${stage.id}-heading`;
  return (
    <section
      id={stage.id}
      aria-labelledby={headingId}
      className={cn('scroll-mt-20', band && 'bg-[var(--grey-50)]')}
    >
      <Container className={rulePad}>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <h2 id={headingId} className={cn(t.display2, 'text-balance lg:col-span-7')}>
            <TwoTone text={stage.heading} stacked />
          </h2>
          <p className={cn(t.lead, 'max-w-[36ch] lg:col-span-5')}>
            <LeadIn text={stage.body} />
          </p>
        </div>

        <div className="mt-14 lg:mt-20">{children}</div>

        <div className="mt-16 grid gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <h3 className={cn(t.title, ink)}>{STAGE_LABELS.steps}</h3>
            <ol className="mt-6 border-t border-[var(--grey-200)]">
              {stage.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 border-b border-[var(--grey-200)] py-5"
                >
                  <span
                    aria-hidden="true"
                    className={cn(t.body, 'font-medium text-[var(--grey-400)] tabular-nums')}
                  >
                    {i + 1}
                  </span>
                  <p className={t.body}>
                    <span className={cn(ink, 'font-medium')}>{step.title}.</span>{' '}
                    <span className={grey}>{step.detail}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className={cn(t.title, ink)}>{STAGE_LABELS.scope}</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {stage.scope.map((item) => (
                <li
                  key={item}
                  className={cn(
                    'rounded-full border border-[var(--grey-200)] bg-white px-4 py-2 text-[1.0625rem] leading-snug',
                    ink
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
            <p
              className={cn(t.lead, ink, 'mt-10 border-l-[3px] pl-5 text-balance')}
              style={{ borderColor: stage.colour[0] }}
            >
              {stage.meaning}
            </p>
            <div className="mt-10">
              <StageCta stage={stage.id} label={stage.cta} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
