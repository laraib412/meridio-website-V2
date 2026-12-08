import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import { FaqSection } from '@/components/sections/FaqSection';
import { ROOM, ROOM_TABS } from '@/content/client-room';
import {
  RULE_CHECKS,
  RULE_DATA,
  RULE_OWNERSHIP,
  RULE_PRICE,
  RULE_RECEIPT,
  RULE_ROOM,
  WHY_US_CLOSE,
  WHY_US_OPENING,
} from '@/content/why-us';
import { FOOTER_COLUMNS } from '@/content/navigation';

vi.mock('next/navigation', () => ({
  usePathname: () => '/about',
  useRouter: () => ({ push: vi.fn() }),
}));

const RULES = [RULE_DATA, RULE_PRICE, RULE_OWNERSHIP, RULE_ROOM, RULE_CHECKS, RULE_RECEIPT];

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

describe('Why us: house rules', () => {
  it('opens with “Fair question.” and a route to the enquiry form', () => {
    render(<AboutPage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(`${WHY_US_OPENING.heading}.`);
    expect(screen.getByRole('link', { name: WHY_US_CLOSE.cta.label })).toHaveAttribute(
      'href',
      '#enquiry'
    );
    expect(document.getElementById('enquiry')).not.toBeNull();
  });

  it('runs the six rules in order, then the close and the form', () => {
    const { container } = render(<AboutPage />);

    const ids = Array.from(container.querySelectorAll('section[id]')).map((s) => s.id);
    expect(ids).toEqual([...RULES.map((rule) => rule.id), WHY_US_CLOSE.id, 'enquiry']);
    // The footer, homepage and FAQ link to these two.
    expect(RULE_PRICE.id).toBe('transparency');
    expect(RULE_RECEIPT.id).toBe('sustainability');
  });

  it('names each rule plainly, without its number', () => {
    render(<AboutPage />);

    for (const rule of RULES) {
      const section = within(document.getElementById(rule.id)!);
      expect(section.getByRole('heading', { level: 2, name: rule.heading })).toBeInTheDocument();
    }
  });

  it('rule 1: each idea gets a verdict, and the data can be switched off', () => {
    render(<AboutPage />);

    const rule = within(document.getElementById(RULE_DATA.id)!);
    const first = RULE_DATA.forecast.ideas[0]!;
    const last = RULE_DATA.forecast.ideas.at(-1)!;
    expect(rule.getByRole('button', { name: first.idea })).toHaveAttribute('aria-pressed', 'true');
    expect(rule.getByText(first.verdict)).toBeInTheDocument();

    fireEvent.click(rule.getByRole('button', { name: last.idea }));
    expect(rule.getByRole('button', { name: last.idea })).toHaveAttribute('aria-pressed', 'true');
    expect(rule.getByText(last.verdict)).toBeInTheDocument();
    expect(rule.getByText(last.detail)).toBeInTheDocument();
    for (const signal of last.signals) expect(rule.getByText(signal.word)).toBeInTheDocument();

    const sizes = within(rule.getByRole('group', { name: new RegExp(RULE_DATA.sizes.title) }));
    expect(rule.getByText(RULE_DATA.sizes.data.caption)).toBeInTheDocument();
    fireEvent.click(sizes.getByRole('button', { name: RULE_DATA.modes.guess }));
    expect(sizes.getByRole('button', { name: RULE_DATA.modes.guess })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(rule.getByText(RULE_DATA.sizes.guess.caption)).toBeInTheDocument();

    const depth = within(rule.getByRole('group', { name: new RegExp(RULE_DATA.depth.title) }));
    expect(rule.getByText('Left over 116')).toBeInTheDocument();
    fireEvent.click(depth.getByRole('button', { name: RULE_DATA.modes.guess }));
    expect(rule.getByText(RULE_DATA.depth.guess.caption)).toBeInTheDocument();
    expect(rule.getByText('Left over 384')).toBeInTheDocument();
  });

  it('rule 2: a price only changes once you approve it', () => {
    render(<AboutPage />);

    const rule = within(document.getElementById(RULE_PRICE.id)!);
    expect(rule.getByText('$24.60')).toBeInTheDocument();
    for (const part of RULE_PRICE.parts) expect(rule.getByText(part.name)).toBeInTheDocument();
    expect(rule.getByText(RULE_PRICE.change.reason)).toBeInTheDocument();

    fireEvent.click(rule.getByRole('button', { name: RULE_PRICE.change.approve }));
    expect(rule.getByText('$25.00')).toBeInTheDocument();
    expect(rule.getByText(RULE_PRICE.change.approved)).toBeInTheDocument();
    expect(rule.getByText('$3.50')).toBeInTheDocument();
  });

  it('rule 3: the stamp comes down again, and the button runs out of patience', () => {
    const { container } = render(<AboutPage />);

    const rule = document.getElementById(RULE_OWNERSHIP.id)!;
    for (const clause of RULE_OWNERSHIP.paper.clauses) {
      expect(within(rule).getByText(clause)).toBeInTheDocument();
    }
    expect(rule.querySelectorAll('[data-stamp]')).toHaveLength(1);

    const { again } = RULE_OWNERSHIP;
    for (let i = 0; i < again.length; i++) {
      fireEvent.click(within(rule).getByRole('button', { name: again[i]! }));
    }
    expect(within(rule).getByRole('button', { name: again.at(-1)! })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-stamp]').length).toBeGreaterThan(again.length);
  });

  it('rule 4: the client room is a working set of tabs', () => {
    render(<AboutPage />);

    const rule = within(document.getElementById(RULE_ROOM.id)!);
    const tabs = rule.getAllByRole('tab');
    expect(tabs.map((tab) => tab.textContent)).toEqual(ROOM_TABS.map((tab) => tab.label));
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(rule.getByRole('tabpanel')).toHaveTextContent(ROOM.overview.waiting.value);

    fireEvent.click(rule.getByRole('tab', { name: 'Timeline' }));
    expect(rule.getByRole('tab', { name: 'Timeline' })).toHaveAttribute('aria-selected', 'true');
    expect(rule.getByRole('tabpanel')).toHaveTextContent(ROOM.timeline.note);

    fireEvent.keyDown(rule.getByRole('tablist'), { key: 'ArrowRight' });
    expect(rule.getByRole('tab', { name: 'Moodboard' })).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(rule.getByRole('tab', { name: 'Messages' }));
    expect(rule.getByRole('tabpanel')).toHaveTextContent(ROOM.messages.incoming.text);
    expect(rule.getByRole('tabpanel')).toHaveTextContent(ROOM.messages.empty);

    fireEvent.click(rule.getByRole('tab', { name: 'Report' }));
    for (const automation of ROOM.report.automations) {
      const [when] = automation.split(': ');
      expect(rule.getByRole('tabpanel')).toHaveTextContent(`${when}.`);
    }
  });

  it('rule 4: the demo never shows a real client or a real name', () => {
    render(<AboutPage />);

    const room = document.getElementById(RULE_ROOM.id)!;
    expect(room).toHaveTextContent(ROOM.client);
    expect(ROOM.client).toBe('Your brand');
  });

  it('rule 5: says what was flagged and that it was fixed', () => {
    render(<AboutPage />);

    const rule = document.getElementById(RULE_CHECKS.id)!;
    expect(within(rule).getByText('Sleeve 4mm long.')).toBeInTheDocument();
    expect(within(rule).getByText('Fixed before bulk.')).toBeInTheDocument();
    expect(rule.querySelector('[data-plate="k"]')!.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('rule 6: every claim on the receipt has a status', () => {
    render(<AboutPage />);

    const rule = within(document.getElementById(RULE_RECEIPT.id)!);
    for (const line of RULE_RECEIPT.receipt.lines) {
      const item = rule.getByText(line.claim).closest('li')!;
      expect(item).toHaveTextContent(line.status);
      expect(item).toHaveTextContent(line.note);
    }
    expect(rule.getByRole('button', { name: RULE_RECEIPT.again })).toBeInTheDocument();
  });

  it('keeps drawings and decoration away from screen readers', () => {
    const { container } = render(<AboutPage />);

    for (const svg of container.querySelectorAll('section svg')) {
      expect(svg.closest('[aria-hidden="true"]')).not.toBeNull();
    }
    for (const dot of container.querySelectorAll('.why-dot')) {
      expect(dot.closest('[aria-hidden="true"]')).not.toBeNull();
    }
  });

  it('links the footer and the sustainability FAQ answer to the Why us sections', () => {
    const explore = FOOTER_COLUMNS.find((col) => col.id === 'explore');
    expect(explore?.links.map((l) => l.href)).toEqual([
      '/about',
      '/about#transparency',
      '/about#sustainability',
    ]);

    render(<FaqSection />);
    fireEvent.click(screen.getByRole('button', { name: 'How do you approach sustainability?' }));
    expect(screen.getByRole('link', { name: /More on our approach/ })).toHaveAttribute(
      'href',
      '/about#sustainability'
    );
  });
});
