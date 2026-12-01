import type { Metadata } from 'next';
import { ProjectGrid } from '@/components/ProjectList/ProjectList';

export const metadata: Metadata = {
  title: 'Independent projects',
  description:
    'Independent projects by Anthony Humphreys, including Mezair Desktop, the Mezair developer tools, and Lexio builds.',
};

export default function ProjectsPage() {
  return <ProjectGrid />;
}
