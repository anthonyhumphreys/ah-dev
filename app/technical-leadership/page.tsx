import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Technical leadership',
  description:
    'How Anthony Humphreys decides what to build, designs for AWS, and prepares a service for release and support.',
};

const releaseChecks = [
  {
    title: 'Test a real task',
    copy: 'Run the task with realistic data. Check what the person using the service sees if it fails partway through.',
  },
  {
    title: 'Check permissions',
    copy: 'Check what each role can read or change, including what the service itself can access.',
  },
  {
    title: 'Practise recovery',
    copy: 'Rehearse the rollback. If the release changes how data is stored, check how to recover it too.',
  },
  {
    title: 'Agree who responds',
    copy: 'Make sure someone gets the alert and knows where to find the logs and what to try first.',
  },
];

const evidenceLink =
  'font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';

export default function TechnicalLeadershipPage() {
  return (
    <main
      id="main-content"
      className="mx-auto min-h-[calc(100vh-4rem)] w-[calc(100%-2rem)] max-w-6xl py-10 md:w-[calc(100%-3rem)] md:py-16"
    >
      <header className="border-b pb-10">
        <h1 className="page-title">Technical leadership</h1>
        <p className="mt-6 max-w-3xl text-xl leading-8 text-muted-foreground">
          I work with the people who use a service and the team that runs it. Together we decide
          what needs to change and how to release it safely.
        </p>
      </header>

      <section className="grid gap-6 border-b py-14 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
        <h2 className="text-3xl font-extrabold tracking-tight">Deciding what to build</h2>
        <div className="space-y-5 text-lg leading-8 text-muted-foreground">
          <p>
            I sketch a few options and build a prototype of the most promising one. Watching someone
            try it often changes my mind about what to build.
          </p>
          <p>
            I weigh the cost of building and running each option against the time it saves. If
            someone repeats a task all day, cutting a few seconds off the wait can be worth the
            extra cost.
          </p>
        </div>
      </section>

      <section className="grid gap-6 border-b py-14 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Choosing an architecture</h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            On AWS, I start with the traffic the service needs to handle, the data it holds and what
            the team can support. I estimate the cost at expected usage and check what gets
            expensive as demand grows.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            AWS Certified Solutions Architect - Professional
          </p>
        </div>
        <div className="self-center">
          <h3 className="text-base font-semibold">
            <Link href="/#work-mezair-registry" className={evidenceLink}>
              Mezair Registry
            </Link>
          </h3>
          <p className="mt-3 leading-7 text-muted-foreground">
            Registry is part of Mezair, my independent open-source project. Package policy decides
            which npm installs can go ahead. An optional AI assessment gives reviewers more detail
            about a package&apos;s risks.
          </p>
        </div>
      </section>

      <section className="pt-14">
        <h2 className="text-3xl font-extrabold tracking-tight">Before a release</h2>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
          {releaseChecks.map(({ title, copy }) => (
            <li key={title} className="border-t py-5">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 max-w-prose leading-7 text-muted-foreground">{copy}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
