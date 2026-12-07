import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { CollectionEnquiryForm } from '@/components/enquiry/CollectionEnquiryForm';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { HOME_ENQUIRY_CONTENT } from '@/content/enquiry';
import { MERIDIO_FLAGS } from '@/content/flags';
import { createMockEnquiryAdapter } from '@/lib/enquiry/mock-adapter';
import { requestEnquiryBrand, requestEnquirySource } from '@/lib/enquiry/stage-selection';
import type { EnquiryAdapter, EnquirySubmissionPayload } from '@/lib/enquiry/types';

function fillValidEnquiry(options?: { includeBrand?: boolean }) {
  fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Amara Patel' } });
  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'amara@atelierstudio.co' },
  });
  if (options?.includeBrand) {
    fireEvent.change(screen.getByLabelText(/Brand name or website/i), {
      target: { value: 'Atelier Studio' },
    });
  }
  fireEvent.click(screen.getByLabelText('Planning my first collection'));
  fireEvent.change(screen.getByLabelText('What would you like help with?'), {
    target: {
      value: 'Developing a 12-style tailored outerwear and knitwear capsule for Autumn.',
    },
  });
}

describe('Phase 3 Batch 3.4 — Section 15 Collection Enquiry Form & Mock Adapter', () => {
  it('keeps ZOHO_LIVE_ENABLED false, omits production-country field, and discloses mock simulation', () => {
    expect(MERIDIO_FLAGS.ZOHO_LIVE_ENABLED).toBe(false);

    const { container } = render(<EnquirySection />);

    expect(screen.getByText('LET’S TALK ABOUT YOUR COLLECTION')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'What are you working on?' })
    ).toBeInTheDocument();
    expect(container.querySelector('[data-enquiry-mode="mock"]')).toBeInTheDocument();
    expect(screen.getByText(HOME_ENQUIRY_CONTENT.mockDisclosure.badge)).toBeInTheDocument();
    expect(screen.getByText(HOME_ENQUIRY_CONTENT.mockDisclosure.footerNote)).toBeInTheDocument();

    // Strictly no production-country field
    expect(screen.queryByLabelText(/country/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy'
    );
  });

  it('validates required fields and email format while preserving entered values', () => {
    render(<CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 0 })} />);

    // Enter invalid email and short message, leave name & stage empty
    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'not-an-email' },
    });
    fireEvent.change(screen.getByLabelText('What would you like help with?'), {
      target: { value: 'Too short' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send my enquiry' }));

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Please select where your brand is right now.')).toBeInTheDocument();
    expect(
      screen.getByText('Please share a brief note about what you would like help with.')
    ).toBeInTheDocument();

    // Values remain preserved
    expect(screen.getByLabelText('Email address')).toHaveValue('not-an-email');
    expect(screen.getByLabelText('What would you like help with?')).toHaveValue('Too short');
  });

  it('submits cleanly with optional brand omitted, makes zero external fetch calls, and never falsely claims Meridio received the enquiry', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    render(<CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 10 })} />);

    fillValidEnquiry({ includeBrand: false });
    fireEvent.click(screen.getByRole('button', { name: 'Send my enquiry' }));

    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: HOME_ENQUIRY_CONTENT.mockDisclosure.successHeading,
        })
      ).toBeInTheDocument();
    });

    // Honest mock completion: must NOT claim real production receipt
    expect(screen.queryByText('Your enquiry is in.')).not.toBeInTheDocument();
    expect(
      screen.getByText(/no enquiry has been transmitted to Meridio or stored in Zoho/i)
    ).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    // Reset returns to clean form
    fireEvent.click(screen.getByRole('button', { name: /Reset preview form/i }));
    expect(screen.getByLabelText('Your name')).toHaveValue('');

    fetchSpy.mockRestore();
  });

  it('preserves all entered values on failed submission and recovers via Try again retry', async () => {
    let attempts = 0;
    const flakyAdapter = createMockEnquiryAdapter({
      delayMs: 0,
      shouldFail: () => {
        attempts += 1;
        return attempts === 1;
      },
    });

    render(<CollectionEnquiryForm adapter={flakyAdapter} />);

    fillValidEnquiry({ includeBrand: true });
    fireEvent.click(screen.getByRole('button', { name: 'Send my enquiry' }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Your enquiry couldn’t be sent. Please try again.'
      );
    });

    // All 5 entered field values remain intact after submission failure
    expect(screen.getByLabelText('Your name')).toHaveValue('Amara Patel');
    expect(screen.getByLabelText('Email address')).toHaveValue('amara@atelierstudio.co');
    expect(screen.getByLabelText(/Brand name or website/i)).toHaveValue('Atelier Studio');
    expect(screen.getByLabelText('Planning my first collection')).toBeChecked();
    expect(screen.getByLabelText('What would you like help with?')).toHaveValue(
      'Developing a 12-style tailored outerwear and knitwear capsule for Autumn.'
    );

    // Retry succeeds cleanly
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: HOME_ENQUIRY_CONTENT.mockDisclosure.successHeading,
        })
      ).toBeInTheDocument();
    });
    expect(attempts).toBe(2);
  });

  it('prevents accidental duplicate submissions while a submission is already in flight', async () => {
    let resolvePending: (() => void) | undefined;
    const submitSpy = vi.fn(
      () =>
        new Promise<{ ok: true; mode: 'mock'; referenceId: string }>((resolve) => {
          resolvePending = () => resolve({ ok: true, mode: 'mock', referenceId: 'mock-1' });
        })
    );

    const slowAdapter: EnquiryAdapter = {
      mode: 'mock',
      submit: submitSpy,
    };

    render(<CollectionEnquiryForm adapter={slowAdapter} />);
    fillValidEnquiry();

    const form = screen.getByRole('form', { name: 'Collection enquiry form' });
    fireEvent.submit(form);
    fireEvent.submit(form);
    fireEvent.submit(form);

    expect(submitSpy).toHaveBeenCalledTimes(1);

    resolvePending?.();
    await waitFor(() => {
      expect(
        screen.getByText(HOME_ENQUIRY_CONTENT.mockDisclosure.successHeading)
      ).toBeInTheDocument();
    });
  });

  it('tags an enquiry that came from the studio game, and leaves others untagged', async () => {
    const payloads: EnquirySubmissionPayload[] = [];
    const recordingAdapter: EnquiryAdapter = {
      mode: 'mock',
      submit: async (payload) => {
        payloads.push(payload);
        return { ok: true, mode: 'mock', referenceId: 'TEST-1' };
      },
    };

    const { unmount } = render(<CollectionEnquiryForm adapter={recordingAdapter} />);
    fillValidEnquiry();
    fireEvent.click(screen.getByRole('button', { name: 'Send my enquiry' }));
    await waitFor(() => expect(payloads).toHaveLength(1));
    expect(payloads[0]).not.toHaveProperty('source');
    unmount();

    render(<CollectionEnquiryForm adapter={recordingAdapter} />);
    act(() => requestEnquirySource('studio-game'));
    fillValidEnquiry();
    fireEvent.click(screen.getByRole('button', { name: 'Send my enquiry' }));
    await waitFor(() => expect(payloads).toHaveLength(2));
    expect(payloads[1]).toMatchObject({ source: 'studio-game', sourcePath: '/' });
  });

  it('fills the brand from “Your label here”, but never over a brand the visitor typed', () => {
    const { unmount } = render(
      <CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 0 })} />
    );
    const brand = () => screen.getByLabelText(/Brand name or website/i) as HTMLInputElement;

    act(() => requestEnquiryBrand('  Atelier Nord  '));
    expect(brand().value).toBe('Atelier Nord');

    // A second name from the label replaces the first, since the visitor hasn't touched it.
    act(() => requestEnquiryBrand('Atelier Sud'));
    expect(brand().value).toBe('Atelier Sud');

    fireEvent.change(brand(), { target: { value: 'atelier-studio.co' } });
    act(() => requestEnquiryBrand('Atelier Nord'));
    expect(brand().value).toBe('atelier-studio.co');

    act(() => requestEnquiryBrand('   '));
    expect(brand().value).toBe('atelier-studio.co');
    unmount();
  });
});
