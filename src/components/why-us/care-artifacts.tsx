'use client';

import { motion, useInView } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { WHY_US_CARE_EXAMPLES as EX } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { EASE, usePrefersReducedMotion } from './shared';

/**
 * Small product-style cards that show each care promise in practice. They play when their step is
 * current and on screen, and reset while hidden so they play again next time.
 */
function usePlay(active: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = usePrefersReducedMotion();
  const t = (duration: number, delay = 0) => ({
    duration: reduce ? 0 : duration,
    delay: reduce ? 0 : delay,
    ease: EASE,
  });
  return { ref, play: reduce || (active && inView), t };
}

function ExampleCard({
  title,
  children,
  cardRef,
}: {
  title: string;
  children: ReactNode;
  cardRef: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={cardRef}
      className="w-full max-w-[26rem] rounded-[1rem] bg-[var(--surface-light)] text-left shadow-[0_0_0_1px_rgba(24,29,38,0.06),0_32px_64px_-32px_rgba(24,29,38,0.38),0_12px_24px_-14px_rgba(24,29,38,0.14)]"
    >
      <div className="flex items-center justify-between border-b border-[rgba(24,29,38,0.07)] px-5 py-3.5">
        <p className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-[var(--text-on-light)]">
          {title}
        </p>
        <span className="rounded-md bg-[var(--text-on-light)] px-2 py-1 text-[0.6875rem] font-medium leading-none text-white">
          {EX.badge}
        </span>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

function Tick({
  play,
  delay,
  t,
}: {
  play: boolean;
  delay: number;
  t: (d: number, delay?: number) => object;
}) {
  return (
    <svg viewBox="0 0 20 20" className="size-5">
      <motion.circle
        cx={10}
        cy={10}
        r={9}
        fill="#e3f1ea"
        initial={false}
        animate={{ scale: play ? 1 : 0 }}
        transition={t(0.35, delay)}
      />
      <motion.path
        d="M6 10.4l2.6 2.5L14 7.6"
        fill="none"
        stroke="#1f5a3a"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={t(0.4, delay + 0.15)}
      />
    </svg>
  );
}

const SIGNATURES = [
  'M4 30 C 14 6, 22 6, 24 22 S 34 40, 44 18 S 58 4, 62 24 S 74 34, 86 20 S 100 12, 112 26',
  'M4 26 C 12 10, 20 34, 30 18 S 44 6, 50 22 S 62 30, 72 14 S 90 10, 98 26 L 112 22',
];

/** Iron out ownership first: who owns what, agreed and signed before work starts. */
export function OwnershipExample({ active }: { active: boolean }) {
  const { ref, play, t } = usePlay(active);
  return (
    <ExampleCard title={EX.ownership.title} cardRef={ref}>
      <dl className="divide-y divide-[rgba(24,29,38,0.07)]">
        {EX.ownership.rows.map(([label, value], index) => (
          <div key={label} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[0.8125rem] text-[#5d626b]">{label}</dt>
            <dd className="flex items-center gap-2 text-[0.875rem] text-[var(--text-on-light)]">
              {value}
              <Tick play={play} delay={0.15 + index * 0.12} t={t} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {EX.ownership.signatures.map((who, index) => (
          <div key={who}>
            <svg viewBox="0 0 116 40" className="h-9 w-full">
              <motion.path
                d={SIGNATURES[index]}
                fill="none"
                stroke="var(--text-on-light)"
                strokeWidth={1.4}
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: play ? 1 : 0 }}
                transition={t(0.9, 0.8 + index * 0.5)}
              />
            </svg>
            <p className="mt-1 border-t border-[rgba(24,29,38,0.18)] pt-1.5 text-[0.75rem] text-[#5d626b]">
              {who}
            </p>
          </div>
        ))}
      </div>
    </ExampleCard>
  );
}

/** Price in full: the quote broken into its parts, and a change waiting for your OK. */
export function PriceExample({ active }: { active: boolean }) {
  const { ref, play, t } = usePlay(active);
  return (
    <ExampleCard title={EX.price.title} cardRef={ref}>
      <ul className="space-y-3">
        {EX.price.rows.map(([label, share], index) => (
          <li key={label} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
            <span className="text-[0.8125rem] text-[#5d626b]">{label}</span>
            <span className="h-2.5 rounded-full bg-[#e8eef7]">
              <motion.span
                className="block h-full origin-left rounded-full bg-[var(--text-on-light)]"
                style={{ width: `${share * 200}%`, maxWidth: '100%' }}
                initial={false}
                animate={{ scaleX: play ? 1 : 0 }}
                transition={t(0.9, 0.1 + index * 0.1)}
              />
            </span>
          </li>
        ))}
      </ul>
      <motion.div
        className="mt-5 rounded-[0.625rem] border border-[rgba(190,40,20,0.16)] bg-[#fff4f1] px-3.5 py-3"
        initial={false}
        animate={{ opacity: play ? 1 : 0, y: play ? 0 : 6 }}
        transition={t(0.5, 0.75)}
      >
        <p className="text-[0.8125rem] font-medium text-[var(--signature-coral)]">
          {EX.price.change}
        </p>
        <p className="mt-1 flex items-center gap-2 text-[0.8125rem] text-[var(--text-body)]">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#d9a441] opacity-60 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-[#d9a441]" />
          </span>
          {EX.price.changeStatus}
        </p>
      </motion.div>
    </ExampleCard>
  );
}

/** Check by hand: bulk checked line by line against the approved sample. */
export function CheckExample({ active }: { active: boolean }) {
  const { ref, play, t } = usePlay(active);
  return (
    <ExampleCard title={EX.check.title} cardRef={ref}>
      <div className="grid grid-cols-[1fr_5.5rem_3.5rem] items-center gap-y-2.5 text-[0.8125rem]">
        <span />
        {EX.check.columns.map((column) => (
          <span key={column} className="text-center text-[0.6875rem] leading-tight text-[#5d626b]">
            {column}
          </span>
        ))}
        {EX.check.rows.map(([label, status], index) => (
          <div key={label} className="contents">
            <span className="border-t border-[rgba(24,29,38,0.07)] pt-2.5 text-[var(--text-on-light)]">
              {label}
            </span>
            <span className="flex justify-center border-t border-[rgba(24,29,38,0.07)] pt-2.5">
              <Tick play={play} delay={0.1 + index * 0.1} t={t} />
            </span>
            <span className="flex justify-center border-t border-[rgba(24,29,38,0.07)] pt-2.5">
              {status === 'ok' ? (
                <Tick play={play} delay={0.6 + index * 0.12} t={t} />
              ) : (
                <motion.span
                  className="flex size-5 items-center justify-center rounded-full bg-[#ffe3dc] text-[0.75rem] font-semibold text-[var(--signature-coral)]"
                  initial={false}
                  animate={{ scale: play ? 1 : 0 }}
                  transition={t(0.35, 0.6 + index * 0.12)}
                >
                  !
                </motion.span>
              )}
            </span>
          </div>
        ))}
      </div>
      <motion.p
        className="mt-4 rounded-[0.625rem] bg-[#fff4f1] px-3.5 py-2.5 text-[0.8125rem] text-[var(--text-body)]"
        initial={false}
        animate={{ opacity: play ? 1 : 0, y: play ? 0 : 6 }}
        transition={t(0.5, 1.4)}
      >
        {EX.check.flagNote}
      </motion.p>
    </ExampleCard>
  );
}

const CLAIM_STYLES = {
  verified: 'bg-[#e3f1ea] text-[#1f5a3a]',
  pending: 'bg-[#fbefd9] text-[#7a4f08]',
  unverified: 'bg-[#eef0f2] text-[#4d525b]',
} as const;

/** Do not greenwash: each supplier claim, the evidence behind it, and what that means. */
export function ClaimsExample({ active }: { active: boolean }) {
  const { ref, play, t } = usePlay(active);
  return (
    <ExampleCard title={EX.claims.title} cardRef={ref}>
      <ul className="divide-y divide-[rgba(24,29,38,0.07)]">
        {EX.claims.rows.map(([claim, evidence, status], index) => (
          <li key={claim} className="flex items-center justify-between gap-4 py-3">
            <span>
              <span className="block text-[0.875rem] text-[var(--text-on-light)]">{claim}</span>
              <span className="block text-[0.75rem] text-[#6b7079]">{evidence}</span>
            </span>
            <motion.span
              className={cn(
                'shrink-0 rounded-full px-2.5 py-1 text-[0.6875rem] leading-none',
                CLAIM_STYLES[status]
              )}
              initial={false}
              animate={{ scale: play ? 1 : 0.6, opacity: play ? 1 : 0 }}
              transition={t(0.4, 0.2 + index * 0.18)}
            >
              {EX.claims.statusLabels[status]}
            </motion.span>
          </li>
        ))}
      </ul>
      <motion.p
        className="mt-2 border-t border-dashed border-[rgba(24,29,38,0.14)] pt-3 text-[0.8125rem] text-[var(--text-body)]"
        initial={false}
        animate={{ opacity: play ? 1 : 0 }}
        transition={t(0.5, 0.9)}
      >
        {EX.claims.note}
      </motion.p>
    </ExampleCard>
  );
}

/** Do not spin: regular updates, and the bad news early. */
export function UpdatesExample({ active }: { active: boolean }) {
  const { ref, play, t } = usePlay(active);
  return (
    <ExampleCard title={EX.updates.title} cardRef={ref}>
      <ol className="space-y-2.5">
        {EX.updates.items.map(([day, message, tone], index) => (
          <motion.li
            key={message}
            className={cn(
              'flex gap-3 rounded-[0.75rem] px-3 py-2.5',
              tone === 'flag' ? 'bg-[#fff4f1]' : 'bg-[#f2f6fc]'
            )}
            initial={false}
            animate={{ opacity: play ? 1 : 0, y: play ? 0 : 10 }}
            transition={t(0.5, 0.15 + index * 0.28)}
          >
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-text-on-light)] text-[0.6875rem] font-medium text-white">
              M
            </span>
            <span>
              <span className="block text-[0.6875rem] text-[#5d626b]">{day}</span>
              <span
                className={cn(
                  'block text-[0.8125rem] leading-[1.45]',
                  tone === 'flag' ? 'text-[var(--signature-coral)]' : 'text-[var(--text-on-light)]'
                )}
              >
                {message}
              </span>
            </span>
          </motion.li>
        ))}
      </ol>
    </ExampleCard>
  );
}

export const CARE_EXAMPLES = [
  OwnershipExample,
  PriceExample,
  CheckExample,
  ClaimsExample,
  UpdatesExample,
] as const;
