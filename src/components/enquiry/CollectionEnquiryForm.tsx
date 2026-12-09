'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FormField, RadioCardGroup, TextArea, TextInput } from '@/components/ui/FormFields';
import {
  ENQUIRY_STAGE_OPTIONS,
  HOME_ENQUIRY_CONTENT,
  type EnquiryStageValue,
} from '@/content/enquiry';
import { liveEnquiryAdapter } from '@/lib/enquiry/live-adapter';
import { createMockEnquiryAdapter } from '@/lib/enquiry/mock-adapter';
import {
  ENQUIRY_BRAND_EVENT,
  ENQUIRY_HELP_EVENT,
  ENQUIRY_SOURCE_EVENT,
  ENQUIRY_STAGE_EVENT,
  isEnquirySource,
  isEnquiryStage,
  type EnquirySource,
} from '@/lib/enquiry/stage-selection';
import type { EnquiryAdapter } from '@/lib/enquiry/types';
import { collectionEnquirySchema } from '@/lib/validation/enquiry-schema';

export interface CollectionEnquiryFormProps {
  readonly defaultStage?: EnquiryStageValue;
  readonly sourcePath?: string;
  /** Optional adapter injection for testing error/retry or Phase 8 Zoho integration. */
  readonly adapter?: EnquiryAdapter;
}

interface FormValues {
  name: string;
  email: string;
  brandOrWebsite: string;
  stage: string;
  helpNeeded: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const defaultMockAdapter = createMockEnquiryAdapter();

export function CollectionEnquiryForm({
  defaultStage,
  sourcePath = '/',
  adapter,
}: CollectionEnquiryFormProps) {
  const activeAdapter =
    adapter ??
    (process.env.NEXT_PUBLIC_ENQUIRY_MODE === 'live' ? liveEnquiryAdapter : defaultMockAdapter);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    brandOrWebsite: '',
    stage: defaultStage ?? '',
    helpNeeded: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [source, setSource] = useState<EnquirySource | undefined>();

  // Synchronous ref guard prevents rapid double-click duplicate submissions
  const submittingRef = useRef(false);

  // A "Talk to us about Grow" button elsewhere on the page pre-selects the stage.
  useEffect(() => {
    const selectStage = (event: Event) => {
      const stage = (event as CustomEvent<unknown>).detail;
      if (!isEnquiryStage(stage)) return;
      setValues((prev) => ({ ...prev, stage }));
      setFieldErrors((prev) => {
        if (!prev.stage) return prev;
        const next = { ...prev };
        delete next.stage;
        return next;
      });
    };
    window.addEventListener(ENQUIRY_STAGE_EVENT, selectStage);
    return () => window.removeEventListener(ENQUIRY_STAGE_EVENT, selectStage);
  }, []);

  // The studio game's "Talk to us about your collection" tags the enquiry as coming from the game.
  useEffect(() => {
    const tagSource = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (isEnquirySource(detail)) setSource(detail);
    };
    window.addEventListener(ENQUIRY_SOURCE_EVENT, tagSource);
    return () => window.removeEventListener(ENQUIRY_SOURCE_EVENT, tagSource);
  }, []);

