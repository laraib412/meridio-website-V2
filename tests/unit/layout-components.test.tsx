import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AccordionList } from '@/components/ui/Accordion';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Header, Footer & Accordion Primitives', () => {
  it('renders temporary wordmark, the flat nav, Let’s talk CTA, and toggles the Resources dropdown with Escape close', () => {
    render(<Header />);

    expect(screen.getByText('Meridio')).toHaveAttribute('data-brand-asset', 'temporary-wordmark');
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
