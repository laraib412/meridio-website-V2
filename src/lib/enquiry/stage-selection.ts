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

/** Where a visitor came from when a button elsewhere on the page sent them to the form. */
export type EnquirySource = 'studio-game';

/**
 * Lets a button elsewhere on the page (the studio game's "Talk to us about your collection")
 * tag the enquiry with where it came from.
 */
export const ENQUIRY_SOURCE_EVENT = 'meridio:set-enquiry-source';

export function isEnquirySource(value: unknown): value is EnquirySource {
  return value === 'studio-game';
}

export function requestEnquirySource(source: EnquirySource) {
  window.dispatchEvent(new CustomEvent<EnquirySource>(ENQUIRY_SOURCE_EVENT, { detail: source }));
}

/**
 * Lets the Why us page's "Your label here" carry the brand name a visitor typed into the
 * enquiry form's brand field.
 */
export const ENQUIRY_BRAND_EVENT = 'meridio:prefill-enquiry-brand';

export function requestEnquiryBrand(brand: string) {
  window.dispatchEvent(new CustomEvent<string>(ENQUIRY_BRAND_EVENT, { detail: brand }));
}

/**
 * Lets the pricing page's measurements fill in "What would you like help with?", unless the
 * visitor has already written something of their own there.
 */
export const ENQUIRY_HELP_EVENT = 'meridio:prefill-enquiry-help';

export function requestEnquiryHelp(text: string) {
  window.dispatchEvent(new CustomEvent<string>(ENQUIRY_HELP_EVENT, { detail: text }));
}
