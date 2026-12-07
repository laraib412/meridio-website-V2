'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { requestEnquirySource } from '@/lib/enquiry/stage-selection';

interface StudioMessage {
  type?: unknown;
  height?: unknown;
}

/** Height of the sticky site header, read live so the game can sit just under it. */
function headerHeight() {
  return document.querySelector('header')?.getBoundingClientRect().height ?? 64;
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function MeridioStudioGameSection() {
  const router = useRouter();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameHeight, setFrameHeight] = useState(800);

  useEffect(() => {
    // The game scales itself to the room left under the header, so the whole thing fits on screen.
    const tellViewport = () =>
      frameRef.current?.contentWindow?.postMessage(
        {
          type: 'meridio-studio:viewport',
          height: Math.round(window.innerHeight - headerHeight()),
        },
        '*'
      );

    function handleMessage(event: MessageEvent) {
      const frame = frameRef.current;
      if (!frame || event.source !== frame.contentWindow) return;

      const message = event.data as StudioMessage | null;
      if (!message || typeof message !== 'object') return;

      switch (message.type) {
        case 'meridio-studio:height':
          if (typeof message.height !== 'number' || !Number.isFinite(message.height)) return;
          setFrameHeight(Math.max(400, Math.min(2400, Math.ceil(message.height))));
          // The frame answers its first height message once loaded: a good moment to send the viewport.
          tellViewport();
          return;

        case 'meridio-studio:started': {
          // Bring the whole game into view just under the header, so the timer is always visible.
          const top = frame.getBoundingClientRect().top + window.scrollY - headerHeight();
          if (Math.abs(window.scrollY - top) > 4)
            window.scrollTo({ top, behavior: scrollBehavior() });
          return;
        }

        case 'meridio-studio:enquiry': {
          const enquiry = document.getElementById('enquiry');
          if (!enquiry) {
            router.push('/contact');
            return;
          }
          requestEnquirySource('studio-game');
          window.scrollTo({
            top: enquiry.getBoundingClientRect().top + window.scrollY - headerHeight(),
            behavior: scrollBehavior(),
          });
          enquiry
            .querySelector<HTMLElement>('input, textarea, select')
            ?.focus({ preventScroll: true });
          return;
        }

        case 'meridio-studio:meet-team':
          router.push('/about#core-team-rail');
      }
    }

    window.addEventListener('message', handleMessage);
    window.addEventListener('resize', tellViewport);
    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('resize', tellViewport);
    };
  }, [router]);

  return (
    <section
      id="atelier-playground"
      aria-labelledby="atelier-playground-heading"
      className="bg-[#BFE0FA] pb-6 pt-2 sm:pb-10 sm:pt-4 lg:pt-0"
    >
      <Container className="mb-8 sm:mb-12">
        <div className="grid gap-5 border-b border-[rgba(24,29,38,0.12)] pb-8 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div className="space-y-4">
            <Eyebrow>STEP INTO THE STUDIO</Eyebrow>
            <h2 id="atelier-playground-heading" className="text-display-section max-w-[21ch]">
              What happens when every task lands on you?
            </h2>
          </div>
          <p className="text-body-lead max-w-[48ch] text-[var(--text-body)] lg:pb-1">
            Take a quick turn running the studio solo. Then bring in the team and see how the work
            moves together.
          </p>
        </div>
      </Container>
      {/* Phones and tablets: one fixed screen under the header, so nothing jumps between stages.
          Wider screens: the height the game reports. */}
      <iframe
        ref={frameRef}
        src="/games/meridio-studio.html"
        title="Meridio Studio interactive mini-game"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        loading="lazy"
        className="block h-[min(max(30rem,calc(100svh_-_var(--header-height-mobile))),51.25rem)] w-full border-0 min-[861px]:h-[var(--studio-frame-h)]"
        style={{ '--studio-frame-h': `${frameHeight}px` } as CSSProperties}
        onLoad={() =>
          frameRef.current?.contentWindow?.postMessage(
            { type: 'meridio-studio:request-height' },
            '*'
          )
        }
      />
    </section>
  );
}
