export const domains = ['Applied AI', 'Mobile', 'Research', 'Cloud', 'Developer tooling'] as const;

export type Domain = (typeof domains)[number];

export type PortfolioGroup = 'university' | 'build' | 'open-source';

export type PortfolioItem = {
  slug: string;
  title: string;
  shortTitle: string;
  type: string;
  group: PortfolioGroup;
  copy: string;
  note?: string;
  domains: Domain[];
  href?: string;
  linkLabel: string;
  status?: string;
};

export function domainSlug(domain: Domain) {
  return domain.toLowerCase().replace(/\s+/g, '-');
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export const universityWork: PortfolioItem[] = [
  {
    slug: 'luca',
    title: 'LUCA',
    shortTitle: 'LUCA',
    type: 'Careers AI assistant',
    group: 'university',
    href: 'https://www.linkedin.com/posts/innovation-hub-lancs_innovationhub-lancasteruniversity-stemeducation-activity-7439319152944676864-chvI',
    linkLabel: 'LinkedIn write-up',
    domains: ['Applied AI'],
    copy: 'Students can practise interviews with an AI assistant and get feedback on a CV, cover letter or LinkedIn profile.',
    note: "We need to evaluate the feedback without compromising students' privacy.",
  },
  {
    slug: 'ilancaster',
    title: 'iLancaster',
    shortTitle: 'iLancaster',
    type: 'Mobile platform',
    group: 'university',
    href: 'https://www.linkedin.com/pulse/ilancaster-evolving-together-through-co-production-zzsle',
    linkLabel: 'LinkedIn write-up',
    domains: ['Mobile'],
    copy: 'Students use the campus app to check in and show digital passes. We worked with students to improve the app and moved it to Expo.',
    note: 'The work also covered performance, safety tools and how support staff investigate problems.',
  },
  {
    slug: 'icehunter',
    title: 'IceHunter front-end',
    shortTitle: 'IceHunter',
    type: 'Research interface',
    group: 'university',
    href: 'https://www.linkedin.com/posts/innovation-hub-lancs_lancasteruniversity-innovation-icehunter-activity-7452265127137107968-YQ5Q',
    linkLabel: 'LinkedIn write-up',
    domains: ['Research', 'Applied AI'],
    copy: 'The map shows where IceHunter has detected possible icebergs in satellite radar images.',
    note: 'The challenge is showing how much confidence to put in each AI prediction.',
  },
  {
    slug: 'sustainable-packaging',
    title: 'Sustainable packaging tool',
    shortTitle: 'Packaging tool',
    type: 'Research tool',
    group: 'university',
    href: 'https://www.linkedin.com/posts/innovation-hub-lancs_lancaster-team-developing-programme-to-help-activity-7396521023522852864-hgzr',
    linkLabel: 'LinkedIn write-up',
    domains: ['Research'],
    copy: 'Online retailers can compare packaging options by cost, environmental impact and the rules they need to meet.',
  },
  {
    slug: 'aurorawatch',
    title: 'AuroraWatch UK refresh',
    shortTitle: 'AuroraWatch',
    type: 'Public science platform',
    group: 'university',
    href: 'https://www.linkedin.com/posts/innovation-hub-lancs_aurorawatchuk-aurora-scienceforeveryone-activity-7426595855639482368-S0qd',
    linkLabel: 'LinkedIn write-up',
    domains: ['Research'],
    copy: 'We updated the site so people can follow live aurora alerts and compare current activity with past readings.',
  },
  {
    slug: 'prob-ai',
    title: 'Prob_AI research hub',
    shortTitle: 'Prob_AI',
    type: 'Research web platform',
    group: 'university',
    href: 'https://www.linkedin.com/posts/innovation-hub-lancs_innovationhub-probai-partnerships-activity-7332661773864488964-16S8',
    linkLabel: 'LinkedIn write-up',
    domains: ['Research', 'Cloud'],
    copy: 'This site for an EPSRC-funded AI research programme runs on AWS and pulls in university content.',
    note: 'We built the site with Next.js and Mantine and gave the team a way to edit the content.',
  },
];

export const builds: PortfolioItem[] = [
  {
    slug: 'lexio',
    title: 'Lexio',
    shortTitle: 'Lexio',
    type: 'Software studio',
    group: 'build',
    href: 'https://www.lexio.app/',
    linkLabel: 'Live site',
    status: 'Live',
    domains: ['Developer tooling'],
    copy: 'Lexio is my studio for small apps, prototypes and custom software.',
    note: 'I build subscription apps and internal tools, including integrations with software people already use.',
  },
  {
    slug: 'gmprentice',
    title: 'GMprentice',
    shortTitle: 'GMprentice',
    type: 'AI tool',
    group: 'build',
    href: 'https://www.gmprentice.app/',
    linkLabel: 'Live site',
    status: 'Beta',
    domains: ['Applied AI'],
    copy: 'I built GMprentice so tabletop game masters can practise running a session with AI players.',
    note: 'Generate a party, roll for initiative and try out character voices before your next game.',
  },
  {
    slug: 'jobmatch-ai',
    title: 'JobMatch AI',
    shortTitle: 'JobMatch AI',
    type: 'Personal workflow tool',
    group: 'build',
    href: 'https://personal-job-board-ivory.vercel.app/',
    linkLabel: 'Live site',
    status: 'Live',
    domains: ['Applied AI'],
    copy: 'JobMatch reads your CV and looks for roles that match your preferences.',
    note: 'It uses your feedback on each suggestion to refine the next search.',
  },
];

export const spark: PortfolioItem = {
  slug: 'spark',
  title: 'Spark',
  shortTitle: 'Spark',
  type: 'Architecture planning',
  group: 'build',
  linkLabel: 'Coming soon',
  status: 'Coming soon',
  domains: [],
  copy: 'Spark uses AI to map dependencies and check assumptions before you choose an architecture.',
};

export const mezairSite = 'https://mezair.dev';

export const mezairDesktop = {
  slug: 'mezair-desktop',
  title: 'Mezair Desktop',
  shortTitle: 'Mezair Desktop',
  type: 'Coding agent workspace',
  group: 'open-source',
  href: `${mezairSite}/docs/desktop/quickstart`,
  linkLabel: 'Desktop quickstart',
  status: 'Open source',
  domains: ['Developer tooling', 'Applied AI'],
  copy: 'I built Mezair Desktop to run Codex, Claude Code and Cursor in my local repositories.',
  note: 'The open-source app keeps the original task, agent session, Git diff and test results together so I can review a change before I commit it.',
} satisfies PortfolioItem;

const mezairRegistry: PortfolioItem = {
  slug: 'mezair-registry',
  title: 'Mezair Registry',
  shortTitle: 'Registry',
  type: 'Dependency policy',
  group: 'open-source',
  href: `${mezairSite}/docs/registry/quickstart`,
  linkLabel: 'Registry docs',
  status: 'Open source',
  domains: ['Developer tooling', 'Applied AI'],
  copy: "An npm gateway checks packages against your team's install policy. It comes with a Node dev container image.",
  note: 'Reviewers can ask AI to flag potential risks. The policy decides whether the install goes ahead.',
};

const mezairCloud: PortfolioItem = {
  slug: 'mezair-cloud',
  title: 'Mezair Cloud',
  shortTitle: 'Cloud',
  type: 'Application framework',
  group: 'open-source',
  href: `${mezairSite}/docs/cloud/overview`,
  linkLabel: 'Cloud docs',
  status: 'Open source',
  domains: ['Cloud', 'Developer tooling'],
  copy: 'Build a TypeScript backend with API routes, data storage and background jobs. Run it locally before deploying it.',
  note: 'You can inspect the deployment plan before creating any cloud resources.',
};

export const mezairCompanions = [mezairRegistry, mezairCloud];

export const mappedWork: PortfolioItem[] = [...universityWork, mezairDesktop, ...builds];
