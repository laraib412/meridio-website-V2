'use client';

import { useId, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_YOUR_LABEL } from '@/content/why-us';
import { requestEnquiryBrand } from '@/lib/enquiry/stage-selection';
import { LabelTag } from './LabelTag';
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
      className="scroll-mt-20 overflow-hidden bg-[var(--surface-sand)] pb-28 pt-24 sm:pb-36 sm:pt-32"
    >
      <Container className="flex flex-col items-center text-center">
        <LabelTag tone="on-sand">{content.tag}</LabelTag>
        <motion.h2
          id="your-label-heading"
          className="mt-7 text-balance text-[clamp(2.15rem,4.2vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[var(--text-on-light)]"
          {...rise(0)}
        >
          {content.heading}
        </motion.h2>
        <motion.p
          className="mt-6 text-balance text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-[var(--text-body)]"
          {...rise(0.08)}
        >
          {content.body}
        </motion.p>

        <div className="mt-16 flex w-full justify-center sm:mt-20">
          <WovenLabel
            name={brand.trim()}
            emptyName={content.emptyName}
            line={content.labelLine}
            tone="ecru"
            weaveLetters
          />
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-20 flex w-full max-w-[34rem] flex-col gap-3 sm:mt-24 sm:flex-row"
        >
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
            className="h-12 w-full min-w-0 rounded-[var(--radius-panel)] border border-[rgba(24,29,38,0.16)] bg-white px-4 text-base text-[var(--text-on-light)] placeholder:text-[#8a8f98] focus:border-[var(--text-on-light)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--info-border)] sm:w-auto sm:flex-1"
          />
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-panel)] bg-[var(--accent-primary)] px-6 text-base font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            {content.cta}
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </Container>
    </section>
  );
}