  // "Your label here" on the Why us page fills in the brand the visitor typed, unless they've
  // already written something else in the field.
  const prefilledBrand = useRef('');
  useEffect(() => {
    const prefillBrand = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (typeof detail !== 'string') return;
      const brand = detail.trim().slice(0, 120);
      if (!brand) return;
      const previous = prefilledBrand.current;
      prefilledBrand.current = brand;
      setValues((prev) => {
        const current = prev.brandOrWebsite.trim();
        if (current && current !== previous) return prev;
        return { ...prev, brandOrWebsite: brand };
      });
    };
    window.addEventListener(ENQUIRY_BRAND_EVENT, prefillBrand);
    return () => window.removeEventListener(ENQUIRY_BRAND_EVENT, prefillBrand);
  }, []);

  // The pricing page's measurements fill in what the visitor needs help with, unless they've
  // already written something else there. Sending new measurements replaces the old ones.
  const prefilledHelp = useRef('');
  useEffect(() => {
    const prefillHelp = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (typeof detail !== 'string') return;
      const help = detail.trim().slice(0, 1000);
      if (!help) return;
      const previous = prefilledHelp.current;
      prefilledHelp.current = help;
      setValues((prev) => {
        const current = prev.helpNeeded.trim();
        if (current && current !== previous) return prev;
        return { ...prev, helpNeeded: help };
      });
      setFieldErrors((prev) => {
        if (!prev.helpNeeded) return prev;
        const next = { ...prev };
        delete next.helpNeeded;
        return next;
      });
    };
    window.addEventListener(ENQUIRY_HELP_EVENT, prefillHelp);
    return () => window.removeEventListener(ENQUIRY_HELP_EVENT, prefillHelp);
  }, []);

  const isSubmitting = submitStatus === 'submitting';

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitStatus === 'error') {
      setSubmitStatus('idle');
      setSubmitError(null);
    }
  };

  const executeSubmit = async () => {
    if (submittingRef.current) return;

    const parsed = collectionEnquirySchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FormValues | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setSubmitError(null);
    setSubmitStatus('submitting');

    try {
      const result = await activeAdapter.submit({
        ...parsed.data,
        sourcePath,
        ...(source ? { source } : {}),
      });

      if (result.ok) {
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
        setSubmitError(result.message || HOME_ENQUIRY_CONTENT.errorMessage);
      }
    } catch {
      setSubmitStatus('error');
      setSubmitError(HOME_ENQUIRY_CONTENT.errorMessage);
    } finally {
      submittingRef.current = false;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void executeSubmit();
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      brandOrWebsite: '',
      stage: defaultStage ?? '',
      helpNeeded: '',
    });
    setFieldErrors({});
    setSubmitError(null);
    setSubmitStatus('idle');
  };

  if (submitStatus === 'success') {
    const isMock = activeAdapter.mode === 'mock';
    return (
      <div
        role="status"
        aria-live="polite"
        data-enquiry-mode={activeAdapter.mode}
        data-enquiry-status="success"
        className="space-y-5 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-light)] p-6 shadow-xl sm:p-8 lg:p-10"
      >
        <div className="flex flex-wrap items-center gap-3">
          <CheckCircle2
            aria-hidden="true"
            strokeWidth={1.75}
            className="h-6 w-6 text-[var(--status-check)]"
          />
          {isMock ? (
            <span className="inline-flex items-center rounded-full border border-[var(--border-light)] bg-[var(--surface-sand)] px-3 py-0.5 font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
              {HOME_ENQUIRY_CONTENT.mockDisclosure.successBadge}
            </span>
          ) : null}
        </div>

        <div className="space-y-3">
          <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.015em] text-[var(--text-on-light)]">
            {isMock
              ? HOME_ENQUIRY_CONTENT.mockDisclosure.successHeading
              : HOME_ENQUIRY_CONTENT.liveSuccess.heading}
          </h3>
          <p className="max-w-[52ch] text-base leading-[1.65] text-[var(--text-on-light-muted)]">
            {isMock
              ? HOME_ENQUIRY_CONTENT.mockDisclosure.successBody
              : HOME_ENQUIRY_CONTENT.liveSuccess.body}
          </p>
        </div>

        {isMock ? (
          <div className="pt-2">
            <Button variant="outline-light" size="md" onClick={handleReset}>
              <RotateCcw aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
              <span>{HOME_ENQUIRY_CONTENT.mockDisclosure.resetLabel}</span>
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      data-enquiry-mode={activeAdapter.mode}
      aria-label="Collection enquiry form"
      className="space-y-6 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-light)] p-6 shadow-xl sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-light)] pb-5">
        <div className="space-y-1">
          <p className="text-xl font-medium tracking-[-0.015em] text-[var(--text-on-light)] sm:text-2xl">
            Let’s talk
            <span className="font-editorial-italic text-[var(--accent-text-on-light)]">.</span>
          </p>
          <p className="text-xs text-[var(--text-on-light-muted)]">
            Leave us a brief note about your collection — we’ll reply by email.
          </p>
        </div>
        {activeAdapter.mode === 'mock' ? (
          <span className="inline-flex items-center rounded-full border border-[var(--border-light)] bg-[var(--surface-sand)] px-2.5 py-0.5 font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
            {HOME_ENQUIRY_CONTENT.mockDisclosure.badge}
          </span>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-name"
          label={HOME_ENQUIRY_CONTENT.fields.name.label}
          error={fieldErrors.name}
        >
          <TextInput
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder={HOME_ENQUIRY_CONTENT.fields.name.placeholder}
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
        </FormField>

        <FormField
          id="enquiry-email"
          label={HOME_ENQUIRY_CONTENT.fields.email.label}
          error={fieldErrors.email}
        >
          <TextInput
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder={HOME_ENQUIRY_CONTENT.fields.email.placeholder}
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
        </FormField>
      </div>

      <FormField
        id="enquiry-brand"
        label={HOME_ENQUIRY_CONTENT.fields.brandOrWebsite.label}
        optional
        error={fieldErrors.brandOrWebsite}
      >
        <TextInput
          id="enquiry-brand"
          name="brandOrWebsite"
          type="text"
          autoComplete="organization"
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.brandOrWebsite)}
          placeholder={HOME_ENQUIRY_CONTENT.fields.brandOrWebsite.placeholder}
          value={values.brandOrWebsite}
          onChange={(e) => updateField('brandOrWebsite', e.target.value)}
        />
      </FormField>

      <RadioCardGroup
        name="enquiry-stage"
        legend={HOME_ENQUIRY_CONTENT.fields.stage.label}
        options={ENQUIRY_STAGE_OPTIONS}
        value={values.stage}
        onChange={(nextStage) => updateField('stage', nextStage)}
        disabled={isSubmitting}
        error={fieldErrors.stage}
      />

      <FormField
        id="enquiry-help"
        label={HOME_ENQUIRY_CONTENT.fields.helpNeeded.label}
        error={fieldErrors.helpNeeded}
      >
        <TextArea
          id="enquiry-help"
          name="helpNeeded"
          required
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.helpNeeded)}
          placeholder={HOME_ENQUIRY_CONTENT.fields.helpNeeded.placeholder}
          value={values.helpNeeded}
          onChange={(e) => updateField('helpNeeded', e.target.value)}
        />
      </FormField>

      {/* Submission Failure Alert — Preserves all entered values and offers direct retry */}
      {submitStatus === 'error' && submitError ? (
        <div
          role="alert"
          className="flex flex-col justify-between gap-3 rounded-[var(--radius-artifact)] border border-[var(--status-error)]/30 bg-[var(--status-error-surface)] p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5 text-sm text-[var(--status-error)]">
            <AlertCircle
              aria-hidden="true"
              strokeWidth={1.75}
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>{submitError}</span>
          </div>
          <button
            type="button"
            onClick={() => void executeSubmit()}
            className="inline-flex min-h-[2.25rem] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            Try again
          </button>
        </div>
      ) : null}

      <div className="space-y-4 pt-1">
        <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? HOME_ENQUIRY_CONTENT.submittingLabel : HOME_ENQUIRY_CONTENT.submitLabel}
        </Button>

        <p className="text-xs leading-relaxed text-[var(--text-on-light-muted)]">
          {HOME_ENQUIRY_CONTENT.privacyPrefix}{' '}
          <Link
            href={HOME_ENQUIRY_CONTENT.privacyHref}
            className="font-medium text-[var(--text-on-light)] underline underline-offset-4 hover:text-[var(--accent-text-on-light)]"
          >
            {HOME_ENQUIRY_CONTENT.privacyLinkLabel}
          </Link>
          .
        </p>

        {activeAdapter.mode === 'mock' ? (
          <p className="border-t border-[var(--border-light)] pt-3 font-mono text-[0.6875rem] leading-relaxed text-[var(--text-on-light-muted)]">
            {HOME_ENQUIRY_CONTENT.mockDisclosure.footerNote}
          </p>
        ) : null}
      </div>
    </form>
  );
}

