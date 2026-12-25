'use client';

import { cn } from '@/lib/utils';
import { SearchIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Work', href: '/#products', section: '/projects' },
  { label: 'Writing', href: '/blog', section: '/blog' },
  { label: 'About', href: '/about', section: '/about' },
  { label: 'Contact', href: '/contact', section: '/contact' },
];

const linkClass =
  'inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-poster-paper';

export function openCommandPalette() {
  window.dispatchEvent(new Event('portfolio:open-command-palette'));
}

export function Header() {
  const pathname = usePathname() ?? '/';

  return (
    <header className="bg-poster-ink text-poster-paper">
      <div className="flex h-16 items-center justify-between gap-4 px-[18px] text-base min-[801px]:px-7 min-[801px]:text-lg">
        <Link
          href="/"
          className={cn(linkClass, 'font-semibold')}
          aria-label="Anthony Humphreys, home"
        >
          Anthony<span className="hidden min-[480px]:inline">&nbsp;Humphreys</span>
        </Link>
        <div className="flex items-center gap-[15px] min-[801px]:gap-[26px]">
          <nav aria-label="Primary navigation" className="contents">
            {navItems.map(({ label, href, section }) => {
              const active = pathname === section || pathname.startsWith(`${section}/`);

              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    linkClass,
                    active && 'underline decoration-poster-orange decoration-3'
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            aria-label="Search the site"
            aria-keyshortcuts="Control+k Meta+k"
            title="Search the site (Ctrl+K or ⌘K)"
            className={cn(
              linkClass,
              'hidden size-11 cursor-pointer justify-center min-[801px]:inline-flex'
            )}
            onClick={openCommandPalette}
          >
            <SearchIcon aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
