import PostLink from '@/components/BlogCard/CardGradient';
import { MezairProjects } from '@/components/ProjectList/MezairProjects';
import { ProjectList } from '@/components/ProjectList/ProjectList';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { builds, universityWork } from '@/lib/portfolio';
import { cn } from '@/lib/utils';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { RangeMap } from '../RangeMap/RangeMap';
import { SocialButtons } from '../SocialButtons/SocialButtons';

type PostPreview = {
  title: string;
  id: string;
  summary: string;
};

export function Welcome({ posts = [] }: { posts?: PostPreview[] }) {
  return (
    <main id="main-content">
      <section
        aria-labelledby="home-title"
        className="border-b bg-[radial-gradient(circle_at_86%_0,color-mix(in_oklab,var(--primary),transparent_86%),transparent_28rem),linear-gradient(180deg,color-mix(in_oklab,var(--muted),transparent_10%),transparent_38rem)]"
      >
        <div className="site-width grid gap-8 py-12 sm:gap-12 md:py-24 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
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

          <div
            id="range"
            className="min-w-0 scroll-mt-20 rounded-xl border bg-card/80 p-4 shadow-xl shadow-foreground/5 sm:p-5 max-lg:max-w-xl"
          >
            <h2 className="mb-4 font-mono text-xs font-black uppercase tracking-widest text-accent">
              Range map
            </h2>
            <RangeMap scope="all" />
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-16" aria-label="Independent work">
        <MezairProjects />

        <section className="site-width py-12 md:py-16">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="section-title">Lexio and other projects</h2>
            <Link href="/projects" className="site-link text-sm">
              All independent projects
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ProjectList items={builds} />
        </section>

        <section
          className="site-width grid scroll-mt-20 gap-5 pb-12 md:grid-cols-[1fr_2fr] md:gap-10 md:pb-16"
          id="writing"
        >
          <div>
            <h2 className="section-title">Writing</h2>
            <Link href="/blog" className="site-link mt-2 min-h-11 text-sm">
              All posts <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
          {posts.length > 0 ? (
            <ul className="divide-y border-y">
              {posts.map((post) => (
                <li key={post.id}>
                  <PostLink id={post.id} title={post.title} summary={post.summary} heading="h3" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No posts yet.</p>
          )}
        </section>
      </section>

      <section
        className="scroll-mt-16 border-y bg-muted/60 py-12 md:py-16"
        id="platforms"
        aria-labelledby="university-title"
      >
        <div id="university-range" className="site-width scroll-mt-20">
          <h2 id="university-title" className="section-title">
            Lancaster University work
          </h2>
          <p className="mt-4 mb-8 max-w-prose text-lg leading-7 text-muted-foreground">
            These are projects I work on as part of Lancaster University&apos;s Innovation team.
          </p>
          <ProjectList items={universityWork} detailed />
        </div>
      </section>

      <section
        className="site-width grid scroll-mt-16 gap-5 py-12 md:grid-cols-[1fr_2fr] md:gap-10 md:py-16"
        id="experience"
      >
        <h2 className="section-title">How I work</h2>
        <div id="technical-work" className="max-w-prose space-y-4 leading-7 text-muted-foreground">
          <p>
            I prototype the part I&apos;m least sure about first. For an AI feature, I use examples
            from the task and check how people can spot and correct mistakes.
          </p>
          <p>
            Before launch, I estimate what the service will cost to run on AWS. We agree who
            responds to alerts and practise rolling back a release.
          </p>
          <Link href="/technical-leadership" className="site-link">
            Technical leadership <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
          <p className="text-sm">AWS Certified Solutions Architect - Professional</p>
        </div>
      </section>

      <footer className="site-width flex flex-wrap items-center justify-between gap-4 border-t py-8">
        <Link href="/contact" className="site-link">
          Contact me <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
        <SocialButtons />
      </footer>
    </main>
  );
}
