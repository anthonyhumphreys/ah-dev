import { SocialProviderLinks } from '@/components/SocialButtons/SocialButtons';
import {
  builds,
  isExternal,
  mezairCompanions,
  mezairSite,
  universityWork,
  type PortfolioItem,
} from '@/lib/portfolio';
import { cn } from '@/lib/utils';
import type { PostMeta } from '@/utils/posts';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { HorseMark } from './art';
import { AuroraSky } from './AuroraSky';
import { DuckCheckIn } from './DuckCheckIn';
import { GoblinTable } from './GoblinTable';
import styles from './Home.module.css';
import { IcebergRadar } from './IcebergRadar';
import { PackageGate } from './PackageGate';
import { Poster } from './Poster';
import { SaggingWords } from './SaggingWords';

const QUOTED_POST = 'how-i-use-codex';

const projects = new Map(
  [...universityWork, ...builds, ...mezairCompanions].map((item) => [item.slug, item])
);

function linkTo(slug: string) {
  return projects.get(slug)?.href ?? '/projects';
}

const things: { group: PortfolioItem['group']; heading: string; items: Thing[] }[] = [
  {
    group: 'university',
    heading: 'At Lancaster University',
    items: [
      {
        slug: 'luca',
        subject: 'Job interviews.',
        copy: 'LUCA lets Lancaster students practise with an AI assistant before the real thing.',
        colour: 'var(--ice)',
      },
      {
        slug: 'sustainable-packaging',
        subject: 'Cardboard.',
        copy: 'A tool that helps online retailers choose packaging by cost, impact and regulation.',
        colour: '#d9a766',
      },
      {
        slug: 'prob-ai',
        subject: 'Probability.',
        copy: 'The website for Prob_AI, an EPSRC-funded AI research programme.',
        colour: 'var(--npm)',
      },
    ],
  },
  {
    group: 'build',
    heading: 'On my own time',
    items: [
      {
        slug: 'jobmatch-ai',
        subject: 'Job hunting.',
        copy: 'JobMatch AI reads your CV and looks for roles that fit.',
        colour: 'var(--ice)',
      },
      {
        slug: 'lexio',
        subject: 'Odds and ends.',
        copy: 'Lexio is my studio for small apps, prototypes and custom software.',
        colour: 'var(--gob)',
      },
    ],
  },
];

type Thing = { slug: string; subject: string; copy: string; colour: string };

function ThingRow({ slug, subject, copy, colour }: Thing) {
  const href = linkTo(slug);
  return (
    <a
      id={`work-${slug}`}
      href={href}
      rel={isExternal(href) ? 'noopener noreferrer' : undefined}
      className={styles.thing}
      style={{ '--c': colour } as CSSProperties}
    >
      <span className={styles.big}>{subject}</span> <span>{copy}</span>
    </a>
  );
}

function ProjectLink({ slug, children }: { slug: string; children: string }) {
  return (
    <a href={linkTo(slug)} rel="noopener noreferrer" className={styles.go}>
      {children}
    </a>
  );
}

