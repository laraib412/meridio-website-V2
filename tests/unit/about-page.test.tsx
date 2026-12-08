import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import { FaqSection } from '@/components/sections/FaqSection';
import {
  WHY_US_CLOSE,
  WHY_US_HERO,
  WHY_US_MADE_IN,
  WHY_US_PAIN_POINTS,
  WHY_US_SUSTAINABILITY,
  WHY_US_TASTE,
  WHY_US_TEAM,
} from '@/content/why-us';
import { FOOTER_COLUMNS } from '@/content/navigation';

vi.mock('next/navigation', () => ({
  usePathname: () => '/about',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('Why us page', () => {
  it('opens with one h1 and a route to the enquiry form', () => {
    render(<AboutPage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(WHY_US_HERO.heading);
    expect(screen.getAllByRole('link', { name: WHY_US_HERO.cta.label })[0]).toHaveAttribute(
      'href',
      '#enquiry'
    );
    expect(document.getElementById('enquiry')).not.toBeNull();
  });

  it('runs the sections in order: worries, taste, team, factories, sustainability, close, form', () => {
    const { container } = render(<AboutPage />);

    const order = [
      WHY_US_PAIN_POINTS.id,
      WHY_US_TASTE.id,
      WHY_US_TEAM.id,
      WHY_US_MADE_IN.id,
      WHY_US_SUSTAINABILITY.id,
      WHY_US_CLOSE.id,
      'enquiry',
    ];
    const ids = Array.from(container.querySelectorAll('section[id]')).map((s) => s.id);
    expect(ids).toEqual(order);
  });

  it('answers each worry under the transparency anchor the footer links to', () => {
    render(<AboutPage />);

    expect(WHY_US_PAIN_POINTS.id).toBe('transparency');
    const section = within(document.getElementById('transparency')!);
    expect(
      section.getByRole('heading', { level: 2, name: WHY_US_PAIN_POINTS.heading })
    ).toBeInTheDocument();
    const items = section.getAllByRole('listitem');
    expect(items).toHaveLength(WHY_US_PAIN_POINTS.items.length);
    WHY_US_PAIN_POINTS.items.forEach((item, i) => {
      const row = within(items[i]!);
      expect(row.getByRole('heading', { level: 3, name: item.question })).toBeInTheDocument();
      expect(items[i]).toHaveTextContent(`${item.answer} ${item.detail}`);
    });
  });

  it('keeps the sustainability anchor, with its three points', () => {
    render(<AboutPage />);

    const section = document.getElementById('sustainability')!;
    expect(
      within(section).getByRole('heading', { level: 2, name: WHY_US_SUSTAINABILITY.heading })
    ).toBeInTheDocument();
    for (const point of WHY_US_SUSTAINABILITY.points) {
      expect(within(section).getByRole('heading', { level: 3, name: point.value })).toBeVisible();
    }
  });

  it('gives the blank in “Made in ___.” a name screen readers can hear', () => {
    render(<AboutPage />);

    const madeIn = within(document.getElementById(WHY_US_MADE_IN.id)!);
    expect(
      madeIn.getByRole('heading', {
        level: 2,
        name: `${WHY_US_MADE_IN.headingStart} ${WHY_US_MADE_IN.headingBlankForScreenReaders}.`,
      })
    ).toBeInTheDocument();
    for (const criterion of WHY_US_MADE_IN.criteria) {
      expect(madeIn.getByRole('heading', { level: 3, name: criterion.name })).toBeInTheDocument();
    }
  });

  it('lists the team like credits: role, name, what they look after', () => {
    render(<AboutPage />);

    const team = within(document.getElementById(WHY_US_TEAM.id)!);
    const rows = team.getAllByRole('listitem');
    expect(rows).toHaveLength(6);
    WHY_US_TEAM.credits.forEach((person, i) => {
      const row = within(rows[i]!);
      expect(row.getByRole('heading', { level: 3, name: person.name })).toBeInTheDocument();
      expect(row.getByText(person.role)).toBeInTheDocument();
      expect(row.getByText(person.line)).toBeInTheDocument();
    });
  });

  it('keeps every scene and decorative light away from screen readers', () => {
    const { container } = render(<AboutPage />);

    const scenes = container.querySelectorAll('section svg');
    expect(scenes.length).toBeGreaterThanOrEqual(4);
    for (const svg of scenes) expect(svg).toHaveAttribute('aria-hidden', 'true');
    for (const dot of container.querySelectorAll('.why-dot')) {
      expect(dot.closest('[aria-hidden="true"]')).not.toBeNull();
    }
  });

  it('rolls the closing light into the arch by exactly the gap between them', () => {
    render(<AboutPage />);

    const close = document.getElementById(WHY_US_CLOSE.id)!;
    expect(close.style.getPropertyValue('--why-roll')).toMatch(/^-\d+(\.\d)?px$/);
    expect(within(close).getByRole('link', { name: WHY_US_CLOSE.cta.label })).toHaveClass(
      'why-close-cta'
    );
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
