'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ROOM, ROOM_PEOPLE, ROOM_TABS, type RoomTabId } from '@/content/client-room';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '../Stage';
import { Avatar, StatusPill, ui } from './parts';
import {
  MessagesView,
  MoodboardView,
  OverviewView,
  ReportView,
  TimelineView,
  WhiteboardView,
} from './views';

const VIEWS: Record<RoomTabId, () => React.JSX.Element> = {
  overview: OverviewView,
  timeline: TimelineView,
  moodboard: MoodboardView,
  whiteboard: WhiteboardView,
  messages: MessagesView,
  report: ReportView,
};

/** How long each view stays up while the room plays through on its own. */
const DWELL_MS = 6500;

/**
 * A working demo of a client workspace. While it's on screen it walks through its views on its
 * own; pointing at it pauses, and choosing a tab hands control to you for good.
 */
export function ClientRoom() {
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState<RoomTabId>('overview');
  const [auto, setAuto] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return;
    setAuto(true);
    const io = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && visible && !paused;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const i = ROOM_TABS.findIndex((tab) => tab.id === active);
      setActive(ROOM_TABS[(i + 1) % ROOM_TABS.length]!.id);
    }, DWELL_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);

  useEffect(() => {
    const i = ROOM_TABS.findIndex((tab) => tab.id === active);
    const tab = tabRefs.current[i];
    const bar = tab?.parentElement;
    if (!tab || !bar || bar.scrollWidth <= bar.clientWidth) return;
    const left = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
    bar.scrollTo?.({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [active]);

  const choose = (id: RoomTabId) => {
    setAuto(false);
    setActive(id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const i = ROOM_TABS.findIndex((tab) => tab.id === active);
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    let next: number | undefined;
    if (step) next = (i + step + ROOM_TABS.length) % ROOM_TABS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = ROOM_TABS.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    choose(ROOM_TABS[next]!.id);
    tabRefs.current[next]?.focus();
  };

  const View = VIEWS[active];

  return (
    <div
      ref={rootRef}
      data-room-running={running ? 'true' : 'false'}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      className="room-window overflow-hidden rounded-[1.25rem] bg-white font-sans text-[var(--text-on-light)] lg:rounded-[1.5rem]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--grey-200)] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <p className={ui.label}>{ROOM.client}</p>
          <p className={cn(ui.big, 'text-[1.375rem] leading-tight')}>{ROOM.project}</p>
        </div>
        <div className="flex items-center gap-4">
          <StatusPill label={ROOM.status} />
          <span className="hidden -space-x-2 sm:flex">
            {ROOM_PEOPLE.map((p) => (
              <Avatar key={p.id} who={p.id} className="ring-2 ring-white" />
            ))}
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Inside a project"
        onKeyDown={onKeyDown}
        className="room-tabs flex gap-1 overflow-x-auto border-b border-[var(--grey-200)] px-2 sm:px-4"
      >
        {ROOM_TABS.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`room-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`room-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(tab.id)}
              className={cn(
                'relative shrink-0 cursor-pointer px-3 py-3.5 text-[0.9375rem] font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--text-on-light)] sm:px-4',
                selected
                  ? 'text-[var(--text-on-light)]'
                  : 'text-[var(--grey-600)] hover:text-[var(--text-on-light)]'
              )}
            >
              {tab.label}
              {selected ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0 h-0.5 overflow-hidden rounded-full bg-[var(--grey-200)] sm:inset-x-4"
                >
                  <span
                    key={`${tab.id}-${running}`}
                    className={cn(
                      'block h-full rounded-full bg-[var(--text-on-light)]',
                      running && 'room-tab-progress'
                    )}
                    style={running ? { animationDuration: `${DWELL_MS}ms` } : undefined}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        key={active}
        role="tabpanel"
        id={`room-panel-${active}`}
        aria-labelledby={`room-tab-${active}`}
        tabIndex={0}
        className="h-[38rem] overflow-hidden p-4 sm:h-[34rem] sm:p-6 lg:p-8"
      >
        <View />
      </div>
    </div>
  );
}
