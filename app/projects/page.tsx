import type { Metadata } from 'next';
import { projects } from '@/data/site';
import { ProjectExplorer } from '@/components/explorers';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Projects and Case Studies',
  'Web development, AI automation, SEO, digital marketing, business-solution and analytics projects by Deepanshu Kumar Prajapati.',
  '/projects'
);

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Case studies across development, automation and growth"
        description="Result fields remain clearly marked until verified project measurements are added."
      />
      <Section
        eyebrow="Project library"
        title="Filter work by capability"
      >
        <ProjectExplorer items={projects} />
      </Section>
    </>
  );
}
