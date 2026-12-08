import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  builds,
  isExternal,
  mezairCompanions,
  mezairDesktop,
  mezairSite,
  universityWork,
  type PortfolioItem,
} from '@/lib/portfolio';
import { cn } from '@/lib/utils';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  BrainIcon,
  CompassIcon,
  ExternalLinkIcon,
  GaugeIcon,
  ShieldCheckIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { RangeMap } from '../RangeMap/RangeMap';
import { SocialButtons } from '../SocialButtons/SocialButtons';

type PostPreview = {
  title: string;
  id: string;
  summary: string;
};

const practices = [
  {
    icon: CompassIcon,
    title: 'Deciding what to build',
    copy: 'I look at what people could do with the right software and prototype the hardest part of the idea first.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'AWS architecture',
    copy: 'I estimate costs at expected usage and check what the team will need to monitor and support.',
  },
  {
    icon: GaugeIcon,
    title: 'Release and support',
    copy: 'I agree with the team on how to check a release, how to roll back and who responds if something fails.',
  },
  {
    icon: BrainIcon,
    title: 'Applied AI',
    copy: 'I test AI features on examples from the task people are doing and check how they can spot and correct mistakes.',
  },
];

const container = 'mx-auto w-[calc(100%-2rem)] max-w-6xl md:w-[calc(100%-3rem)]';

function SectionIntro({
  title,
  copy,
  size = 'md',
  id,
}: {
  title: string;
  copy: string;
  size?: 'lg' | 'md' | 'sm';
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      <h2
        id={id}
        className={cn(
          'text-balance font-extrabold tracking-tight text-foreground',
          size === 'lg' && 'text-4xl md:text-6xl',
          size === 'md' && 'text-3xl md:text-5xl',
          size === 'sm' && 'text-3xl md:text-4xl'
        )}
      >
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">{copy}</p>
    </div>
  );
}

function EvidenceNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-3xl rounded-lg border bg-accent/10 px-3 py-2 text-sm font-medium leading-6 text-foreground">
      {children}
    </p>
  );
}

function DomainTags({ item }: { item: PortfolioItem }) {
  return (
    <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
      <span className="sr-only">Domains: </span>
      {item.domains.join(' · ')}
    </p>
  );
}

function EvidenceLink({ item, className }: { item: PortfolioItem; className?: string }) {
  if (!item.href) {
    return (
      <span className={cn('text-sm font-bold text-muted-foreground', className)}>
        {item.linkLabel}
      </span>
    );
  }
  const external = isExternal(item.href);
  return (
    <a
      href={item.href}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-bold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/60',
        className
      )}
    >
      <span className="sr-only">{item.title}: </span>
      {item.linkLabel}
      {external ? <ExternalLinkIcon aria-hidden="true" className="size-3.5" /> : null}
    </a>
  );
}

function WorkMap({
  scope,
  id,
  label,
}: {
  scope: 'independent' | 'university';
  id: string;
  label: string;
}) {
  return (
    <details id={id} className="group mt-8 max-w-2xl scroll-mt-20 rounded-lg border bg-card">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDownIcon aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
      </summary>
      <div className="border-t p-4 sm:p-5">
        <RangeMap scope={scope} />
      </div>
    </details>
  );
}

