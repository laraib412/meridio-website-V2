'use client';

import { useId, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { TextRevealMask } from '@/components/ui/text-reveal-mask';
import { WHY_US_YOUR_LABEL } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { requestEnquiryBrand } from '@/lib/enquiry/stage-selection';
import { SectionMarker, WHY_US_H2, WHY_US_LEAD } from './SectionMarker';
import { useRise } from './shared';
import { WovenLabel } from './WovenLabel';

function headerHeight() {
  return document.querySelector('header')?.getBoundingClientRect().height ?? 64;
}

/** The close: the visitor types their brand, sees it woven into a label, and takes it into the form. */
export function YourLabelSection() {
  const rise = useRise();
  const inputId = useId();
  const content = WHY_US_YOUR_LABEL;
  const [brand, setBrand] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (brand.trim()) requestEnquiryBrand(brand);
    const enquiry = document.getElementById('enquiry');
    if (!enquiry) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: enquiry.getBoundingClientRect().top + window.scrollY - headerHeight(),
      behavior: reduce ? 'auto' : 'smooth',
    });
    enquiry.querySelector<HTMLElement>('input, textarea, select')?.focus({ preventScroll: true });
  }

  return (
    <section
      id={content.id}
      aria-labelledby="your-label-heading"
      className="scroll-mt-20 overflow-hidden bg-[var(--surface-sand)] py-24 sm:py-32"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionMarker>{content.marker}</SectionMarker>
          <TextRevealMask
            as="h2"
            id="your-label-heading"
            text={content.heading}
            className={cn(WHY_US_H2, 'mt-7')}
          />
          <motion.p className={cn(WHY_US_LEAD, 'mt-6')} {...rise(0.08)}>
            {content.body}
          </motion.p>

          <form onSubmit={handleSubmit} className="mt-10 flex max-w-[28rem] flex-col gap-3">
            <label htmlFor={inputId} className="sr-only">
              {content.inputLabel}
            </label>
            <input
              id={inputId}
              type="text"
              value={brand}
              maxLength={content.maxLength}
              autoComplete="organization"
              placeholder={content.inputLabel}
              onChange={(event) => setBrand(event.target.value)}
              className="h-13 w-full rounded-[var(--radius-panel)] border border-[rgba(24,29,38,0.14)] bg-white px-4 text-[1.0625rem] text-[var(--text-on-light)] shadow-[0_1px_2px_rgba(24,29,38,0.04)] placeholder:text-[#8a8f98] focus:border-[var(--text-on-light)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--info-border)]"
            />
            <button
              type="submit"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-[var(--radius-panel)] bg-[var(--accent-primary)] px-6 text-[1.0625rem] font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--info-border)]"
            >
              {content.cta}
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        </div>

        <div className="flex justify-center lg:col-span-7">
          <WovenLabel
            name={brand.trim()}
            emptyName={content.emptyName}
            line={content.labelLine}
            tone="ecru"
            weaveLetters
          />
        </div>
      </Container>
    </section>
  );
}
