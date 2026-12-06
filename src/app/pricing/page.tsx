import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { AccordionList } from '@/components/ui/Accordion';
import { FeeFactorTiles } from '@/components/pricing/FeeFactorTiles';
import { StartingPointCards, type StartingPoint } from '@/components/pricing/StartingPointCards';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'How Meridio scopes its retainer, what support can be included, and how we agree a fee around your work.',
};

const startingPoints: readonly StartingPoint[] = [
  {
    id: 'launch',
    name: 'Launch',
    question: 'Making your first collection?',
    description:
      'You might have references, a few designs or just a clear idea of your customer. We turn that into a workable brief and a clear path to production.',
    bestFor: 'A first range that needs direction, technical detail, samples and a plan for making it.',
  },
  {
    id: 'grow',
    name: 'Grow',
    question: 'Selling, but short on hands?',
    description:
      'Your brand and creative direction stay yours. We see what your team has, where things get stuck, and add the specialist help you’re missing.',
    bestFor: 'An in-house team that needs help with development, sampling or supplier follow-up.',
  },
  {
    id: 'scale',
    name: 'Scale',
    question: 'Too many timelines to juggle?',
    description:
      'When ranges, suppliers and approvals overlap, keeping everyone aligned becomes a job in itself. We take it on.',
    bestFor:
      'Several ranges that need clear ownership, development records and production follow-through.',
  },
];

const scopeFactors = [
  {
    title: 'The size of it',
    description:
      'How many products, how far along they are, and how complex they get.',
  },
  {
    title: 'The skills it takes',
    description:
      'Research, creative, technical, sourcing, production. You only pay for the parts we take on.',
  },
  {
    title: 'The pace it runs at',
    description: 'Your timeline, your priorities, and how closely our team works with yours.',
  },
] as const;

const questions = [
  {
    question: 'Are Launch, Grow and Scale different levels of service?',
    answer:
      'No. They describe where you are, not a ladder of benefits. Market intelligence, design, development, sourcing and production support can be part of the work at any stage. We agree the mix around your brief.',
  },
  {
    question: 'Why a retainer?',
    answer:
      'Collection work rarely moves in a perfectly straight line. A retainer gives us an agreed scope and ongoing working relationship as decisions, samples and suppliers move forward. We define what that relationship covers before work begins.',
  },
  {
    question: 'Is there a fixed price or package?',
    answer:
      'We do not publish one-size-fits-all prices. Once we understand the work, we put together a proposal with the scope and fee so you can decide with the details in front of you.',
  },
  {
    question: 'What about sample, factory or shipping costs?',
    answer:
      'Those costs depend on the choices made for your collection. Your proposal should make clear which costs are part of Meridio’s fee and which need a separate quote or approval.',
  },
  {
    question: 'What if the brief changes?',
    answer:
      'We talk through the change, what it means for the work and whether the agreed scope or fee needs to change before moving ahead.',
  },
] as const;

const sectionHeading =
  'mx-auto max-w-3xl text-center text-3xl leading-[1.12] font-medium tracking-[-0.04em] text-[var(--text-on-light)] sm:text-5xl';

export default function PricingPage() {
  return (
    <>
      <SectionBand surface="light" spacing="default" hairlineBottom>
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <Eyebrow>PRICING & SCOPE</Eyebrow>
            <h1 className="max-w-[20ch] text-3xl leading-[1.12] font-medium tracking-[-0.04em] text-[var(--text-on-light)] sm:text-5xl">
              Priced for the brand you are.
            </h1>
            <p className="text-body-lead max-w-[65ch] text-[var(--text-body)]">
              Launch, Grow and Scale are three retainers built for three kinds of brands: new,
              growing and running several lines. None is a cut-down version of another. Inside
              each, the work, the people and the fee are shaped around your brief.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="#pricing-starting-points" variant="primary" size="lg">
                Find your starting point <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="#enquiry" variant="secondary-light" size="lg">
                Talk to us <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </SectionBand>

      <SectionBand id="pricing-starting-points" surface="light" spacing="default" hairlineBottom className="scroll-mt-20">
        <Container className="space-y-10">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <Eyebrow>START WHERE YOU ARE</Eyebrow>
            <h2 className={sectionHeading}>
              Which situation sounds like yours?
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              You don’t have to fit neatly into one box. These are useful ways to start a
              conversation, not fixed bundles of work.
            </p>
          </div>
          <StartingPointCards points={startingPoints} />
        </Container>
      </SectionBand>

      <SectionBand surface="light" spacing="default" hairlineBottom>
        <Container className="space-y-10">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <Eyebrow>HOW YOUR FEE IS SET</Eyebrow>
            <h2 className={sectionHeading}>
              Three things set your fee.
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              Your retainer is the starting point. These decide the final number, and we agree it
              with you before anything starts.
            </p>
          </div>
          <FeeFactorTiles factors={scopeFactors} />
        </Container>
      </SectionBand>

      <SectionBand surface="dark" spacing="default" hairlineBottom>
        <Container className="max-w-5xl space-y-12">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <Eyebrow tone="on-dark">FROM HELLO TO A PROPOSAL</Eyebrow>
            <h2 className="mx-auto max-w-3xl text-center text-3xl leading-[1.12] font-medium tracking-[-0.04em] text-white sm:text-5xl">
              Three steps. No guesswork.
            </h2>
          </div>
          <ol className="border-t border-white/20">
            {[
              {
                title: 'You tell us what you’re making',
                detail:
                  'One idea, a range that needs work, or several collections already moving. Start wherever you are.',
              },
              {
                title: 'We dig into it',
                detail:
                  'What’s already in place, what’s stuck, and which skills would actually help. Then we tell you straight.',
              },
              {
                title: 'You get a clear proposal',
                detail:
                  'The work, who does what, the fee, and anything extra that needs your OK first. No surprises.',
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="grid gap-3 border-b border-white/20 py-6 sm:grid-cols-[4rem_minmax(0,0.85fr)_minmax(0,1.5fr)] sm:gap-8"
              >
                <span className="text-lg font-medium text-white/80">
                  0{index + 1}
                </span>
                <h3 className="text-lg leading-snug font-semibold text-white sm:text-xl">
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </SectionBand>

      <SectionBand surface="light" spacing="default">
        <Container className="max-w-4xl space-y-10 lg:space-y-14">
          <MotionReveal>
            <h2 className={sectionHeading}>
              The things you should know before saying yes.
            </h2>
          </MotionReveal>
          <AccordionList
            items={questions.map((item, index) => ({ id: `pricing-question-${index + 1}`, ...item }))}
            tone="on-light"
            type="single"
          />
        </Container>
      </SectionBand>

      <EnquirySection sourcePath="/pricing" />
    </>
  );
}
