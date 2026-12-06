/**
 * Cards in the Challenge card sphere are decorative artwork: hidden from assistive tech
 * (aria-hidden) and faded on purpose as they turn away. WCAG 1.4.3 exempts text that is
 * pure decoration, so accessibility scans skip the card art. The sphere's own focusable,
 * labelled container is still scanned.
 */
export const DECORATIVE_CARD_ART = '.csph-c';
