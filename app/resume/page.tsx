import type { Metadata } from 'next';
import Link from 'next/link';
import { Download } from 'lucide-react';
import {
  education,
  experience,
  siteConfig,
  skillCategories,
} from '@/data/site';
import { TrackedLink } from '@/components/client-shell';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Resume',
  'Professional resume and profile of Deepanshu Kumar Prajapati.',
  '/resume'
);

export default function ResumePage() {
  return (
    <>
      <PageIntro
        eyebrow="Resume"
        title="Professional profile"
        description="A web-based resume with a downloadable PDF. Replace the generated placeholder PDF before launch."
      />

      <Section eyebrow="Summary" title={siteConfig.name}>
        <div className="surface p-7 sm:p-10">
          <p className="max-w-4xl text-lg leading-8 text-[var(--muted)]">
            Entrepreneur, founder, web developer, AI and automation
            enthusiast, digital marketing strategist and technology
            consultant. Experienced in translating business requirements
            into websites, automation workflows, search strategies,
            advertising systems and practical digital solutions.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TrackedLink
              href={siteConfig.resumePath}
              download
              eventName="resume_download"
              className="btn-primary"
            >
              <Download className="size-4" aria-hidden="true" />
              Download PDF resume
            </TrackedLink>
            <Link href="/contact" className="btn-secondary">
              Contact Deepanshu
            </Link>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Experience"
        title="Selected professional experience"
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5">
          {experience.slice(0, 4).map(function renderExperience(item) {
            return (
              <article
                key={item.role + item.organization}
                className="surface p-6"
              >
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {item.period}
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  {item.role} — {item.organization}
                </h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {item.summary}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="Education"
        title={education.degree}
        description={
          education.specialization + ' · ' + education.institution
        }
      >
        <p className="surface p-6 text-[var(--muted)]">
          {education.period}. Add verified dates, grades and academic
          distinctions only when supporting information is available.
        </p>
      </Section>

      <Section
        eyebrow="Capabilities"
        title="Core skill categories"
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map(function renderCategory(category) {
            return (
              <article key={category.name} className="surface p-6">
                <h2 className="text-xl font-bold">{category.name}</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {category.skills
                    .slice(0, 8)
                    .map(function getName(skill) {
                      return skill.name;
                    })
                    .join(' · ')}
                </p>
              </article>
            );
          })}
        </div>
      </Section>
    </>
  );
}
