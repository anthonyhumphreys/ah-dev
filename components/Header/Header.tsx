'use client';

import { ThemeToggle } from '@/components/ThemeToggle';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { youtubeUrl } from '@/lib/brand';
import { cn } from '@/lib/utils';
import { CommandIcon, MenuIcon, ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import brandIcon from '@/app/icon.png';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Independent work', href: '/projects' },
  { label: 'Lancaster University', href: '/#platforms' },
  { label: 'Leadership', href: '/technical-leadership' },
  { label: 'Writing', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'YouTube', href: youtubeUrl, external: true },
];

function isActive(pathname: string, href: string) {
  if (href.includes('#')) {
    return false;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderWithProjectsMenu() {
  const pathname = usePathname() ?? '/';
  const openCommandPalette = () =>
    window.dispatchEvent(new Event('portfolio:open-command-palette'));

  return (
    <header className="sticky top-0 z-40 border-b bg-background/86 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-[calc(100%-2rem)] max-w-6xl items-center justify-between gap-4 md:w-[calc(100%-3rem)]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold tracking-tight text-foreground underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Image src={brandIcon} width={32} height={32} alt="" className="rounded-md" />
          Anthony Humphreys
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);

            return (
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'sm' }),
                  'text-muted-foreground hover:text-foreground',
                  active &&
                    'text-foreground underline decoration-primary decoration-2 underline-offset-8'
                )}
                key={item.label}
              >
                {item.label}
                {item.external && <ArrowUpRightIcon aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Open command palette"
            className="hidden lg:inline-flex"
            onClick={openCommandPalette}
          >
            <CommandIcon aria-hidden="true" />
          </Button>
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={<Button type="button" variant="outline" size="icon" className="lg:hidden" />}
            >
              <MenuIcon aria-hidden="true" />
              <span className="sr-only">Open navigation</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(22rem,85vw)]">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
                <SheetDescription>Move around Anthony Humphreys&apos; portfolio.</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-2 px-4" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);

                  return (
                    <SheetClose
                      key={item.label}
                      render={<Link href={item.href} aria-current={active ? 'page' : undefined} />}
                    >
                      <span
                        className={cn(
                          buttonVariants({ variant: 'ghost', size: 'lg' }),
                          'w-full justify-start',
                          active &&
                            'bg-muted text-foreground underline decoration-primary decoration-2 underline-offset-8'
                        )}
                      >
                        {item.label}
                        {item.external && <ArrowUpRightIcon aria-hidden="true" />}
                      </span>
                    </SheetClose>
                  );
                })}
                <Button
                  type="button"
                  variant="outline"
                  className="justify-start"
                  onClick={openCommandPalette}
                >
                  Search the site
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
