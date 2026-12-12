import {
  builds,
  isExternal,
  mezairCompanions,
  mezairDesktop,
  spark,
  type PortfolioItem,
} from '@/lib/portfolio';
import { ArrowUpRightIcon } from 'lucide-react';

const projectGroups = [
  { title: 'Mezair', items: [mezairDesktop, ...mezairCompanions] },
  { title: 'Lexio and other projects', items: [...builds, spark] },
];

export function ProjectLink({ item }: { item: PortfolioItem }) {
  if (!item.href) {
    return (
      <span className="text-sm text-muted-foreground md:justify-self-end">{item.linkLabel}</span>
    );
  }
  return (
    <a
      href={item.href}
      rel={isExternal(item.href) ? 'noopener noreferrer' : undefined}
      className="site-link min-h-11 text-sm md:min-h-8 md:justify-self-end"
    >
      <span className="sr-only">{item.title}: </span>
      {item.linkLabel}
      {isExternal(item.href) && <ArrowUpRightIcon aria-hidden="true" className="size-4" />}
    </a>
  );
}

export function ProjectList({
  items,
  detailed = false,
}: {
  items: PortfolioItem[];
  detailed?: boolean;
}) {
  return (
    <ul className="divide-y border-y">
      {items.map((item) => (
        <li
          key={item.slug}
          id={`work-${item.slug}`}
          className="grid scroll-mt-20 items-baseline gap-2 py-5 target:bg-primary/8 md:grid-cols-[1fr_2fr_10rem] md:gap-6 md:py-6 lg:gap-8"
        >
          <div>
            <h3 className="text-xl font-semibold leading-tight tracking-tight lg:text-2xl">
              {item.title}
            </h3>
            {detailed && item.href && item.status && (
              <p className="mt-1 text-sm text-muted-foreground">{item.status}</p>
            )}
          </div>
          <p className="max-w-prose text-pretty leading-7 text-muted-foreground">
            {item.copy} {detailed && item.note}
          </p>
          <ProjectLink item={item} />
        </li>
      ))}
    </ul>
  );
}

export function ProjectGrid() {
  return (
    <main id="main-content" className="site-width py-10 md:py-16">
      <h1 className="page-title">Independent projects</h1>
      {projectGroups.map(({ title, items }) => (
        <section key={title} className="mt-12 md:mt-16">
          <h2 className="mb-5 text-3xl font-bold tracking-tight">{title}</h2>
          <ProjectList items={items} detailed />
        </section>
      ))}
    </main>
  );
}
