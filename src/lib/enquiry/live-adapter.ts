import type { EnquiryAdapter, EnquirySubmissionResult } from './types';

export const liveEnquiryAdapter: EnquiryAdapter = {
  mode: 'live',
  async submit(payload): Promise<EnquirySubmissionResult> {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return (await response.json()) as EnquirySubmissionResult;
  },
};

