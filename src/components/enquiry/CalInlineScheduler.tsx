'use client';

import { useEffect, useState } from 'react';

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  q?: unknown[][];
  ns?: Record<string, CalApi>;
  config?: { forwardQueryParams?: boolean };
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const EMBED_ID = 'my-cal-inline-15min';
const CAL_URL = 'https://app.cal.com/meridio/15min';

function getCalApi(): CalApi {
  if (window.Cal) return window.Cal;

  const queue = (api: CalApi, args: unknown[]) => {
    api.q = api.q ?? [];
    api.q.push(args);
  };
  const cal = ((...args: unknown[]) => {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q ?? [];
      const script = document.createElement('script');
      script.src = 'https://app.cal.com/embed/embed.js';
      script.async = true;
      document.head.appendChild(script);
      cal.loaded = true;
    }

    if (args[0] === 'init' && typeof args[1] === 'string') {
      const namespace = args[1];
      const api = ((...namespaceArgs: unknown[]) => queue(api, namespaceArgs)) as CalApi;
      cal.ns![namespace] = cal.ns![namespace] ?? api;
      queue(cal.ns![namespace], args);
      queue(cal, ['initNamespace', namespace]);
      return;
    }
    queue(cal, args);
  }) as CalApi;

  window.Cal = cal;
  return cal;
}

export function CalInlineScheduler() {
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const target = document.getElementById(EMBED_ID);
    if (!target) return;

    if (target.dataset.calRequested !== 'true') {
      target.dataset.calRequested = 'true';
      const cal = getCalApi();
      cal('init', '15min', { origin: 'https://app.cal.com' });
      cal.config = cal.config ?? {};
      cal.config.forwardQueryParams = true;
      cal.ns?.['15min']?.('inline', {
        elementOrSelector: `#${EMBED_ID}`,
        config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true', theme: 'light' },
        calLink: 'meridio/15min',
      });
      cal.ns?.['15min']?.('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
        theme: 'light',
      });
    }

    const observer = new MutationObserver(() => {
      if (target.querySelector('iframe')) setShowFallback(false);
    });
    observer.observe(target, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => {
      if (!target.querySelector('iframe')) setShowFallback(true);
    }, 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div>
      <div
        id={EMBED_ID}
        className={`${showFallback ? '' : 'min-h-[680px]'} w-full overflow-auto`}
      />
      {showFallback && (
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto my-16 block w-fit rounded-lg border border-[#181d26]/20 px-5 py-3 text-sm font-medium text-[#181d26] hover:border-[#181d26]"
        >
          Open booking calendar
        </a>
      )}
    </div>
  );
}
