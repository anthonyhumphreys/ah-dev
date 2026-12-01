import { Card, CardDescription, CardHeader } from '@/components/ui/card';
import { BellIcon, RotateCcwIcon, ShieldCheckIcon, UsersIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Technical Leadership',
  description:
    'How Anthony Humphreys decides what to build, designs for AWS, and prepares a service for release and support.',
};

const releaseChecks = [
  {
    icon: UsersIcon,
    title: 'Test a real task',
    copy: 'Run the task with realistic data. Check what the person using the service sees if it fails partway through.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Check permissions',
    copy: 'Check what each role can read or change, including what the service itself can access.',
  },
  {
    icon: RotateCcwIcon,
    title: 'Practise recovery',
    copy: 'Rehearse the rollback. If the release changes how data is stored, check how to recover it too.',
  },
  {
    icon: BellIcon,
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
      className="mx-auto min-h-[calc(100vh-4rem)] w-[calc(100%-2rem)] max-w-6xl py-14 md:w-[calc(100%-3rem)] md:py-20"
    >
      <header className="max-w-4xl border-b pb-10">
        <h1 className="text-balance text-5xl font-black leading-none tracking-tight md:text-7xl">
          Technical leadership
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-8 text-muted-foreground">
          I work with the people who use a service and the team that runs it. Together we decide
          what needs to change and how to release it safely.
        </p>
      </header>

      <section className="grid gap-6 border-b py-14 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
        <h2 className="text-3xl font-extrabold tracking-tight">Deciding what to build</h2>
        <div className="space-y-5 text-lg leading-8 text-muted-foreground">
          <p>
            I sketch different ways to solve the problem and build prototypes to see how far the
            most promising ideas can go. I try them with the people who would use them. What they do
            with a prototype often changes what I think we should build.
          </p>
          <p>
            I choose the design that fits the problem, weighing what it lets people do, how it
            performs, what it costs to build and run, and what the team can maintain. For a task
            people do all day, cutting the wait can be worth spending more.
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
        <Card>
          <CardHeader>
            <h3 className="text-base font-semibold">
              <Link href="/#work-mezair-registry" className={evidenceLink}>
                Mezair Registry
              </Link>
            </h3>
            <CardDescription className="text-base leading-7">
              Registry is part of Mezair, my independent open-source project. Package policy decides
              which npm installs can go ahead. An optional AI assessment gives reviewers more detail
              about a package&apos;s risks.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      <section className="pt-14">
        <h2 className="text-3xl font-extrabold tracking-tight">Before a release</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {releaseChecks.map(({ icon: Icon, title, copy }) => (
            <li key={title}>
              <Card className="h-full">
                <CardHeader>
                  <Icon aria-hidden="true" className="mb-1 text-primary" />
                  <h3 className="text-base font-semibold">{title}</h3>
                  <CardDescription>{copy}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
