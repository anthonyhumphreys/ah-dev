import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Anthony Humphreys is a senior developer in Lancaster University’s Innovation team. Outside the university, he builds Mezair and runs Lexio.',
};

const linkClass =
  'font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';

export default function About() {
  return (
    <main
      id="main-content"
      className="mx-auto min-h-[calc(100vh-4rem)] w-[calc(100%-2rem)] max-w-4xl py-14 md:w-[calc(100%-3rem)] md:py-20"
    >
      <header className="border-b pb-10">
        <h1 className="text-balance text-5xl font-black leading-none tracking-tight md:text-7xl">
          Anthony Humphreys
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-8 text-muted-foreground">
          I&apos;m a senior developer in Lancaster University&apos;s Innovation team. Outside the
          university, I build Mezair and run Lexio.
        </p>
      </header>

      <section className="grid gap-8 border-b py-12 md:grid-cols-[0.72fr_1.28fr]">
        <h2 className="text-3xl font-extrabold tracking-tight">Lancaster University</h2>
        <div className="space-y-5 text-lg leading-8 text-muted-foreground">
          <p>
            My university work spans student services, applied AI and research software. LUCA gives
            students a place to practise interviews and get feedback on job applications. IceHunter
            puts iceberg detections from satellite data on a map.
          </p>
          <Link href="/#platforms" className={linkClass}>
            Selected Lancaster University work
          </Link>
        </div>
      </section>

      <section className="grid gap-8 border-b py-12 md:grid-cols-[0.72fr_1.28fr]">
        <h2 className="text-3xl font-extrabold tracking-tight">Independent projects</h2>
        <div className="space-y-5 text-lg leading-8 text-muted-foreground">
          <p>
            Mezair is my main open-source project. I built Mezair Desktop to run coding agents in
            local repositories and keep their diffs and test results together for review.
          </p>
          <p>
            Lexio is my software studio for small apps and experiments. One of those is GMprentice,
            where tabletop game masters can practise running a session with AI players.
          </p>
          <Link href="/projects" className={linkClass}>
            See my independent projects
          </Link>
        </div>
      </section>

      <footer className="pt-10">
        <p className="text-sm leading-6 text-muted-foreground">
          AWS Certified Solutions Architect - Professional
        </p>
        <nav aria-label="More about my work" className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/technical-leadership" className={linkClass}>
            Technical leadership
          </Link>
          <Link href="/about/uses" className={linkClass}>
            Tools I use
          </Link>
        </nav>
      </footer>
    </main>
  );
}
