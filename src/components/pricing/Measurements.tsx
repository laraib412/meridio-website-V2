'use client';

import { useId, useState, type ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useStage } from '@/components/why-us/Stage';
import { grey, ink, LeadIn, t, TwoTone } from '@/components/why-us/type';
import { lit } from '@/components/why-us/room/parts';
import type { EnquiryStageValue } from '@/content/enquiry';
import { MEASUREMENTS, SKILLS, STAGES, type SkillId } from '@/content/pricing';
import { cn } from '@/lib/cn';
import { requestEnquiryHelp, requestEnquiryStage } from '@/lib/enquiry/stage-selection';

const chip =
  'relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-base font-medium transition-colors select-none sm:text-[1.0625rem] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--text-on-light)] border-[var(--grey-300)] bg-white text-[var(--text-on-light)] hover:border-[var(--text-on-light)] has-[:checked]:border-[var(--text-on-light)] has-[:checked]:bg-[var(--text-on-light)] has-[:checked]:text-white';

function Field({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-[var(--grey-200)] pt-6">
      <legend className={cn(ink, 'float-left w-full text-lg font-medium sm:text-xl')}>
        {legend}
      </legend>
      <div className="clear-both flex flex-wrap gap-2 pt-4">{children}</div>
    </fieldset>
  );
}

/** A tailor's tape across the top of the ticket. Unrolls when the section comes into view. */
function Tape() {
  return (
    <div aria-hidden="true" className="tape">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} className="tape-number" style={{ left: `calc(${i} * 3.125rem + 0.2rem)` }}>
          {i + 1}
        </span>
      ))}
    </div>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 border-b border-dotted border-[var(--grey-300)] py-3.5 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <dt className={cn(t.body, grey)}>{term}</dt>
      <dd className={cn(t.body, ink, 'font-medium')}>{children}</dd>
    </div>
  );
}

/**
 * The fee comes down to three measurements: size, skills and pace. Take them here and the
 * ticket fills in. The fee line stays blank on purpose: it's cut once we've seen the brief.
 * Sending it fills in the enquiry form below.
 */
