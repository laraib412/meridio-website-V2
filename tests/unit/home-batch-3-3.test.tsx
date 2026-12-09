import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ConnectedWorkSection } from '@/components/sections/ConnectedWorkSection';
import {
  DESIGN_TO_DELIVERY_STAGES,
  HowItWorksSection,
} from '@/components/sections/HowItWorksSection';
import { TeamStudioSection } from '@/components/sections/TeamStudioSection';
import {
  getWiderTeamCapabilities,
  HOME_CONNECTED_WORK_CONTENT,
  HOME_HOW_IT_WORKS_CONTENT,
} from '@/content/home';

describe('Phase 3 Batch 3.3 — Homepage Sections 09–11 Copy Fidelity & Governance', () => {
  it('renders Section 09 How It Works with exact heading, all 6 pinned design-to-delivery stages, and CTA', () => {
    render(<HowItWorksSection />);

    expect(screen.getByText('HOW IT WORKS')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'From “here’s the idea” to “here’s the collection.”',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_HOW_IT_WORKS_CONTENT.body)).toBeInTheDocument();

    expect(DESIGN_TO_DELIVERY_STAGES).toHaveLength(6);
    for (const [idx, stage] of DESIGN_TO_DELIVERY_STAGES.entries()) {
      expect(screen.getByText(`0${idx + 1}`)).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 3, name: stage.title })).toBeInTheDocument();
      expect(screen.getByText(stage.description)).toBeInTheDocument();
    }

    expect(screen.getByRole('link', { name: 'Talk us through your collection' })).toHaveAttribute(
      'href',
      '/contact'
    );
  });

  it('renders Section 10 Connected Work without the removed intro and with both comparison panels', () => {
    render(<ConnectedWorkSection />);

    expect(screen.queryByText('SOUND FAMILIAR?')).not.toBeInTheDocument();
    expect(screen.queryByText('The collection is yours.')).not.toBeInTheDocument();

    expect(screen.getByText('KEEP THE WORK CONNECTED')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Less chasing. More progress.' })
    ).toBeInTheDocument();

    for (const point of HOME_CONNECTED_WORK_CONTENT.comparison.leftPanel.points) {
      expect(screen.getByText(point)).toBeInTheDocument();
    }
    for (const point of HOME_CONNECTED_WORK_CONTENT.comparison.rightPanel.points) {
      expect(screen.getByText(point)).toBeInTheDocument();
    }
  });

  it('renders Section 11 Studio Introduction with NO inactive play button and omits the removed team capabilities block', () => {
    expect(getWiderTeamCapabilities(false).some((c) => c.capability.includes('CLO 3D'))).toBe(
      false
    );
    expect(getWiderTeamCapabilities(true).some((c) => c.capability.includes('CLO 3D'))).toBe(true);

    const { container } = render(<TeamStudioSection />);

    expect(screen.queryByText('THE PEOPLE IN YOUR CORNER')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Meet the team behind the work.' })
    ).not.toBeInTheDocument();

    expect(screen.getByText('COME INTO THE STUDIO')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Here’s what working together looks like.' })
    ).toBeInTheDocument();
    expect(screen.getByText('A hello from Meridio')).toBeInTheDocument();

    // Strict brief rule: NO inactive play button and NO <video> until STUDIO_VIDEO_READY === true
    expect(screen.queryByRole('button', { name: /play/i })).not.toBeInTheDocument();
    expect(container.querySelector('video')).toBeNull();
  });
});
