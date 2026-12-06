import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { LockedComparisonTable } from '@/components/comparison/LockedComparisonTable';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { StudioWorkSection } from '@/components/sections/StudioWorkSection';
import { WorkingStandardsSection } from '@/components/sections/WorkingStandardsSection';
import { LOCKED_COMPARISON_TABLE } from '@/content/comparison';
import {
  HOME_SERVICES_CONTENT,
  HOME_STUDIO_WORK_CONTENT,
  HOME_WORKING_STANDARDS_CONTENT,
  STUDIO_CONCEPT_ATTRIBUTION,
} from '@/content/home';

describe('Phase 3 Batch 3.2 — Homepage Sections 05–08 Copy Fidelity & Behaviour', () => {
  it('renders Section 05 Services with approved Section 9 Market Intelligence spotlight and interactive selector', () => {
    render(<ServicesSection />);

    expect(screen.getByText('WHAT WE WORK ON')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Good ideas need a lot of good decisions.' })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_SERVICES_CONTENT.body)).toBeInTheDocument();

    // Approved Section 9 Market Intelligence pair + Card 1 verbatim copy
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'A creative point of view. A commercial reason behind it.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(HOME_SERVICES_CONTENT.marketIntelligenceSpotlight.subheading)
    ).toBeInTheDocument();
    expect(screen.getByText('A feel for what’s next. The data to back it.')).toBeInTheDocument();
    expect(
      screen.getByText(HOME_SERVICES_CONTENT.marketIntelligenceSpotlight.cardBody)
    ).toBeInTheDocument();

    // All 4 selector services present & interactive
    for (const service of HOME_SERVICES_CONTENT.services) {
      expect(screen.getByRole('heading', { level: 3, name: service.title })).toBeInTheDocument();
      expect(screen.getByText(service.description)).toBeInTheDocument();
    }

    const sourcingBtn = screen.getByRole('button', { name: /Find the right production fit/i });
    expect(sourcingBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(sourcingBtn);
    expect(sourcingBtn).toHaveAttribute('aria-pressed', 'true');

    expect(screen.getByRole('link', { name: /See the process/i })).toHaveAttribute(
      'href',
      '/#how-we-do-it'
    );
  });

  it('renders Section 06 Studio Work with exact 3 captions, Studio concept attribution, and CTA', () => {
    render(<StudioWorkSection />);

    expect(screen.getByText('INSIDE THE WORK')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'See what goes into a collection.' })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_STUDIO_WORK_CONTENT.body)).toBeInTheDocument();
    expect(screen.getByText(STUDIO_CONCEPT_ATTRIBUTION)).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 3, name: 'The thinking behind the range' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'The details that make it workable' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'What changed after the fitting' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore our studio work' })).toHaveAttribute(
      'href',
      '/work'
    );
  });

  it('renders Section 07 Locked Comparison Table verbatim in DOM without transposition', () => {
    render(<LockedComparisonTable />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Compare your options' })
    ).toBeInTheDocument();
    expect(screen.getByText('MERIDIO VS ALTERNATIVES')).toBeInTheDocument();

    const table = screen.getByRole('table');
    const columnHeaders = within(table)
      .getAllByRole('columnheader')
      .map((cell) => cell.textContent?.trim());
    expect(columnHeaders).toEqual([
      'What your brand gets',
      'Meridio team',
      'Manufacturer',
      'Sourcing & production agent',
      'Freelance apparel designer',
    ]);

    const rowHeaders = within(table)
      .getAllByRole('rowheader')
      .map((cell) => cell.textContent?.trim());
    expect(rowHeaders).toEqual([
      ...LOCKED_COMPARISON_TABLE.rows.map((r) => r.parameter),
      'Coverage score',
      'What to weigh',
    ]);

    for (const score of ['10/10', '6/10']) {
      expect(within(table).getByText(score)).toBeInTheDocument();
    }
    expect(within(table).getAllByText('4/10')).toHaveLength(2);

    for (const caveat of LOCKED_COMPARISON_TABLE.caveats) {
      expect(within(table).getByText(caveat)).toBeInTheDocument();
    }
  });

  it('renders Section 08 Working Standards with exact 4 blocks and a link to the About transparency section', () => {
    render(<WorkingStandardsSection />);

    expect(screen.getByText('THE DETAILS MATTER')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'You should know what you’re saying yes to.' })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_WORKING_STANDARDS_CONTENT.body)).toBeInTheDocument();

    for (const block of HOME_WORKING_STANDARDS_CONTENT.blocks) {
      expect(screen.getByRole('heading', { level: 3, name: block.title })).toBeInTheDocument();
      expect(screen.getByText(block.description)).toBeInTheDocument();
    }

    expect(screen.getByRole('link', { name: /How we work with you/i })).toHaveAttribute(
      'href',
      '/about#transparency'
    );
  });
});
