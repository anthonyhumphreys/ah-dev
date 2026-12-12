import type { Metadata } from 'next';
import { MezairProjects } from '@/components/ProjectList/MezairProjects';
import { ProjectList } from '@/components/ProjectList/ProjectList';
import { builds, spark } from '@/lib/portfolio';

export const metadata: Metadata = {
  title: 'Independent projects',
  description:
    'Independent projects by Anthony Humphreys, including Mezair Desktop, the Mezair developer tools, and Lexio builds.',
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="pt-10 md:pt-16">
      <h1 className="site-width page-title">Independent projects</h1>
      <MezairProjects detailed />
      <section className="site-width py-12 md:py-16">
        <h2 className="section-title mb-5">Lexio and other projects</h2>
        <ProjectList items={[...builds, spark]} detailed />
      </section>
    </main>
  );
}
