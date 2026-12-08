'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { RULE_RECEIPT, type ReceiptLine } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { useStage } from './Stage';

const STATUS_INK: Record<ReceiptLine['status'], string> = {
  Checked: 'text-[#17703f]',
  Requested: 'text-[#8a5a00]',
  'No proof': 'text-[#b2361a]',
};

const mono = 'font-mono text-base leading-[1.55]';

function Rule() {
  return <div aria-hidden="true" className="my-5 border-t-2 border-dotted border-[#9a9aa1]" />;
}

/** A claims check, printed like a till receipt. Prints when it comes into view, or on demand. */
export function Receipt() {
  const [ref, stage] = useStage<HTMLDivElement>(0.35);
  const [prints, setPrints] = useState(0);
  const { receipt, again } = RULE_RECEIPT;

  return (
    <div ref={ref} data-stage={stage} className="mx-auto w-full max-w-[25rem]">
      {/* The printer's slot: a lit bar the paper feeds out of. */}
      <div aria-hidden="true" className="receipt-slot relative z-10 h-7 rounded-full" />
      <div className="-mt-3.5 overflow-hidden px-3 pb-10">
        <div key={prints} className="receipt-feed">
          <div className="receipt-shadow">
            <div className={cn('receipt-paper px-6 pt-9 pb-12 text-[#1d1f24] sm:px-8', mono)}>
              <p className="text-center font-semibold tracking-[0.2em]">MERIDIO</p>
              <p className="text-center">
                {receipt.title} · {receipt.project}
              </p>
              <Rule />
              <ul className="space-y-4">
                {receipt.lines.map((line) => (
                  <li key={line.claim}>
                    <p className="flex justify-between gap-4">
                      <span>{line.claim}</span>
                      <span className={cn('font-semibold uppercase', STATUS_INK[line.status])}>
                        {line.status}
                      </span>
                    </p>
                    <p className="text-[#55575e]">{line.note}</p>
                  </li>
                ))}
              </ul>
              <Rule />
              <p className="flex justify-between gap-4 font-semibold uppercase">
                <span>{receipt.total.label}</span>
                <span>{receipt.total.value}</span>
              </p>
              <Rule />
              {receipt.footer.map((line) => (
                <p key={line} className="text-center">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <Button variant="outline-light" size="lg" onClick={() => setPrints((n) => n + 1)}>
          {again}
        </Button>
      </div>
    </div>
  );
}