export function Measurements() {
  const ids = useId();
  const [ref, state] = useStage<HTMLDivElement>(0.3);
  const [stage, setStage] = useState<EnquiryStageValue>(MEASUREMENTS.defaults.stage);
  const [size, setSize] = useState<number>(MEASUREMENTS.defaults.size);
  const [skills, setSkills] = useState<SkillId[]>(MEASUREMENTS.defaults.skills);
  const [pace, setPace] = useState<number>(MEASUREMENTS.defaults.pace);

  const stageCopy = STAGES.find((s) => s.id === stage)!;
  const chosen = SKILLS.filter((skill) => skills.includes(skill.id));
  const paceCopy = MEASUREMENTS.pace[pace]!;
  const { ticket } = MEASUREMENTS;

  const summary = MEASUREMENTS.summary({
    stage: stageCopy.name,
    size: MEASUREMENTS.sizes[size]!,
    skills: chosen.map((skill) => skill.label),
    pace: paceCopy.label,
  });

  return (
    <section
      id={MEASUREMENTS.id}
      aria-labelledby="fee-heading"
      className="scroll-mt-20 overflow-x-clip"
    >
      <Container className="py-24 sm:py-28 lg:py-40">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <h2 id="fee-heading" className={cn(t.display2, 'text-balance lg:col-span-7')}>
            <TwoTone text={MEASUREMENTS.heading} stacked />
          </h2>
          <p className={cn(t.lead, 'max-w-[34ch] lg:col-span-5')}>
            <LeadIn text={MEASUREMENTS.body} />
          </p>
        </div>

        <div className="mt-14 grid gap-y-14 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
          <form
            className="space-y-8 lg:col-span-6"
            onSubmit={(event) => event.preventDefault()}
            aria-label={MEASUREMENTS.ticket.title}
          >
            <Field legend={MEASUREMENTS.fields.stage}>
              {STAGES.map((option) => (
                <label key={option.id} className={chip}>
                  <input
                    type="radio"
                    name={`${ids}-stage`}
                    value={option.id}
                    checked={stage === option.id}
                    onChange={() => setStage(option.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full"
                    style={lit(option.colour)}
                  />
                  {option.name}
                </label>
              ))}
            </Field>
            <Field legend={MEASUREMENTS.fields.size}>
              {MEASUREMENTS.sizes.map((option, i) => (
                <label key={option} className={chip}>
                  <input
                    type="radio"
                    name={`${ids}-size`}
                    value={option}
                    checked={size === i}
                    onChange={() => setSize(i)}
                    className="sr-only"
                  />
                  {option}
                </label>
              ))}
            </Field>
            <Field legend={MEASUREMENTS.fields.skills}>
              {SKILLS.map((skill) => (
                <label key={skill.id} className={chip}>
                  <input
                    type="checkbox"
                    name={`${ids}-skills`}
                    value={skill.id}
                    checked={skills.includes(skill.id)}
                    onChange={(event) =>
                      setSkills((prev) =>
                        event.target.checked
                          ? SKILLS.map((s) => s.id).filter(
                              (id) => id === skill.id || prev.includes(id)
                            )
                          : prev.filter((id) => id !== skill.id)
                      )
                    }
                    className="sr-only"
                  />
                  {skill.label}
                </label>
              ))}
            </Field>
            <Field legend={MEASUREMENTS.fields.pace}>
              {MEASUREMENTS.pace.map((option, i) => (
                <label key={option.label} className={chip}>
                  <input
                    type="radio"
                    name={`${ids}-pace`}
                    value={option.label}
                    checked={pace === i}
                    onChange={() => setPace(i)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </Field>
          </form>

          <div ref={ref} data-stage={state} className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <div className="ticket relative rounded-[1.25rem] bg-white px-6 pt-14 pb-7 sm:px-9 sm:pt-16 sm:pb-9">
                <Tape />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className={cn(t.title, ink)}>{ticket.title}</h3>
                  <p className={cn(t.body, grey)}>{ticket.client}</p>
                </div>
                <dl aria-live="polite" className="mt-6 border-t border-[var(--grey-200)]">
                  <Row term={ticket.rows.stage}>
                    <span key={stage} className="room-in inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2.5 rounded-full"
                        style={lit(stageCopy.colour)}
                      />
                      {stageCopy.name}
                    </span>
                  </Row>
                  <Row term={ticket.rows.size}>
                    <span key={size} className="room-in inline-block">
                      {MEASUREMENTS.sizes[size]}
                    </span>
                  </Row>
                  <Row term={ticket.rows.skills}>
                    {chosen.length ? (
                      <span key={skills.join()} className="room-in inline-block">
                        {chosen.map((skill) => skill.label).join(', ')}
                      </span>
                    ) : (
                      <span className="text-[var(--grey-500)]">{ticket.noSkills}</span>
                    )}
                  </Row>
                  <Row term={ticket.rows.pace}>
                    <span key={pace} className="room-in inline-block">
                      {paceCopy.label}
                      {paceCopy.note ? (
                        <span className={cn(grey, 'block font-normal')}>{paceCopy.note}</span>
                      ) : null}
                    </span>
                  </Row>
                  <Row term={ticket.rows.team}>
                    <span key={skills.join()} className="room-in inline-block">
                      {[ticket.lead, ...chosen.map((skill) => skill.role)].join(', ')}
                    </span>
                  </Row>
                  <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                    <dt className={cn(t.body, ink, 'font-medium')}>{ticket.fee}</dt>
                    <dd>
                      <span aria-hidden="true" className="ticket-blank block h-9" />
                      <span className={cn(t.body, ink, 'mt-3 block font-medium')}>
                        {ticket.feeValue}
                      </span>
                      <span className={cn(t.body, grey, 'block')}>{ticket.feeNote}</span>
                    </dd>
                  </div>
                </dl>
                <p
                  className={cn(
                    t.body,
                    grey,
                    'mt-4 border-t border-dashed border-[var(--grey-300)] pt-5'
                  )}
                >
                  {ticket.outside}
                </p>
              </div>
              <ButtonLink
                href="#enquiry"
                size="lg"
                className="mt-8"
                onClick={() => {
                  requestEnquiryStage(stage);
                  requestEnquiryHelp(summary);
                }}
              >
                {MEASUREMENTS.send}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
