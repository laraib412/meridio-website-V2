import type { AccordionEntry } from '@/components/ui/Accordion';

/**
 * Approved Section 14 — 10-Question FAQ (Brief Section 3, 14).
 *
 * Preserved verbatim from docs/Meridio-Website-Content-and-Design-Brief.md.
 * Do not rewrite, shorten, or add unapproved questions.
 */

export const HOME_FAQ_CONTENT = {
  headingFull: 'Let’s clear those up.',
  items: [
    {
      id: 'starting-with-an-idea',
      question: 'I’m starting with an idea. Is that enough?',
      answer:
        'Yes. Bring the references and thoughts you have. We’ll help you work through the customer, range and development decisions needed to move forward.',
    },
    {
      id: 'existing-design-team',
      question: 'We already have a design team. How would you fit in?',
      answer:
        'We agree which parts of the work you want us to take on, then collaborate with your team. You keep your creative direction and approval process.',
    },
    {
      id: 'start-from-beginning',
      question: 'Do I need to start from the beginning?',
      answer:
        'No. We can pick up from your current stage after reviewing the designs, files, samples and decisions already in place.',
    },
    {
      id: 'existing-factory',
      question: 'Can you work with our existing factory?',
      answer:
        'We can discuss that. We’ll review the brief, the factory’s capabilities and how responsibilities would be shared before agreeing the scope.',
    },
    {
      id: 'how-much-does-it-cost',
      question: 'How much does it cost?',
      answer:
        'It depends on the number of styles, development work, sampling needs and level of ongoing support. We’ll talk it through and give you a proposal with the scope, fees and any separate costs clearly set out.',
    },
    {
      id: 'how-long-development-takes',
      question: 'How long does development take?',
      answer:
        'That depends on the styles, materials, sample rounds and production requirements. We’ll build a timeline around your brief and discuss what could affect it.',
    },
    {
      id: 'who-owns-designs',
      question: 'Who owns the designs?',
      answer:
        'Design ownership, file handover and confidentiality are agreed in writing before we start. We’ll also identify any third-party materials or licences involved.',
    },
    {
      id: 'approach-sustainability',
      question: 'How do you approach sustainability?',
      answer:
        'We look at material options and review the evidence behind supplier claims. We’ll explain what has been checked, what remains unverified and the trade-offs involved.',
      link: { label: 'More on our approach', href: '/about#sustainability' },
    },
    {
      id: 'virtual-sampling',
      question: 'Do you use virtual sampling?',
      answer:
        'Where it helps the project, we use virtual samples to review proportions and design details before further physical development. Physical samples still matter for fabric feel, construction and fit approval.',
    },
    {
      id: 'what-happens-after-enquire',
      question: 'What happens after I enquire?',
      answer:
        'We review what you’ve shared, discuss your needs and outline a suitable scope. You can ask questions before deciding whether to move ahead.',
    },
  ] satisfies readonly AccordionEntry[],
} as const;
