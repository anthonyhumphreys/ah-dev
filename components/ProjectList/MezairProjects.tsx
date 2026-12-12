import { buttonVariants } from '@/components/ui/button';
import { mezairCompanions, mezairDesktop, mezairSite } from '@/lib/portfolio';
import { ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';

export function MezairProjects({ detailed = false }: { detailed?: boolean }) {
  return (
    <section
      id="open-source"
      aria-label="Mezair projects"
      className="site-width scroll-mt-16 border-b py-10 md:py-14"
    >
      <div
        id={`work-${mezairDesktop.slug}`}
        className="grid scroll-mt-20 items-center gap-7 md:grid-cols-[0.85fr_1.15fr] lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"
      >
        <div>
          <h2 className="text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            {mezairDesktop.title}
          </h2>
          <p className="mt-4 max-w-prose text-pretty text-lg leading-7">{mezairDesktop.copy}</p>
          <p className="mt-3 max-w-prose text-pretty leading-7 text-muted-foreground">
            {mezairDesktop.note}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={mezairDesktop.href} className={buttonVariants({ size: 'lg' })}>
              Get started<span className="sr-only"> with Mezair Desktop</span>
              <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
            </a>
            <a href={mezairSite} className="site-link min-h-11 text-sm">
              mezair.dev
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <Image
          src="/mezair-desktop.webp"
          loading="eager"
          alt="Mezair Desktop showing a completed Codex run, changed files, and the option to review the changes"
          width={2880}
          height={1800}
          sizes="(min-width: 1200px) 658px, (min-width: 768px) 55vw, calc(100vw - 2rem)"
          className="h-auto w-full rounded-xl shadow-lg shadow-foreground/10"
        />
      </div>

      <ul
        id="work-anvil-registry"
        aria-label="Other Mezair projects"
        className="mt-8 grid scroll-mt-20 gap-5 sm:grid-cols-2 sm:gap-8 lg:gap-14"
      >
        {mezairCompanions.map((item) => (
          <li key={item.slug} id={`work-${item.slug}`} className="scroll-mt-20 target:bg-primary/8">
            <h3 className="text-lg tracking-tight">
              <a href={item.href} className="site-link min-h-11" rel="noopener noreferrer">
                {item.title}
                <span className="sr-only"> documentation</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4" />
              </a>
            </h3>
            <p className="max-w-prose text-pretty text-sm leading-6 text-muted-foreground">
              {item.copy} {detailed && item.note}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
