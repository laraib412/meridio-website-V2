import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { CollectionEnquiryForm } from '@/components/enquiry/CollectionEnquiryForm';
import { CalInlineScheduler } from '@/components/enquiry/CalInlineScheduler';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_ENQUIRY_CONTENT, type EnquiryStageValue } from '@/content/enquiry';
import type { EnquiryAdapter } from '@/lib/enquiry/types';
import { cn } from '@/lib/cn';
import { grey, ink, t } from '@/components/why-us/type';

export interface EnquirySectionProps {
  readonly defaultStage?: EnquiryStageValue;
  readonly sourcePath?: string;
  readonly adapter?: EnquiryAdapter;
  /** `h1` when the section is the whole page (/contact); `h2` everywhere else. */
  readonly headingLevel?: 'h1' | 'h2';
  /**
   * `studio` is the new direction, piloted on Why us: white, big plain type, no backdrop.
   * `atelier` is the dark version the other pages still use.
   */
  readonly appearance?: 'atelier' | 'studio';
}

/** Deterministic ambient light orbs (avoids Math.random SSR hydration mismatches). */
const ATELIER_AMBIENT_ORBS = [
  { left: '8%', top: '76%', size: 18, duration: '14s', delay: '0s', driftX: '18px' },
  { left: '16%', top: '88%', size: 12, duration: '18s', delay: '2.4s', driftX: '-14px' },
  { left: '24%', top: '66%', size: 24, duration: '16s', delay: '1.1s', driftX: '22px' },
  { left: '34%', top: '82%', size: 14, duration: '19s', delay: '4.2s', driftX: '-16px' },
  { left: '42%', top: '72%', size: 20, duration: '15s', delay: '3.0s', driftX: '12px' },
  { left: '53%', top: '90%', size: 15, duration: '17s', delay: '1.8s', driftX: '-20px' },
  { left: '64%', top: '78%', size: 22, duration: '20s', delay: '5.1s', driftX: '16px' },
  { left: '74%', top: '86%', size: 13, duration: '15s', delay: '0.7s', driftX: '-12px' },
  { left: '84%', top: '74%', size: 19, duration: '18s', delay: '3.6s', driftX: '20px' },
  { left: '92%', top: '84%', size: 14, duration: '16s', delay: '2.1s', driftX: '-18px' },
] as const;

/**
 * Section 15 — Atmospheric Direction-A Collection Enquiry.
 *
 * Adapts the full-bleed backdrop + floating ambient particles + bottom-anchored
 * monumental editorial headline + elevated glass form card layout strictly into
 * Meridio's Direction A Deep Ink Charcoal / Warm Umber / Kiln Terracotta /
 * Pure Cotton color grading and 5-field CollectionEnquiryForm contract.
 */
export function EnquirySection({
  defaultStage,
  sourcePath = '/',
  adapter,
  headingLevel = 'h2',
  appearance = 'atelier',
}: EnquirySectionProps) {
  const Heading = headingLevel;
  if (appearance === 'studio') {
    return (
      <section
        id="enquiry"
        aria-labelledby="enquiry-heading"
        className="scroll-mt-20 border-t border-[var(--stone-200)]"
      >
        <Container className="grid gap-y-12 py-20 lg:grid-cols-12 lg:gap-x-12 lg:py-32">
          <div className="lg:col-span-5">
            <Heading id="enquiry-heading" className={cn(t.display2, 'text-balance')}>
              <span className={ink}>{HOME_ENQUIRY_CONTENT.headingStem}</span>{' '}
              <span className="text-[var(--stone-500)]">
                {HOME_ENQUIRY_CONTENT.headingEmphasis}
              </span>
            </Heading>
            <p className={cn(t.lead, grey, 'mt-8 max-w-[34ch]')}>{HOME_ENQUIRY_CONTENT.body}</p>
            <ul className="mt-10 border-t border-[var(--stone-200)]">
              {HOME_ENQUIRY_CONTENT.reassurancePoints.map((point) => (
                <li
                  key={point}
                  className={cn(t.body, grey, 'border-b border-[var(--stone-200)] py-4')}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <CollectionEnquiryForm
              defaultStage={defaultStage}
              sourcePath={sourcePath}
              adapter={adapter}
            />
          </div>
          <div className="border-t border-[var(--stone-200)] pt-12 lg:col-span-12 lg:mt-8">
            <h3 className={cn(t.title, ink, 'text-center')}>Or book a 15-minute call.</h3>
            <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[1.75rem] bg-[var(--stone-50)]">
              <CalInlineScheduler />
            </div>
          </div>
        </Container>
      </section>
    );
  }
  return (
    <SectionBand
      id="enquiry"
      surface="dark"
      spacing="default"
      hairlineTop
      aria-labelledby="enquiry-heading"
      className="relative overflow-hidden"
    >
      {/* Full-Bleed Color-Graded Atelier Draping Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/concepts/hero-studio-draping.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35 saturate-[0.75]"
        />
        {/* Deep Navy (#181d26) + Subtle Signature Coral (#aa2d00) Color Grade */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#181d26]/94 via-[#1d1f25]/88 to-[#2a1914]/84" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(170,45,0,0.22)_0%,rgba(24,29,38,0)_58%)]" />

        {/* Subtle Floating Atelier Ambient Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          {ATELIER_AMBIENT_ORBS.map((orb, idx) => (
            <span
              key={idx}
              className="meridio-atelier-orb absolute rounded-full bg-[var(--accent-tint)]/30 blur-[1px]"
              style={
                {
                  left: orb.left,
                  top: orb.top,
                  width: `${orb.size}px`,
                  height: `${orb.size}px`,
                  '--orb-duration': orb.duration,
                  '--orb-delay': orb.delay,
                  '--orb-drift-x': orb.driftX,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* Main Split Content Overlay */}
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Bottom-Anchored Monumental Editorial Invitation */}
          <MotionReveal className="flex flex-col justify-between gap-10 lg:col-span-5 lg:py-4">
            <div>
              <Eyebrow tone="on-dark">{HOME_ENQUIRY_CONTENT.eyebrow}</Eyebrow>
            </div>

            <div className="space-y-6">
              <Heading
                id="enquiry-heading"
                className="text-[clamp(2.375rem,4.3vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[var(--text-on-dark)]"
              >
                {HOME_ENQUIRY_CONTENT.headingStem}{' '}
                <span className="font-editorial-italic font-normal text-[var(--accent-tint)]">
                  {HOME_ENQUIRY_CONTENT.headingEmphasis}
                </span>
              </Heading>

              <p className="text-body-lead max-w-[42ch] text-[var(--text-on-dark-muted)]">
                {HOME_ENQUIRY_CONTENT.body}
              </p>

              <ul className="space-y-3 border-t border-[var(--border-dark)] pt-6">
                {HOME_ENQUIRY_CONTENT.reassurancePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-on-dark-muted)]"
                  >
                    <Check
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-on-dark-text)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          {/* Right Column: Elevated Translucent Atelier Glass Form Card */}
          <div className="lg:col-span-7">
            <CollectionEnquiryForm
              defaultStage={defaultStage}
              sourcePath={sourcePath}
              adapter={adapter}
            />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl border-t border-white/20 pt-12 sm:mt-20">
          <h3 className="text-center text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.025em] text-[var(--text-on-dark)]">
            Or book a 15-minute call.
          </h3>
          <div className="mt-8 overflow-hidden rounded-2xl bg-white text-[#181d26]">
            <CalInlineScheduler />
          </div>
        </div>
      </Container>
    </SectionBand>
  );
}
