'use client';

import * as Dialog from '@radix-ui/react-dialog';
import * as RadixAccordion from '@radix-ui/react-accordion';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { MeridioLockup } from '@/components/brand/MeridioBrand';
import { ButtonLink } from '@/components/ui/Button';
import { HEADER_PRIMARY_CTA, PRIMARY_NAV_ITEMS } from '@/content/navigation';

export interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNavDrawer({ open, onOpenChange }: MobileNavDrawerProps) {
  const closeDrawer = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--surface-light)] text-[var(--text-on-light)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] lg:hidden"
        >
          <Menu aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--surface-dark)]/60 backdrop-blur-xs lg:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--surface-light)] text-[var(--text-on-light)] focus:outline-none lg:hidden"
        >
          <Dialog.Title className="sr-only">Main navigation</Dialog.Title>

          {/* Clean Light Top Header Bar */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--border-light)] bg-[var(--surface-light)] px-5">
            <Link
              href="/"
              onClick={closeDrawer}
              aria-label="Meridio home"
              className="inline-flex min-h-[2.75rem] items-center"
            >
              <MeridioLockup tone="dark" size="sm" />
            </Link>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--surface-light)] text-[var(--text-on-light)] transition-colors hover:bg-[var(--surface-soft)]"
              >
                <X aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {/* Scrollable Expandable Menu Groups */}
          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-4">
            <RadixAccordion.Root type="multiple" className="divide-y divide-[var(--border-light)]">
              {PRIMARY_NAV_ITEMS.map((item) => {
                if (item.href && !item.children) {
                  return (
                    <div key={item.id} className="py-1">
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        className="flex min-h-[3.5rem] items-center justify-between text-lg font-medium text-[var(--text-on-light)] transition-colors hover:text-[var(--accent-text-on-light)]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="h-4 w-4 text-[var(--text-on-light-muted)]"
                        />
                      </Link>
                    </div>
                  );
                }

                return (
                  <RadixAccordion.Item key={item.id} value={item.id} className="py-1">
                    <RadixAccordion.Header>
                      <RadixAccordion.Trigger className="group flex min-h-[3.5rem] w-full cursor-pointer items-center justify-between text-left text-lg font-medium text-[var(--text-on-light)] transition-colors hover:text-[var(--accent-text-on-light)]">
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="h-5 w-5 text-[var(--text-on-light-muted)] transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
                        />
                      </RadixAccordion.Trigger>
                    </RadixAccordion.Header>
                    <RadixAccordion.Content className="overflow-hidden">
                      <ul className="space-y-1 pb-4 pt-1">
                        {item.children?.map((child) => (
                          <li key={`${child.label}-${child.href}`}>
                            <Link
                              href={child.href}
                              onClick={closeDrawer}
                              className="block rounded-[var(--radius-input)] px-3 py-2.5 transition-colors hover:bg-[var(--surface-sand)]"
                            >
                              <span className="block text-[0.9375rem] font-medium text-[var(--text-on-light)]">
                                {child.label}
                              </span>
                              {child.description ? (
                                <span className="mt-0.5 block text-xs leading-relaxed text-[var(--text-on-light-muted)]">
                                  {child.description}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </RadixAccordion.Content>
                  </RadixAccordion.Item>
                );
              })}
            </RadixAccordion.Root>
          </nav>

          {/* Sticky Bottom Enquiry CTA */}
          <div className="shrink-0 border-t border-[var(--border-light)] bg-[var(--surface-elevated)] px-5 py-4">
            <ButtonLink
              href={HEADER_PRIMARY_CTA.href}
              variant="primary"
              size="lg"
              fullWidth
              onClick={closeDrawer}
            >
              {HEADER_PRIMARY_CTA.label}
            </ButtonLink>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
