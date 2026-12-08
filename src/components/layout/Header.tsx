'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { MeridioLockup } from '@/components/brand/MeridioBrand';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer';
import { HEADER_PRIMARY_CTA, PRIMARY_NAV_ITEMS, type NavGroupItem } from '@/content/navigation';
import { cn } from '@/lib/cn';

export function Header() {
  const pathname = usePathname();
  const [openMenuId, setOpenMenuId] = useState<NavGroupItem['id'] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const activeGroup = PRIMARY_NAV_ITEMS.find((item) => item.id === openMenuId && item.children);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openMenuId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuId]);

  const toggleMenu = (id: NavGroupItem['id']) => {
    setOpenMenuId((current) => (current === id ? null : id));
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 w-full bg-[var(--surface-light)] text-[var(--text-on-light)] transition-colors duration-200',
        scrolled || activeGroup
          ? 'border-b border-[var(--border-light)]'
          : 'border-b border-[var(--border-light)]/70'
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Meridio logo: the arch beside the name */}
        <Link
          href="/"
          aria-label="Meridio home"
          onClick={() => setOpenMenuId(null)}
          className="inline-flex min-h-[2.75rem] items-center rounded-sm"
        >
          <MeridioLockup tone="dark" size="md" animate />
        </Link>

        {/* Desktop primary navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            if (item.href && !item.children) {
              const isCurrent = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpenMenuId(null)}
                  className={cn(
                    'inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-input)] px-3.5 text-sm font-normal transition-colors',
                    isCurrent
                      ? 'font-medium text-[var(--text-on-light)] underline decoration-[var(--accent-primary)] underline-offset-8'
                      : 'text-[var(--text-body)] hover:text-[var(--text-on-light)]'
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openMenuId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`nav-panel-${item.id}`}
                onClick={() => toggleMenu(item.id)}
                className={cn(
                  'inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1.5 rounded-[var(--radius-input)] px-3.5 text-sm font-normal transition-colors',
                  isOpen
                    ? 'bg-[var(--surface-soft)] font-medium text-[var(--text-on-light)]'
                    : 'text-[var(--text-body)] hover:text-[var(--text-on-light)]'
                )}
              >
                <span>{item.label}</span>
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={cn(
                    'h-4 w-4 text-[var(--text-on-light-muted)] transition-transform duration-200 motion-reduce:transition-none',
                    isOpen && 'rotate-180 text-[var(--text-on-light)]'
                  )}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Distinct Terracotta Enquiry CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5">
          <ButtonLink
            href={HEADER_PRIMARY_CTA.href}
            variant="primary"
            size="sm"
            onClick={() => setOpenMenuId(null)}
            className="hidden lg:inline-flex"
          >
            {HEADER_PRIMARY_CTA.label}
          </ButtonLink>

          <ButtonLink
            href={HEADER_PRIMARY_CTA.href}
            variant="primary"
            size="sm"
            className="min-h-[2.5rem] px-3.5 text-xs sm:text-sm lg:hidden"
          >
            {HEADER_PRIMARY_CTA.label}
          </ButtonLink>

          <MobileNavDrawer open={mobileOpen} onOpenChange={setMobileOpen} />
        </div>
      </Container>

      {/* Desktop Full-Width Warm Atelier Ecru Dropdown Panel */}
      {activeGroup?.children ? (
        <div
          id={`nav-panel-${activeGroup.id}`}
          role="region"
          aria-label={`${activeGroup.label} links`}
          className="hidden border-t border-[var(--border-light)] bg-[var(--surface-light)] text-[var(--text-on-light)] shadow-sm lg:block"
        >
          <Container className="py-8">
            <div className="grid grid-cols-12 items-start gap-8">
              <div className="col-span-3 space-y-2 border-r border-[var(--border-light)] pr-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
                  {activeGroup.label}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                  One connected team across research, design, sampling and production coordination.
                </p>
              </div>
              <ul className="col-span-9 grid grid-cols-2 gap-4">
                {activeGroup.children.map((child) => (
                  <li key={`${child.label}-${child.href}`}>
                    <Link
                      href={child.href}
                      onClick={() => setOpenMenuId(null)}
                      className="group flex h-full flex-col justify-between rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-4 transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--surface-sand)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[0.9375rem] font-semibold text-[var(--text-on-light)]">
                          {child.label}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="h-4 w-4 shrink-0 text-[var(--text-on-light-muted)] transition-colors group-hover:text-[var(--accent-text-on-light)]"
                        />
                      </div>
                      {child.description ? (
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                          {child.description}
                        </p>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
