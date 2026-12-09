import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import ContactPage from '@/app/contact/page';
import PricingPage from '@/app/pricing/page';
import { CollectionEnquiryForm } from '@/components/enquiry/CollectionEnquiryForm';
import {
  EVERY_STAGE,
  GROW_WEEK,
  LAUNCH_JARGON,
  MEASUREMENTS,
  PRICING_CLOSE,
  PRICING_QUESTIONS,
  SCALE_WEEK,
  STAGES,
} from '@/content/pricing';
import { requestEnquiryHelp, requestEnquiryStage } from '@/lib/enquiry/stage-selection';
import { createMockEnquiryAdapter } from '@/lib/enquiry/mock-adapter';

vi.mock('next/navigation', () => ({
  usePathname: () => '/pricing',
  useRouter: () => ({ push: vi.fn() }),
}));

/** With reduced motion every piece renders in its finished, usable state. */
const realMatchMedia = window.matchMedia;
beforeEach(() => {
  window.matchMedia = ((query: string) => ({
    ...realMatchMedia(query),
    matches: query.includes('prefers-reduced-motion'),
  })) as typeof window.matchMedia;
});
afterEach(() => {
  window.matchMedia = realMatchMedia;
});

const STAGE_LABEL = {
  launch: 'Planning my first collection',
  grow: 'Growing an existing brand',
  scale: 'Managing more collections or production',
} as const;

describe('Enquiry hand-off', () => {
  it('selects the requested stage in the enquiry form and ignores unknown stages', () => {
    render(<CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 0 })} />);

    act(() => requestEnquiryStage('grow'));
    expect(screen.getByLabelText(STAGE_LABEL.grow)).toBeChecked();

    act(() => {
      window.dispatchEvent(
        new CustomEvent('meridio:select-enquiry-stage', { detail: 'enterprise' })
      );
    });
    expect(screen.getByLabelText(STAGE_LABEL.grow)).toBeChecked();
  });

  it('fills in the help field, but never over something the visitor wrote', () => {
    render(<CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 0 })} />);
    const help = screen.getByLabelText('What would you like help with?');

    act(() => requestEnquiryHelp('My measurements. Stage: Launch.'));
    expect(help).toHaveValue('My measurements. Stage: Launch.');

    // Sending new measurements replaces the old ones.
    act(() => requestEnquiryHelp('My measurements. Stage: Grow.'));
    expect(help).toHaveValue('My measurements. Stage: Grow.');

    fireEvent.change(help, { target: { value: 'Six jackets for a spring drop.' } });
    act(() => requestEnquiryHelp('My measurements. Stage: Scale.'));
    expect(help).toHaveValue('Six jackets for a spring drop.');
  });
});

