import { ENQUIRY_STAGE_OPTIONS, type EnquiryStageValue } from '@/content/enquiry';

/**
 * Lets a "Talk to us about Grow" button elsewhere on the page pre-select the stage
 * in the enquiry form without the two components sharing state.
 */
export const ENQUIRY_STAGE_EVENT = 'meridio:select-enquiry-stage';

export function isEnquiryStage(value: unknown): value is EnquiryStageValue {
  return ENQUIRY_STAGE_OPTIONS.some((option) => option.value === value);
}

export function requestEnquiryStage(stage: EnquiryStageValue) {
  window.dispatchEvent(new CustomEvent<EnquiryStageValue>(ENQUIRY_STAGE_EVENT, { detail: stage }));
}
