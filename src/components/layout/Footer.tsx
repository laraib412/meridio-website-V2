'use client';

import * as RadixAccordion from '@radix-ui/react-accordion';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { MeridioWordmark } from '@/components/brand/MeridioBrand';
import { Container } from '@/components/ui/Container';
import { ACTIVE_SOCIAL_LINKS, FOOTER_COLUMNS, FOOTER_CONTENT } from '@/content/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-light)] bg-[var(--surface-light)] text-[var(--text-on-light)]">
      {/* Grouped Directory Links — Desktop 4-Column Grid on Crisp White Canvas */}
      <div className="py-14 md:py-16">
        <Container>
          <nav
            aria-label="Footer navigation"
            className="hidden grid-cols-2 gap-10 md:grid lg:grid-cols-4"
          >
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.id} className="space-y-4">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                  {column.heading}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[2rem] items-center text-sm text-[var(--text-body)] transition-colors hover:text-[var(--accent-text-on-light)] hover:underline underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Mobile Collapsible Footer Accordions */}
          <nav aria-label="Footer navigation mobile" className="md:hidden">
            <RadixAccordion.Root
              type="multiple"
              className="divide-y divide-[var(--border-light)] border-b border-t border-[var(--border-light)]"
            >
              {FOOTER_COLUMNS.map((column) => (
                <RadixAccordion.Item key={column.id} value={column.id}>
                  <RadixAccordion.Header>
                    <RadixAccordion.Trigger className="group flex min-h-[3.25rem] w-full cursor-pointer items-center justify-between py-3 text-left font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                      <span>{column.heading}</span>
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
                      />
                    </RadixAccordion.Trigger>
                  </RadixAccordion.Header>
                  <RadixAccordion.Content className="overflow-hidden">
                    <ul className="space-y-2 pb-4 pt-1">
                      {column.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="inline-flex min-h-[2.5rem] items-center text-sm text-[var(--text-body)] transition-colors hover:text-[var(--accent-text-on-light)]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </RadixAccordion.Content>
                </RadixAccordion.Item>
              ))}
            </RadixAccordion.Root>
          </nav>
        </Container>
      </div>

      {/* Bottom Legal Bar & Active Social Accounts Only */}
      <div className="border-t border-[var(--border-light)] py-6">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/" aria-label="Meridio home" className="inline-flex items-center">
              <MeridioWordmark tone="dark" size="sm" />
            </Link>
            <p className="text-sm text-[var(--text-on-light-muted)]">
              © {currentYear} {FOOTER_CONTENT.legalEntity}
            </p>
          </div>

          {ACTIVE_SOCIAL_LINKS.length > 0 ? (
            <ul className="flex items-center gap-4">
              {ACTIVE_SOCIAL_LINKS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[var(--text-on-light-muted)] transition-colors hover:text-[var(--accent-text-on-light)]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </div>
    </footer>
  );
}
