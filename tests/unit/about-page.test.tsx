import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import { FaqSection } from '@/components/sections/FaqSection';
import { YourLabelSection } from '@/components/why-us/YourLabelSection';
import {
  WHY_US_CARE,
  WHY_US_COMPOSITION,
  WHY_US_HERO,
  WHY_US_MADE_IN,
  WHY_US_SECTIONS,
  WHY_US_SUSTAINABILITY,
  WHY_US_TEAM,
  WHY_US_YOUR_LABEL,
} from '@/content/why-us';
import { FOOTER_COLUMNS } from '@/content/navigation';
import { ENQUIRY_BRAND_EVENT } from '@/lib/enquiry/stage-selection';

vi.mock('next/navigation', () => ({
  usePathname: () => '/about',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('Why us page', () => {
  it('opens with the label line as the only h1 and ends with the enquiry form', () => {
    render(<AboutPage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    for (const line of WHY_US_HERO.headingLines) expect(h1s[0]).toHaveTextContent(line);
    expect(document.getElementById('enquiry')).not.toBeNull();
  });

  it('lists the sections in the hero, each linking to a section that carries the same marker', () => {
    render(<AboutPage />);

    const contents = screen.getByRole('navigation', { name: WHY_US_HERO.contentsLabel });
    const links = within(contents).getAllByRole('link');
    expect(links).toHaveLength(WHY_US_SECTIONS.length);

    WHY_US_SECTIONS.forEach((section, index) => {
      const number = String(index + 1).padStart(2, '0');
      expect(links[index]).toHaveAttribute('href', `#${section.id}`);
      expect(links[index]).toHaveTextContent(`${number}${section.label}`);

      const target = document.getElementById(section.id);
      expect(target).not.toBeNull();
      const markers = Array.from(target!.querySelectorAll('p')).filter(
        (p) => p.textContent === `${number}${section.label}`
      );
      expect(markers).toHaveLength(1);
    });
  });

  it('sits on the light sky blue glow, which screen readers skip', () => {
    const { container } = render(<AboutPage />);

    const page = container.querySelector('[data-slot="page-glow"]');
    expect(page).toBe(container.firstElementChild);
    const glow = page!.querySelector('[data-slot="glow"]');
    expect(glow?.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect((glow as HTMLElement).style.backgroundImage).toContain('#93c5fd');
    // The white sections leave their background clear so the glow shows through.
    for (const id of ['why-us-heading', 'care-heading', 'made-in-heading']) {
      expect(document.getElementById(id)!.closest('section')!.className).not.toMatch(/\bbg-/);
    }
  });

  it('runs the sections in order, each reachable by its anchor', () => {
    const { container } = render(<AboutPage />);

    const order = [
      WHY_US_COMPOSITION.id,
      WHY_US_CARE.id,
      WHY_US_SUSTAINABILITY.id,
      WHY_US_MADE_IN.id,
      'core-team-rail',
      WHY_US_YOUR_LABEL.id,
      'enquiry',
    ];
    const ids = Array.from(container.querySelectorAll('section[id]')).map((s) => s.id);
    expect(ids.filter((id) => order.includes(id))).toEqual(order);
  });

  it('keeps the transparency and sustainability anchors the footer and FAQ link to', () => {
    render(<AboutPage />);

    expect(WHY_US_CARE.id).toBe('transparency');
    expect(WHY_US_SUSTAINABILITY.id).toBe('sustainability');

    const care = within(document.getElementById('transparency')!);
    expect(care.getByRole('heading', { level: 2, name: WHY_US_CARE.heading })).toBeInTheDocument();
    // The story is laid out twice, stacked for phones and pinned for wide screens; CSS shows one.
    const stories = care.getAllByRole('list', { name: WHY_US_CARE.heading });
    expect(stories).toHaveLength(2);
    for (const story of stories) {
      expect(story.children).toHaveLength(WHY_US_CARE.instructions.length);
      for (const item of WHY_US_CARE.instructions) {
        expect(
          within(story).getByRole('heading', { level: 3, name: item.instruction })
        ).toBeInTheDocument();
      }
    }

    const sustainability = document.getElementById('sustainability')!;
    expect(
      within(sustainability).getByRole('heading', {
        level: 2,
        name: WHY_US_SUSTAINABILITY.heading,
      })
    ).toBeInTheDocument();
    expect(sustainability).toHaveTextContent(WHY_US_SUSTAINABILITY.body);
    for (const field of WHY_US_SUSTAINABILITY.fields) {
      expect(within(sustainability).getByText(field.value)).toBeInTheDocument();
    }
  });

  it('gives the blank in “Made in ___.” a name screen readers can hear', () => {
    render(<AboutPage />);

    const madeIn = within(document.getElementById(WHY_US_MADE_IN.id)!);
    expect(
      madeIn.getByRole('heading', {
        level: 2,
        name: `${WHY_US_MADE_IN.headingStart} ${WHY_US_MADE_IN.headingBlankForScreenReaders}`,
      })
    ).toBeInTheDocument();
    expect(madeIn.getAllByRole('listitem')).toHaveLength(WHY_US_MADE_IN.criteria.length);
  });

  it('keeps the team rail’s heading and its route to the form', () => {
    render(<AboutPage />);

    const rail = within(document.getElementById('core-team-rail')!);
    expect(rail.getByRole('heading', { level: 2, name: WHY_US_TEAM.heading })).toBeInTheDocument();
    expect(rail.getByRole('link', { name: /Talk with the team/ })).toHaveAttribute(
      'href',
      '#enquiry'
    );
  });

  it('links the footer and the sustainability FAQ answer to the Why us sections', () => {
    const explore = FOOTER_COLUMNS.find((col) => col.id === 'explore');
    expect(explore?.links.map((l) => l.href)).toEqual([
      '/work',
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

describe('Your label here', () => {
  it('hands the typed brand name to the enquiry form', () => {
    const received: string[] = [];
    const listen = (event: Event) => received.push((event as CustomEvent<string>).detail);
    window.addEventListener(ENQUIRY_BRAND_EVENT, listen);

    render(<YourLabelSection />);
    const input = screen.getByLabelText(WHY_US_YOUR_LABEL.inputLabel);
    expect(input).toHaveAttribute('maxLength', String(WHY_US_YOUR_LABEL.maxLength));

    fireEvent.change(input, { target: { value: 'Atelier Nord' } });
    fireEvent.click(screen.getByRole('button', { name: WHY_US_YOUR_LABEL.cta }));
    expect(received).toEqual(['Atelier Nord']);

    window.removeEventListener(ENQUIRY_BRAND_EVENT, listen);
  });

  it('sends nothing when no name was typed', () => {
    const listen = vi.fn();
    window.addEventListener(ENQUIRY_BRAND_EVENT, listen);

    render(<YourLabelSection />);
    fireEvent.click(screen.getByRole('button', { name: WHY_US_YOUR_LABEL.cta }));
    expect(listen).not.toHaveBeenCalled();

    window.removeEventListener(ENQUIRY_BRAND_EVENT, listen);
  });
});
