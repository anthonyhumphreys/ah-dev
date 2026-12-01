import type { Metadata } from 'next';
import { ProjectGrid } from '@/components/ProjectList/ProjectList';

export const metadata: Metadata = {
  title: 'Independent projects',
  description:
    'Projects by Anthony Humphreys, including Lexio builds and Mezair, an independent open-source project.',
};

export default function ProjectsPage() {
  return <ProjectGrid />;
}
