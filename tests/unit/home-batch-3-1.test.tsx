import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HOW_WE_DO_IT_STEPS, HowWeDoItSection } from '@/components/sections/HowWeDoItSection';
import { DedicatedTeam } from '@/components/sections/DedicatedTeam';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { RetailExperienceStrip } from '@/components/sections/RetailExperienceStrip';
import { WorkingBenefits } from '@/components/sections/WorkingBenefits';
import {
  HOME_DEDICATED_TEAM_CONTENT,
  HOME_HERO_CONTENT,
  HOME_WORKING_BENEFITS_CONTENT,
} from '@/content/home';

vi.mock('next/font/google', () => ({
  Host_Grotesk: () => ({ className: 'host-grotesk' }),
}));

describe('Phase 3 Batch 3.1 — Homepage Sections 01–04 Copy Fidelity & Governance', () => {
  it('renders Section 01 Hero with the approved brief copy', () => {
    render(<HeroShowcase />);

    expect(screen.getByText('YOUR COLLECTION. OUR TEAM.')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'You have a collection in mind. Let’s make it happen.',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_HERO_CONTENT.body)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Tell us what you’re working on' })).toHaveAttribute(
      'href',
      '/contact'
    );
    expect(screen.getByRole('link', { name: /See how we work/i })).toHaveAttribute(
      'href',
      '/#how-we-do-it'
    );
    expect(
      screen.getByText('From the first idea to the final production checks.')
    ).toBeInTheDocument();
  });

  it('renders the flag-gated brand marquee with nine requested logos', () => {
    render(<RetailExperienceStrip enabled={true} />);

    expect(screen.getByText('brands worked for')).toBeInTheDocument();
    expect(screen.queryByText(/Loved by 1000\+/i)).not.toBeInTheDocument();

    for (const brandLabel of [
      'Zara',
      'H&M',
      'Marks & Spencer',
      'ASOS',
      'Anthropologie',
      'Pull&Bear',
      'Target',
      'Primark',
      'Rip Curl',
    ]) {
      expect(screen.getByRole('img', { name: brandLabel })).toBeInTheDocument();
    }
  });

  it('omits the retail-experience brand marquee cleanly when toggled off', () => {
    const { container } = render(<RetailExperienceStrip enabled={false} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders 3 opposing vertical hero columns (up, down, up) with a working pause toggle', () => {
    const { container } = render(<HeroShowcase />);

    const columns = Array.from(container.querySelectorAll('[data-direction]')).map((el) =>
      el.getAttribute('data-direction')
    );
    expect(columns).toEqual(['up', 'down', 'up']);

    const marqueeRegion = screen.getByRole('region', {
      name: /Moving fashion category showcase/i,
    });
    expect(marqueeRegion).toHaveAttribute('data-paused', 'false');

    const toggleBtn = screen.getByRole('button', { name: /Pause hero card movement/i });
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggleBtn);
    expect(marqueeRegion).toHaveAttribute('data-paused', 'true');
    expect(screen.getByRole('button', { name: /Resume hero card movement/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('renders all six How We Do It steps in a white gallery with 4:3 artwork', () => {
    expect(HOW_WE_DO_IT_STEPS.map(({ title, subtitle }) => ({ title, subtitle }))).toEqual([
      {
        title: 'Read the room.',
        subtitle:
          'Guessing is the most expensive part of a collection. Our analysis turns market data into a dashboard you can actually decide from.',
      },
      {
        title: 'Give the idea shape.',
        subtitle:
          'A pile of good pieces isn’t a collection. We plan the range and assortment so original designs stand out and still work as one.',
      },
      {
        title: 'Work out the details.',
        subtitle:
          'Every extra sample round costs weeks and money. Detailed tech packs and virtual samples catch mistakes before the factory makes them.',
      },
      {
        title: 'Find the right fit.',
        subtitle:
          'The cheapest quote is rarely the cheapest order. We assess factories, compare quotes line by line and negotiate before you commit.',
      },
      {
        title: 'Stay on the floor.',
        subtitle:
          'A fault found on arrival is a fault you’ve already paid for. We check quality during production, against the sample you approved.',
      },
      {
        title: 'Get it out the door.',
        subtitle:
          'A late shipment can cost you the launch. We run final inspections, track the shipment and flag delays early, not after the fact.',
      },
    ]);

    const canvasContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const { container } = render(<HowWeDoItSection />);
    expect(screen.getByRole('heading', { level: 2, name: 'How we do it' })).toBeInTheDocument();
    expect(container.querySelector('#how-we-do-it')).toHaveAttribute('data-surface', 'light');
    expect(screen.getByLabelText('Browse the six steps')).toHaveAttribute(
      'data-image-ratio',
      String(4 / 3)
    );
    expect(screen.getByRole('button', { name: 'Previous step' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next step' })).toBeInTheDocument();
    const accessibleSteps = container.querySelector('#how-we-do-it ul');
    for (const { title, subtitle } of HOW_WE_DO_IT_STEPS) {
      expect(accessibleSteps).toHaveTextContent(`${title} ${subtitle}`);
    }
    canvasContext.mockRestore();
  });

  it('opens the first three step videos with play and pause controls but no timeline', () => {
    const canvasContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    try {
      render(<HowWeDoItSection />);
      fireEvent.click(screen.getByRole('button', { name: 'Expand Read the room. video' }));
      const dialog = screen.getByRole('dialog', { name: 'Read the room. video' });
      const video = dialog.querySelector('video');
      expect(video).toHaveAttribute('src', '/videos/step-01-will-it-sell.mp4');
      expect(video).toHaveAttribute('poster', '/videos/step-01-poster.jpg');
      expect(video).not.toHaveAttribute('controls');
      expect(play).toHaveBeenCalled();
      fireEvent.play(video!);
      fireEvent.click(screen.getByRole('button', { name: 'Pause video' }));
      expect(pause).toHaveBeenCalled();
      fireEvent.click(screen.getByRole('button', { name: 'Close video' }));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'Expand Give the idea shape. video' }));
      const stepTwoDialog = screen.getByRole('dialog', { name: 'Give the idea shape. video' });
      const stepTwoVideo = stepTwoDialog.querySelector('video');
      expect(stepTwoVideo).toHaveAttribute('src', '/videos/step-02-give-it-shape.mp4');
      expect(stepTwoVideo).toHaveAttribute('poster', '/videos/step-02-poster.jpg');
      expect(stepTwoVideo).not.toHaveAttribute('controls');
      expect(play).toHaveBeenCalled();
      fireEvent.click(screen.getByRole('button', { name: 'Close video' }));

      fireEvent.click(screen.getByRole('button', { name: 'Expand Work out the details. video' }));
      const stepThreeDialog = screen.getByRole('dialog', { name: 'Work out the details. video' });
      const stepThreeVideo = stepThreeDialog.querySelector('video');
      expect(stepThreeVideo).toHaveAttribute('src', '/videos/step-03-work-out-the-details.mp4');
      expect(stepThreeVideo).toHaveAttribute('poster', '/videos/step-03-poster.jpg');
      expect(stepThreeVideo).not.toHaveAttribute('controls');
      expect(play).toHaveBeenCalled();
      fireEvent.click(screen.getByRole('button', { name: 'Close video' }));
    } finally {
      canvasContext.mockRestore();
      play.mockRestore();
      pause.mockRestore();
    }
  });

  it('renders Section 03 Dedicated Team with exact brief copy and both situations without the pod card', () => {
    render(<DedicatedTeam />);

    expect(screen.getByText('MEET YOUR EXTENDED TEAM')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'More hands. Fewer handovers.' })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_DEDICATED_TEAM_CONTENT.paragraphOne)).toBeInTheDocument();
    expect(screen.getByText(HOME_DEDICATED_TEAM_CONTENT.paragraphTwo)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Find your way to work with us' })).toBeInTheDocument();

    expect(screen.getByText('First team')).toBeInTheDocument();
    expect(screen.getByText('Extended team')).toBeInTheDocument();
    expect(screen.queryByText('Your Meridio pod')).not.toBeInTheDocument();
  });

  it('renders Section 04 Working Benefits with all 4 exact cards and closing scope line', () => {
    render(<WorkingBenefits />);

    expect(screen.getByText('AROUND YOUR COLLECTION')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'A team that knows what’s happening next.',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_WORKING_BENEFITS_CONTENT.body)).toBeInTheDocument();
    expect(
      screen.getByText('We agree the team, scope and fees together before work begins.')
    ).toBeInTheDocument();

    for (const card of HOME_WORKING_BENEFITS_CONTENT.cards) {
      expect(screen.getByRole('heading', { level: 3, name: card.title })).toBeInTheDocument();
      expect(screen.getByText(card.description)).toBeInTheDocument();
    }
  });
});
