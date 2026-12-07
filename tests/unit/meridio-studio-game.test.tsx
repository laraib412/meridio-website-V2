import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Script } from 'node:vm';
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MeridioStudioGameSection } from '@/components/sections/MeridioStudioGameSection';
import { ENQUIRY_SOURCE_EVENT } from '@/lib/enquiry/stage-selection';

const push = vi.hoisted(() => vi.fn());
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

function renderGame() {
  render(<MeridioStudioGameSection />);
  return screen.getByTitle('Meridio Studio interactive mini-game') as HTMLIFrameElement;
}

function sendFromGame(frame: HTMLIFrameElement, data: Record<string, unknown>) {
  act(() => {
    window.dispatchEvent(new MessageEvent('message', { source: frame.contentWindow, data }));
  });
}

afterEach(() => {
  push.mockClear();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('Meridio Studio game', () => {
  const html = readFileSync(path.join(process.cwd(), 'public/games/meridio-studio.html'), 'utf8');

  it('ships the reworked story: solo shift, the wall, the team and the before/after', () => {
    expect(html).toContain('Your to-do list is about to come alive.');
    expect(html).toContain('Start my shift');
    expect(html).toContain('That’s one afternoon of doing it all yourself.');
    expect(html).toContain('Bring in the team');
    expect(html).toContain('Approve the collection direction');
    expect(html).toContain('Keep the vision. Get the team.');
    expect(html).toContain('Talk to us about your collection');
    expect(html).toContain('Illustrative workflow demonstration');
    for (const id of [
      'mg-start-btn',
      'mg-team-btn',
      'mg-approve-btn',
      'mg-enquiry-btn',
      'mg-meet-team-btn',
      'mg-replay-btn',
    ]) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it('carries its own fonts and loads nothing from Google', () => {
    expect(html).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
    expect(html).toMatch(/font-family:"Inter";[^}]*src:url\(data:font\/woff2;base64,/);
    expect(html).toMatch(/font-family:"IBM Plex Mono";[^}]*src:url\(data:font\/woff2;base64,/);
  });

  it('has exactly two valid embedded scripts', () => {
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    expect(scripts).toHaveLength(2);
    scripts.forEach((match) => expect(() => new Script(match[1] ?? '')).not.toThrow());
  });

  it('embeds the game in an isolated frame and sizes it from its own messages only', () => {
    const frame = renderGame();
    expect(frame).toHaveAttribute('src', '/games/meridio-studio.html');
    expect(frame).toHaveAttribute('sandbox', 'allow-scripts');
    expect(frame.style.getPropertyValue('--studio-frame-h')).toBe('800px');

    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: window,
          data: { type: 'meridio-studio:height', height: 936 },
        })
      );
    });
    expect(frame.style.getPropertyValue('--studio-frame-h')).toBe('800px');

    sendFromGame(frame, { type: 'meridio-studio:height', height: 936 });
    expect(frame.style.getPropertyValue('--studio-frame-h')).toBe('936px');
  });

  it('brings the whole game into view under the header when a shift starts', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const frame = renderGame();
    vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);

    sendFromGame(frame, { type: 'meridio-studio:started' });

    // No header in the test page, so the 64px fallback applies.
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 436 }));
  });

  it('opens the enquiry form tagged as coming from the game', () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const enquiry = document.createElement('section');
    enquiry.id = 'enquiry';
    enquiry.innerHTML = '<input aria-label="Your name" />';
    document.body.appendChild(enquiry);
    const sources: unknown[] = [];
    const onSource = (event: Event) => sources.push((event as CustomEvent).detail);
    window.addEventListener(ENQUIRY_SOURCE_EVENT, onSource);

    const frame = renderGame();
    sendFromGame(frame, { type: 'meridio-studio:enquiry' });
    window.removeEventListener(ENQUIRY_SOURCE_EVENT, onSource);

    expect(sources).toEqual(['studio-game']);
    expect(document.activeElement).toBe(enquiry.querySelector('input'));
    expect(push).not.toHaveBeenCalled();
  });

  it('falls back to the contact page when there is no enquiry form on the page', () => {
    const frame = renderGame();
    sendFromGame(frame, { type: 'meridio-studio:enquiry' });
    expect(push).toHaveBeenCalledWith('/contact');
  });

  it('takes Meet the team to the core team on the About page', () => {
    const frame = renderGame();
    sendFromGame(frame, { type: 'meridio-studio:meet-team' });
    expect(push).toHaveBeenCalledWith('/about#core-team-rail');
  });
});
