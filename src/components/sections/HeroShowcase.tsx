import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HeroVerticalMarquee } from '@/components/sections/HeroVerticalMarquee';
import { RetailExperienceStrip } from '@/components/sections/RetailExperienceStrip';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_HERO_CONTENT } from '@/content/home';

/**
 * Section 01 — Split Editorial Hero & Moving Up/Down/Up Visual Showcase.
 *
 * Left: Meridio's approved Direction A typography, verbatim brief copy,
 * signature circular-arrow pill CTA, secondary anchor link, and studio-concept
 * attribution on Atelier Ecru.
 * Right: 3-column vertical opposing-direction (Up / Down / Up) moving wall of
 * Meridio studio-concept fashion artefacts with soft top/bottom ecru fades.
 * Bottom: Flag-gated monochrome retail-experience brand marquee leading into
 * Section 02 How We Do It wheel.
 */
export function HeroShowcase() {
  return (
    <SectionBand surface="light" spacing="none" className="relative overflow-x-clip">
      {/* Primary Split Hero on Pure White Canvas (no ambient gradients per DESIGN.md) */}
      <div className="relative pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Column: Sober Editorial Display Copy + Signature Button Pair */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-5">
              <Eyebrow tone="on-light">{HOME_HERO_CONTENT.eyebrow}</Eyebrow>

              <h1 className="text-[clamp(2.5rem,4.1vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-on-light)]">
                <span className="block">You have a collection in mind.</span>
                <span className="mt-1.5 block">
                  Let’s{' '}
                  <span className="font-editorial-italic font-normal">
                    {HOME_HERO_CONTENT.headlineEmphasis}
                  </span>
                </span>
              </h1>

              <p className="text-body-lead max-w-[48ch] text-[var(--text-body)]">
                {HOME_HERO_CONTENT.body}
              </p>

              {/* Primary Near-Black CTA (rounded 12px) + Secondary White Outlined Button */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={HOME_HERO_CONTENT.primaryCta.href}
                  className="group inline-flex min-h-[3.25rem] items-center gap-3 rounded-[var(--radius-panel)] bg-[var(--accent-primary)] py-2.5 pl-6 pr-2.5 text-base font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-hover)]"
                >
                  <span>{HOME_HERO_CONTENT.primaryCta.label}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--text-on-light)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                  </span>
                </Link>

                <ButtonLink
                  href={HOME_HERO_CONTENT.secondaryLink.href}
                  variant="secondary-light"
                  size="lg"
                  className="inline-flex items-center gap-1.5"
                >
                  <span>{HOME_HERO_CONTENT.secondaryLink.label}</span>
                  <ArrowDownRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
                </ButtonLink>
              </div>

            </div>

            {/* Right Column: 3-Column Vertical Up / Down / Up Moving Card Wall */}
            <div className="lg:col-span-6 xl:col-span-7">
              <HeroVerticalMarquee />
            </div>
          </div>
        </Container>
      </div>

      {/* Flag-Gated Retail-Experience Brand Wordmark Marquee (Bottom of Light Hero Canvas) */}
      <RetailExperienceStrip />
    </SectionBand>
  );
}
