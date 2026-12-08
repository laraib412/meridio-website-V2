import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MeridioLockup, MeridioSymbol, MeridioWordmark } from '@/components/brand/MeridioBrand';
import { AccordionList } from '@/components/ui/Accordion';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Header, Footer & Accordion Primitives', () => {
  it('renders the Meridio logo, the flat nav, Let’s talk CTA, and toggles the Resources dropdown with Escape close', () => {
    render(<Header />);

    const home = screen.getByRole('link', { name: 'Meridio home' });
    expect(home).toHaveAttribute('href', '/');
    const logo = within(home).getByRole('img', { name: 'Meridio' });
    expect(logo).toHaveAttribute('data-brand-asset', 'lockup');
    // One light: the vermilion spot in the arch, which settles in once on first paint.
    const lights = logo.querySelectorAll('[data-brand-light]');
    expect(lights).toHaveLength(1);
    expect(lights[0]).toHaveAttribute('fill', '#e4572e');
    expect(lights[0]).toHaveClass('meridio-light-land');
    expect(screen.getAllByRole('link', { name: 'Let’s talk' }).length).toBeGreaterThanOrEqual(1);

    for (const [name, href] of [
      ['Pricing', '/pricing'],
      ['Why us', '/about'],
    ]) {
      expect(screen.getAllByRole('link', { name })[0]).toHaveAttribute('href', href);
    }
    expect(screen.queryByRole('link', { name: 'Our work' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Why Meridio' })).not.toBeInTheDocument();

    const resourcesButton = screen.getByRole('button', { name: 'Resources' });
    expect(resourcesButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(resourcesButton);
    expect(resourcesButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: /Journal/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(resourcesButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders Footer with approved brief copy and dynamic current copyright year', () => {
    render(<Footer />);
    const year = new Date().getFullYear();

    expect(screen.getByText(/Let’s give your collection/i)).toBeInTheDocument();
    expect(
      screen.getByText('Tell us what you want to make. We’ll talk through how to get there.')
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start the conversation' })).toHaveAttribute(
      'href',
      '/contact'
    );
    expect(screen.getByText(`© ${year} Meridio Global.`)).toBeInTheDocument();
  });

  it('expands and collapses AccordionList items cleanly', () => {
    render(
      <AccordionList
        items={[{ id: 'q1', question: 'Test question one?', answer: 'Detailed practical answer.' }]}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Test question one?' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Detailed practical answer.')).toBeVisible();
  });
});

describe('Meridio logo', () => {
  it('keeps one light: the name’s light turns to the letter colour beside the symbol', () => {
    const { container, rerender } = render(<MeridioWordmark lit={false} />);
    expect(container.querySelector('[data-brand-light]')).toHaveAttribute('fill', '#181d26');

    rerender(<MeridioWordmark tone="light" />);
    expect(container.querySelector('[data-brand-light]')).toHaveAttribute('fill', '#e4572e');
    expect(container.querySelector('circle[cx="146"]')).toHaveAttribute('fill', '#ffffff');

    rerender(<MeridioLockup />);
    expect(container.querySelectorAll('[data-brand-light]')).toHaveLength(1);
    expect(container.querySelector('[data-brand-light]')).toHaveAttribute('cx', '50');
    expect(container.querySelector('circle[cx="239.75"][r="5"]')).toHaveAttribute(
      'fill',
      '#181d26'
    );
  });

  it('hides the symbol from screen readers unless it stands alone with a name', () => {
    const { container, rerender } = render(<MeridioSymbol />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

    rerender(<MeridioSymbol label="Meridio" />);
    expect(screen.getByRole('img', { name: 'Meridio' })).toHaveAttribute(
      'data-brand-asset',
      'symbol'
    );
  });
});
