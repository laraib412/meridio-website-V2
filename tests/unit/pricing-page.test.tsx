import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import ContactPage from '@/app/contact/page';
import PricingPage from '@/app/pricing/page';
import { CollectionEnquiryForm } from '@/components/enquiry/CollectionEnquiryForm';
import { StartingPointCards } from '@/components/pricing/StartingPointCards';
import { requestEnquiryStage } from '@/lib/enquiry/stage-selection';
import { createMockEnquiryAdapter } from '@/lib/enquiry/mock-adapter';

const points = [
  { id: 'launch', name: 'Launch', question: 'Q1', description: 'D1', bestFor: 'B1' },
  { id: 'grow', name: 'Grow', question: 'Q2', description: 'D2', bestFor: 'B2' },
  { id: 'scale', name: 'Scale', question: 'Q3', description: 'D3', bestFor: 'B3' },
] as const;

describe('Pricing page and enquiry stage hand-off', () => {
  it('selects the requested stage in the enquiry form and ignores unknown stages', () => {
    render(<CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 0 })} />);

    act(() => requestEnquiryStage('grow'));
    expect(screen.getByLabelText('Growing an existing brand')).toBeChecked();

    act(() => {
      window.dispatchEvent(
        new CustomEvent('meridio:select-enquiry-stage', { detail: 'enterprise' })
      );
    });
    expect(screen.getByLabelText('Growing an existing brand')).toBeChecked();
  });

  it('gives each situation card a button that jumps to the form with that stage selected', () => {
    render(
      <>
        <StartingPointCards points={points} />
        <CollectionEnquiryForm adapter={createMockEnquiryAdapter({ delayMs: 0 })} />
      </>
    );

    for (const name of ['Launch', 'Grow', 'Scale']) {
      expect(screen.getByRole('link', { name: `Talk to us about ${name}` })).toHaveAttribute(
        'href',
        '#enquiry'
      );
    }
    // Homepage "Explore Grow" and /grow link to these anchors.
    expect(document.getElementById('grow')).not.toBeNull();

    fireEvent.click(screen.getByRole('link', { name: 'Talk to us about Scale' }));
    expect(screen.getByLabelText('Managing more collections or production')).toBeChecked();
  });

  it('closes the pricing page with the enquiry form and uses consistent wording', () => {
    render(<PricingPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Priced for the brand you are.' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Find your starting point/ })).toHaveAttribute(
      'href',
      '#pricing-starting-points'
    );
    expect(screen.getByRole('link', { name: /Talk to us$/ })).toHaveAttribute('href', '#enquiry');
    expect(screen.queryByText('THE SHORT VERSION')).not.toBeInTheDocument();
    expect(screen.getByText(/Your retainer is the starting point/)).toBeInTheDocument();

    const feeTiles = screen
      .getAllByRole('listitem')
      .filter((item) =>
        within(item).queryByRole('heading', { level: 3, name: /^The (size|skills|pace)/ })
      );
    expect(feeTiles).toHaveLength(3);

    expect(document.getElementById('enquiry')).not.toBeNull();
    expect(
      screen.getByRole('heading', { level: 2, name: 'What are you working on?' })
    ).toBeInTheDocument();
  });

  it('renders /contact as the enquiry page with an h1 and an optional pre-selected stage', async () => {
    const { unmount } = render(
      await ContactPage({ searchParams: Promise.resolve({ stage: 'launch' }) })
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'What are you working on?' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Planning my first collection')).toBeChecked();
    unmount();

    render(await ContactPage({ searchParams: Promise.resolve({ stage: 'not-a-stage' }) }));
    for (const label of [
      'Planning my first collection',
      'Growing an existing brand',
      'Managing more collections or production',
    ]) {
      expect(screen.getByLabelText(label)).not.toBeChecked();
    }
  });
});
