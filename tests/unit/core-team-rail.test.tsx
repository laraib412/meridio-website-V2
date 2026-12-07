import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CoreTeamRailSection } from '@/components/sections/CoreTeamRailSection';
import { MERIDIO_CORE_TEAM } from '@/content/core-team';

describe('Core Team Lanyard Rail — 6 Meridio Core Leads', () => {
  it('defines all 6 exact core team members and their roles', () => {
    expect(MERIDIO_CORE_TEAM).toHaveLength(6);

    const summary = MERIDIO_CORE_TEAM.map((m) => `${m.name}: ${m.role}`);
    expect(summary).toEqual([
      'Anshita: Founder & Director of Design',
      'Zain: Tech & Market Intelligence',
      'Laraib: Operations',
      'Chayanika: Creative Brand Strategist',
      'Vinod: Merchandising & Fit Specialist',
      'Sebukta: Legal & Compliance',
    ]);
  });

  it('renders all 6 accessible lanyard badges and flips/closes via keyboard cleanly', () => {
    render(<CoreTeamRailSection headingLevel="h1" />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'The people behind your collection.' })
    ).toBeInTheDocument();

    for (const member of MERIDIO_CORE_TEAM) {
      expect(
        screen.getByRole('button', { name: `${member.name}, ${member.role}` })
      ).toBeInTheDocument();
    }

    const zainBadge = screen.getByRole('button', { name: 'Zain, Tech & Market Intelligence' });
    expect(zainBadge).toHaveAttribute('aria-pressed', 'false');

    // Keyboard activation (detail === 0) flips the badge cleanly
    fireEvent.click(zainBadge);
    expect(zainBadge).toHaveAttribute('aria-pressed', 'true');
    expect(zainBadge).toHaveAttribute('data-flipped', 'true');

    // Escape turns the badge back
    fireEvent.keyDown(zainBadge, { key: 'Escape' });
    expect(zainBadge).toHaveAttribute('aria-pressed', 'false');
    expect(zainBadge).toHaveAttribute('data-flipped', 'false');
  });
});