export function Home({ posts = [] }: { posts?: Pick<PostMeta, 'id' | 'title'>[] }) {
  return (
    <main id="main-content" className={styles.home}>
      <div data-runway className={styles.runway}>
        <div className={styles.poster}>
          <Poster />
          <div className={styles.by}>
            <p>
              I’m Anthony Humphreys. By day, I’m a senior developer at Lancaster University, working
              on iLancaster and pushing the frontier with the Innovation team: AI interview
              practice, iceberg maps, northern lights. By night, it’s open source. Same itch, more
              goblins.
            </p>
          </div>
        </div>
      </div>

      <div id="products">
        <section
          id="open-source"
          aria-labelledby="mezair-title"
          className={cn(styles.scene, styles.horse)}
        >
          <span id="work-mezair-desktop" className={styles.anchor} />
          <span id="work-mezair-cloud" className={styles.anchor} />
          <h2 id="mezair-title">Yes, it’s a&nbsp;horse.</h2>
          <div className={styles.row}>
            <div className={styles.copy}>
              <div className={styles.mark}>
                <HorseMark />
              </div>
              <p>
                Mezair runs Codex, Claude Code and your other coding agents in one free, open-source
                desktop app. It’s the biggest thing I build outside work.
              </p>
              <a href={mezairSite} className={cn(styles.btn, styles.linkBtn)}>
                Go to mezair.dev
              </a>
            </div>
            <div className={styles.fan}>
              <Image
                src="/home/mezair-factories.webp"
                alt="Mezair’s list of agent tasks, two of them waiting for approval"
                width={640}
                height={1030}
              />
              <Image
                src="/home/mezair-companion.webp"
                alt="Mezair’s iPhone companion showing running tasks"
                width={640}
                height={782}
              />
              <Image
                src="/home/mezair-mesh.webp"
                alt="Live output from a Mezair job running on another computer"
                width={640}
                height={527}
              />
            </div>
          </div>
        </section>

        <section
          id="work-gmprentice"
          aria-labelledby="goblin-title"
          className={cn(styles.scene, styles.goblinScene)}
        >
          <GoblinTable>
            <h2 id="goblin-title">The goblin has a question.</h2>
            <p>
              Players never do what you planned for. I built GMprentice so game masters can practise
              with AI players before facing real ones.{' '}
              <ProjectLink slug="gmprentice">Try GMprentice</ProjectLink>
            </p>
          </GoblinTable>
        </section>

        <section
          id="work-mezair-registry"
          aria-labelledby="npm-title"
          className={cn(styles.scene, styles.npm)}
        >
          <span id="work-anvil-registry" className={styles.anchor} />
          <PackageGate>
            <h2 id="npm-title">That’s a lot of trust for one command.</h2>
            <p>
              Mezair Registry sits in front of npm and checks every package against your team’s
              policy before it gets anywhere near your laptop.{' '}
              <ProjectLink slug="mezair-registry">Put a gate on it</ProjectLink>
            </p>
          </PackageGate>
        </section>
      </div>

      <div id="platforms">
        <section
          id="work-ilancaster"
          aria-labelledby="ilancaster-title"
          className={cn(styles.scene, styles.uni)}
        >
          <span id="university-range" className={styles.anchor} />
          <div className={styles.copy}>
            <h2 id="ilancaster-title">Duck, duck, check&nbsp;in.</h2>
            <p>
              iLancaster is Lancaster University’s campus app, and the thing I work on most. It
              helps students with the everyday stuff of university life, and we co-create it with
              them. <ProjectLink slug="ilancaster">More on iLancaster</ProjectLink>
            </p>
          </div>
          <DuckCheckIn />
          <small className={styles.toy}>Toy app. The real one has fewer ducks.</small>
        </section>

        <section
          id="work-icehunter"
          aria-labelledby="iceberg-title"
          className={cn(styles.scene, styles.ice)}
        >
          <IcebergRadar>
            <h2 id="iceberg-title">Are you sure that’s an iceberg?</h2>
            <p>
              IceHunter puts possible icebergs from satellite radar images on a map. The hard part
              is showing how much to trust each one.{' '}
              <ProjectLink slug="icehunter">IceHunter at Lancaster University</ProjectLink>
            </p>
          </IcebergRadar>
        </section>

        <section
          id="work-aurorawatch"
          aria-labelledby="aurora-title"
          className={cn(styles.scene, styles.aurora)}
        >
          <AuroraSky>
            <h2 id="aurora-title">Look north.</h2>
            <p>
              AuroraWatch UK tells people when they might see the northern lights. At Lancaster
              University, I worked on refreshing the site so you can follow live alerts and compare
              them with past readings.{' '}
              <ProjectLink slug="aurorawatch">More on AuroraWatch UK</ProjectLink>
            </p>
          </AuroraSky>
        </section>
      </div>

      <section aria-labelledby="rest-title" className={cn(styles.scene, styles.rest)}>
        <h2 id="rest-title">It gets less&nbsp;normal.</h2>
        {things.map(({ group, heading, items }) => (
          <div key={group}>
            <h3 className={styles.when}>{heading}</h3>
            {items.map((item) => (
              <ThingRow key={item.slug} {...item} />
            ))}
          </div>
        ))}
        <p className={styles.more}>
          <Link href="/projects">All my independent projects</Link>
        </p>
      </section>

      <section id="writing" aria-label="Writing" className={cn(styles.scene, styles.wet)}>
        <blockquote>
          “Sometimes the paragraph has the structural integrity of{' '}
          <SaggingWords words={['wet', 'cardboard.”']} />
        </blockquote>
        <p>
          Me, on chatbots, in <Link href={`/blog/posts/${QUOTED_POST}`}>How I Use Codex</Link>.
          There’s more where that came from:
        </p>
        <ul>
          {posts
            .filter((post) => post.id !== QUOTED_POST)
            .slice(0, 3)
            .map((post) => (
              <li key={post.id}>
                <Link href={`/blog/posts/${post.id}`}>{post.title}</Link>
              </li>
            ))}
          <li>
            <Link href="/blog">All writing</Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="end-title" className={cn(styles.scene, styles.end)}>
        <h2 id="end-title">Got something weird?</h2>
        <Link href="/contact" className={cn(styles.btn, styles.linkBtn)}>
          Tell me about it
        </Link>
        <nav aria-label="Elsewhere">
          {(['GitHub', 'YouTube', 'LinkedIn'] as const).map((name) => (
            <a key={name} href={SocialProviderLinks[name]}>
              {name}
            </a>
          ))}
        </nav>
      </section>
    </main>
  );
}
