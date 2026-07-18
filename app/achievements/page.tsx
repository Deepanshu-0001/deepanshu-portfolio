import type { Metadata } from 'next';
import {
  achievements,
  education,
} from '@/data/site';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Achievements',
  'Professional achievements, education, editable certifications, awards, research, hackathons and verified metrics.',
  '/achievements'
);

export default function AchievementsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Achievements"
        title="Progress without inflated claims"
        description="Verified milestones are separated from fields that still need supporting evidence."
      />

      <Section eyebrow="Professional milestones" title="Current achievements">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {achievements.map(function renderAchievement(item) {
            return (
              <article key={item.title} className="surface p-7">
                <p
                  className={
                    'text-xs font-bold uppercase tracking-wider ' +
                    (item.status === 'Verified'
                      ? 'text-emerald-500'
                      : 'text-amber-500')
                  }
                >
                  {item.status}
                </p>
                <h2 className="mt-4 text-2xl font-bold">{item.title}</h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {item.description}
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
          education.specialization + ' — ' + education.institution
        }
        className="bg-[var(--surface-soft)]"
      >
        <div className="surface p-7">
          <p className="text-sm font-semibold text-amber-500">
            {education.period}
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-[var(--muted)]">
            Grades, graduation dates and academic awards are intentionally
            omitted until verified information is supplied.
          </p>
        </div>
      </Section>
    </>
  );
}
