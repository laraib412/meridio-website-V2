import type { EnquirySource } from '@/lib/enquiry/stage-selection';
import type { ValidatedCollectionEnquiry } from '@/lib/validation/enquiry-schema';

/**
 * Replaceable Enquiry Submission Boundary.
 *
 * Phases 3–7 use MockEnquiryAdapter (strictly local, zero external calls).
 * Phase 8 swaps in a server-side ZohoEnquiryAdapter behind /api/enquiry
 * without modifying the CollectionEnquiryForm UI or validation layer.
 */

export interface EnquirySubmissionPayload extends ValidatedCollectionEnquiry {
  readonly sourcePath: string;
  /** Set when a button on the page sent the visitor to the form, e.g. the studio game. */
  readonly source?: EnquirySource;
}

export type EnquirySubmissionResult =
  | {
      readonly ok: true;
      readonly mode: 'mock' | 'live';
      readonly referenceId: string;
    }
  | {
      readonly ok: false;
      readonly mode: 'mock' | 'live';
      readonly code: 'VALIDATION_ERROR' | 'SUBMISSION_FAILED';
      readonly message: string;
    };

export interface EnquiryAdapter {
  readonly mode: 'mock' | 'live';
  submit(payload: EnquirySubmissionPayload): Promise<EnquirySubmissionResult>;
}
