'use client';

import { openCommandPalette } from '@/components/Header/Header';
import { SocialButtons } from '@/components/SocialButtons/SocialButtons';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { SearchIcon } from 'lucide-react';
import { usePathname } from 'next/navigation';

/** The homepage has its own ending and a fixed palette, so this only shows on the other pages. */
export function Footer() {
  if (usePathname() === '/') {
    return null;
  }

  return (
    <footer className="site-width mt-12 flex flex-wrap items-center justify-between gap-4 border-t py-6">
      <SocialButtons />
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Search the site"
          onClick={openCommandPalette}
        >
          <SearchIcon aria-hidden="true" />
        </Button>
        <ThemeToggle />
      </div>
    </footer>
  );
}