describe('Pricing: made to measure', () => {
  it('opens with “Made to measure.” and three equal doors to the starting points', () => {
    render(<PricingPage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Made to measure.');

    const doors = within(screen.getByRole('list', { name: 'Where are you right now?' }));
    for (const stage of STAGES) {
      expect(doors.getByRole('link', { name: new RegExp(stage.question) })).toHaveAttribute(
        'href',
        `#${stage.id}`
      );
    }
  });

  it('runs the starting points, what every stage gets, the fee, questions, the close and the form', () => {
    const { container } = render(<PricingPage />);

    const ids = Array.from(container.querySelectorAll('section[id]')).map((s) => s.id);
    expect(ids).toEqual([
      ...STAGES.map((stage) => stage.id),
      EVERY_STAGE.id,
      MEASUREMENTS.id,
      PRICING_QUESTIONS.id,
      PRICING_CLOSE.id,
      'enquiry',
    ]);
    // Footer stage links and the /launch, /grow and /scale redirects land on these.
    expect(ids.slice(0, 3)).toEqual(['launch', 'grow', 'scale']);
  });

  it('gives every starting point the same parts, and a way in that picks it in the form', () => {
    render(<PricingPage />);

    for (const stage of STAGES) {
      const section = within(document.getElementById(stage.id)!);
      expect(section.getByRole('heading', { level: 2, name: stage.heading })).toBeInTheDocument();
      for (const step of stage.steps) expect(section.getByText(step.detail)).toBeInTheDocument();
      for (const item of stage.scope) {
        expect(section.getAllByText(item).some((el) => el.tagName === 'LI')).toBe(true);
      }
      expect(section.getByText(stage.meaning)).toBeInTheDocument();
      expect(section.getByRole('link', { name: stage.cta })).toHaveAttribute('href', '#enquiry');
    }

    fireEvent.click(screen.getByRole('link', { name: 'Talk to us about Scale' }));
    expect(screen.getByLabelText(STAGE_LABEL.scale)).toBeChecked();
  });

  it('never publishes a fee', () => {
    const { container } = render(<PricingPage />);
    expect(container.textContent).not.toMatch(/[$£€]\s?\d/);
    expect(screen.getByText(MEASUREMENTS.ticket.feeValue)).toBeInTheDocument();
  });

  it('Launch: the factory words turn into plain English, all at once or one at a time', () => {
    render(<PricingPage />);
    const launch = within(document.getElementById('launch')!);
    const first = LAUNCH_JARGON.words[0]!;

    expect(launch.getByText(first.plain)).toBeInTheDocument();
    const card = launch.getByRole('button', { name: new RegExp(`^${first.word}`) });
    expect(card).toHaveAttribute('aria-pressed', 'true');

    const toggle = within(launch.getByRole('group', { name: LAUNCH_JARGON.switchLabel }));
    fireEvent.click(toggle.getByRole('button', { name: LAUNCH_JARGON.modes.factory }));
    expect(card).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(card);
    expect(card).toHaveAttribute('aria-pressed', 'true');
  });

  it('Grow: the week fits once the follow-up moves to us', () => {
    render(<PricingPage />);
    const grow = within(document.getElementById('grow')!);

    expect(grow.getByText(GROW_WEEK.together.caption)).toBeInTheDocument();
    const toggle = within(grow.getByRole('group', { name: GROW_WEEK.switchLabel }));
    fireEvent.click(toggle.getByRole('button', { name: GROW_WEEK.modes.alone }));
    expect(grow.getByText(GROW_WEEK.alone.caption)).toBeInTheDocument();
  });

  it('Scale: only three of the week’s updates need you', () => {
    render(<PricingPage />);
    const scale = within(document.getElementById('scale')!);

    const needsYou = SCALE_WEEK.updates.filter((update) => 'needsYou' in update);
    const handled = String(SCALE_WEEK.updates.length - needsYou.length);
    expect(needsYou).toHaveLength(3);
    expect(scale.getByText(handled)).toBeInTheDocument();
    for (const update of needsYou) {
      expect(scale.getAllByText(update.text)).toHaveLength(2);
    }
    fireEvent.click(scale.getByRole('button', { name: SCALE_WEEK.replay }));
    expect(scale.getByText(handled)).toBeInTheDocument();
  });

  it('the measurements fill in the ticket and send themselves to the form', () => {
    render(<PricingPage />);
    const fee = within(document.getElementById(MEASUREMENTS.id)!);

    fireEvent.click(fee.getByRole('radio', { name: 'Grow' }));
    fireEvent.click(fee.getByRole('radio', { name: MEASUREMENTS.sizes[2] }));
    fireEvent.click(fee.getByRole('checkbox', { name: 'Research and trends' }));
    fireEvent.click(fee.getByRole('checkbox', { name: 'Design' }));
    fireEvent.click(fee.getByRole('radio', { name: 'Yesterday' }));

    expect(
      fee.getByText('Research and trends, Tech packs and fit, Sourcing and costing')
    ).toBeInTheDocument();
    expect(fee.getByText(MEASUREMENTS.pace[2]!.note)).toBeInTheDocument();

    fireEvent.click(fee.getByRole('link', { name: MEASUREMENTS.send }));
    expect(screen.getByLabelText(STAGE_LABEL.grow)).toBeChecked();
    expect(screen.getByLabelText('What would you like help with?')).toHaveValue(
      'My measurements. Stage: Grow. Size: 16–40 styles. Skills: Research and trends; Tech packs and fit; Sourcing and costing. Pace: Yesterday.'
    );
  });

  it('links every stage’s house rules to Why us', () => {
    render(<PricingPage />);
    const every = within(document.getElementById(EVERY_STAGE.id)!);
    for (const rule of EVERY_STAGE.rules) {
      expect(every.getByRole('link', { name: new RegExp(rule.detail) })).toHaveAttribute(
        'href',
        rule.href
      );
    }
  });

  it('closes with the way to get your number, and the enquiry form', () => {
    render(<PricingPage />);
    expect(screen.getByRole('link', { name: PRICING_CLOSE.cta.label })).toHaveAttribute(
      'href',
      '#enquiry'
    );
    expect(
      screen.getByRole('heading', { level: 2, name: 'What are you working on?' })
    ).toBeInTheDocument();
  });
});

describe('/contact', () => {
  it('renders /contact as the enquiry page with an h1 and an optional pre-selected stage', async () => {
    const { unmount } = render(
      await ContactPage({ searchParams: Promise.resolve({ stage: 'launch' }) })
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'What are you working on?' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(STAGE_LABEL.launch)).toBeChecked();
    unmount();

    render(await ContactPage({ searchParams: Promise.resolve({ stage: 'not-a-stage' }) }));
    for (const label of Object.values(STAGE_LABEL)) {
      expect(screen.getByLabelText(label)).not.toBeChecked();
    }
  });
});
