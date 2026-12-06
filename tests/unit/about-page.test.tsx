import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import { FaqSection } from '@/components/sections/FaqSection';
import { ABOUT_SUSTAINABILITY_CONTENT, ABOUT_TRANSPARENCY_CONTENT } from '@/content/about';
import { FOOTER_COLUMNS } from '@/content/navigation';

vi.mock('next/navigation', () => ({
  usePathname: () => '/about',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('About page: team, transparency and sustainability', () => {
  it('opens with the team as the only h1 and ends with the enquiry form', () => {
    render(<AboutPage />);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s.map((h) => h.textContent)).toEqual(['The people behind your collection.']);
    expect(document.getElementById('enquiry')).not.toBeNull();
    expect(screen.getByRole('link', { name: /Talk with the team/ })).toHaveAttribute(
      'href',
      '#enquiry'
    );
  });

  it('renders both value sections with four points each, reachable by anchor', () => {
    render(<AboutPage />);

    for (const content of [ABOUT_TRANSPARENCY_CONTENT, ABOUT_SUSTAINABILITY_CONTENT]) {
      const section = document.getElementById(content.id);
      expect(section).not.toBeNull();
      const scoped = within(section!);
      expect(scoped.getByRole('heading', { level: 2, name: content.heading })).toBeInTheDocument();
      expect(scoped.getAllByRole('listitem')).toHaveLength(4);
      for (const point of content.points) {
        expect(scoped.getByRole('heading', { level: 3, name: point.title })).toBeInTheDocument();
      }
    }
  });

  it('links the footer and the sustainability FAQ answer to the About sections', () => {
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
