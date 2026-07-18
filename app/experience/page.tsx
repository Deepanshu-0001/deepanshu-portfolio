import type { Metadata } from 'next';
import { experience } from '@/data/site';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Experience',
  'Founder, web development, marketing, SEO, AI automation and technology consulting experience of Deepanshu Kumar Prajapati.',
  '/experience'
);

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience"
        title="Founder responsibility and multidisciplinary delivery"
        description="Experience entries use editable date fields where verified dates were not supplied."
      />

      <Section
        eyebrow="Professional timeline"
        title="Experience across strategy, implementation and communication"
      >
        <div className="relative grid gap-7 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-px before:bg-[var(--border)]">
          {experience.map(function renderExperience(item) {
            return (
              <article
                key={item.role + item.organization}
                className="relative ml-12 surface p-7"
              >
                <span
                  className="absolute -left-[2.45rem] top-8 size-4 rounded-full border-4 border-[var(--background)] bg-sky-400"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--accent)]">
                      {item.period}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">{item.role}</h2>
                    <p className="mt-1 font-semibold text-[var(--muted)]">
                      {item.organization} · {item.location}
                    </p>
                  </div>
                </div>

                <p className="mt-5 leading-7 text-[var(--muted)]">
                  {item.summary}
                </p>

                <ul className="mt-6 grid gap-3 text-sm leading-6 text-[var(--muted)] sm:grid-cols-2">
                  {item.responsibilities.map(function renderResponsibility(
                    responsibility
                  ) {
                    return (
                      <li
                        key={responsibility}
                        className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                      >
                        {responsibility}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </Section>
    </>
  );
}