export function Welcome({ posts = [] }: { posts?: PostPreview[] }) {
  return (
    <main id="main-content">
      <section
        aria-labelledby="home-title"
        className="border-b bg-[radial-gradient(circle_at_86%_0,color-mix(in_oklab,var(--primary),transparent_86%),transparent_28rem),linear-gradient(180deg,color-mix(in_oklab,var(--muted),transparent_10%),transparent_38rem)]"
      >
        <div
          className={cn(
            container,
            'grid gap-8 py-12 sm:gap-12 md:py-24 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center'
          )}
        >
          <div className="min-w-0">
            <Badge variant="secondary" className="mb-5">
              Senior developer at Lancaster University
            </Badge>
            <h1
              id="home-title"
              className="max-w-3xl text-balance text-4xl font-black leading-[1.02] tracking-tight text-foreground sm:text-5xl md:text-6xl"
            >
              From idea to working software
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              I help teams decide what to build, shape the architecture, and ship software they can
              run and improve. My work spans AI tools, mobile platforms, and research software.
            </p>
            <nav
              aria-label="Explore work"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <Link href="#platforms" className={buttonVariants({ size: 'lg' })}>
                Lancaster University work
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
              >
                Independent projects
              </Link>
            </nav>
          </div>

          <div className="min-w-0 rounded-xl border bg-card/80 p-4 shadow-xl shadow-foreground/5 sm:p-5">
            <h2 className="mb-4 font-mono text-xs font-black uppercase tracking-widest text-accent">
              Range map
            </h2>
            <RangeMap scope="all" />
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-16" aria-label="Independent work">
        <section className="scroll-mt-16 border-b" id="open-source">
          <div className={cn(container, 'py-16 md:py-20')}>
            <div
              className="grid scroll-mt-20 items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"
              id={`work-${mezairDesktop.slug}`}
            >
              <div>
                <SectionIntro title={mezairDesktop.title} copy={mezairDesktop.copy} />
                <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                  {mezairDesktop.note}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a href={mezairDesktop.href} className={buttonVariants({ size: 'lg' })}>
                    Get started with Mezair Desktop
                    <ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
                  </a>
                  <a
                    href={mezairSite}
                    className="rounded-sm text-sm font-bold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/60"
                  >
                    Visit mezair.dev
                  </a>
                </div>
              </div>
              <Image
                src="/mezair-desktop.webp"
                alt="Mezair Desktop showing a completed Codex run, changed files, and the option to review the changes"
                width={2880}
                height={1800}
                sizes="(min-width: 1200px) 664px, (min-width: 1024px) 55vw, calc(100vw - 2rem)"
                className="h-auto w-full rounded-xl border shadow-lg shadow-foreground/10"
              />
            </div>

            <span id="work-anvil-registry" className="mt-12 block" aria-hidden="true" />
            <ul
              className="grid gap-6 border-t pt-6 sm:grid-cols-2 lg:gap-12"
              aria-label="Other Mezair projects"
            >
              {mezairCompanions.map((item) => (
                <li key={item.slug} id={`work-${item.slug}`}>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                    {item.copy}
                  </p>
                  <EvidenceLink item={item} className="mt-3" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={cn(container, 'py-16 md:py-20')}>
          <SectionIntro
            title="Lexio and other builds"
            copy="I started Lexio to build small apps and test ideas for AI workflows and developer tools."
          />
          <div className="mt-10 flex flex-col border-t">
            {builds.map((item) => (
              <article
                className="grid scroll-mt-20 gap-4 border-b py-8 transition-colors target:bg-primary/8 md:grid-cols-[14rem_1fr] md:gap-10"
                id={`work-${item.slug}`}
                key={item.slug}
              >
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
                    {item.type}
                  </p>
                  <h3 className="text-3xl font-extrabold leading-none">{item.title}</h3>
                  <DomainTags item={item} />
                  <EvidenceLink item={item} className="mt-2" />
                </div>
                <div className="min-w-0">
                  <p className="max-w-3xl text-base leading-7 text-muted-foreground">{item.copy}</p>
                  <EvidenceNote>{item.note}</EvidenceNote>
                </div>
              </article>
            ))}
          </div>
          <WorkMap scope="independent" id="range" label="Independent projects by domain" />
          <Link
            href="/projects"
            className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/60"
          >
            All independent projects
            <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </Link>
        </section>

        <section className={cn(container, 'scroll-mt-16 border-t py-20')} id="writing">
          <SectionIntro
            size="sm"
            title="Notes from the workbench"
            copy="My personal notes on building software, using AI and shipping independent projects."
          />
          {posts.length > 0 ? (
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {posts.map((post) => (
                <Link href={`/blog/posts/${post.id}`} key={post.id}>
                  <Card className="h-full transition-transform hover:-translate-y-1 hover:bg-muted/35">
                    <CardHeader>
                      <CardTitle>{post.title}</CardTitle>
                      <CardDescription>{post.summary}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="mt-8 max-w-xl">
              <CardContent>Writing is warming up. Markdown goes here.</CardContent>
            </Card>
          )}
        </section>
      </section>

      <div className="border-y bg-muted/45">
        <section
          className={cn(container, 'scroll-mt-16 py-20')}
          id="platforms"
          aria-labelledby="university-title"
        >
          <SectionIntro
            id="university-title"
            size="lg"
            title="Lancaster University work"
            copy="Selected projects from my role in Lancaster University’s Innovation team, spanning student services, applied AI, and research software."
          />
          <div className="mt-10 grid border-t border-l md:grid-cols-2 lg:grid-cols-3">
            {universityWork.map((item) => (
              <article
                className="flex scroll-mt-20 flex-col border-r border-b p-6 transition-colors target:bg-primary/8"
                id={`work-${item.slug}`}
                key={item.slug}
              >
                <div className="flex items-center justify-between gap-4">
                  <item.icon aria-hidden="true" className="text-primary" />
                  <DomainTags item={item} />
                </div>
                <p className="mt-7 text-xs font-extrabold uppercase tracking-wide text-primary">
                  {item.type}
                </p>
                <h3 className="mt-2 text-2xl font-bold leading-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                <EvidenceNote>{item.note}</EvidenceNote>
                <EvidenceLink item={item} className="mt-auto pt-5" />
              </article>
            ))}
          </div>
          <WorkMap scope="university" id="university-range" label="University projects by domain" />
        </section>
      </div>

      <section className={cn(container, 'scroll-mt-16 py-20')} id="experience">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionIntro
              size="sm"
              title="How I work"
              copy="I plan for what happens after launch. The team should know how to deploy the service, diagnose a problem, and adapt it as their needs change."
            />
            <p className="mt-6 max-w-3xl border-l-2 border-accent pl-4 text-sm leading-7 text-muted-foreground">
              AWS Certified Solutions Architect - Professional
            </p>
            <Link
              href="/technical-leadership"
              className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/60"
            >
              More on technical leadership
              <ArrowRightIcon aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <dl className="grid content-start border-t border-l sm:grid-cols-2" id="technical-work">
            {practices.map(({ icon: Icon, title, copy }) => (
              <div className="border-r border-b p-6" key={title}>
                <dt className="flex items-center gap-3 text-lg font-bold leading-tight">
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                  {title}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-2rem)] max-w-4xl py-16 text-center md:w-[calc(100%-3rem)]">
        <Separator className="mb-12" />
        <h2 className="text-balance text-4xl font-extrabold tracking-tight md:text-5xl">
          Follow my independent work
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">
          Find the code, write-ups and videos from my independent projects.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/blog" className={buttonVariants()}>
            Read the writing
            <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </Link>
          <SocialButtons />
        </div>
      </section>
    </main>
  );
}
