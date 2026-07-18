import type { Metadata } from 'next';
import { skillCategories } from '@/data/site';
import {
  AppIcon,
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

const levelWidth = {
  Advanced: 'w-full',
  Working: 'w-2/3',
  Foundational: 'w-1/3',
};

export const metadata: Metadata = metadataFor(
  'Skills',
  'Web development, AI automation, digital marketing, SEO, analytics, business and leadership skills.',
  '/skills'
);

export default function SkillsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Skills"
        title="Technical depth with business context"
        description="Skill levels are editable self-assessments and should be reviewed as experience develops."
      />

      {skillCategories.map(function renderCategory(category, index) {
        return (
          <Section
            key={category.name}
            eyebrow={'0' + String(index + 1)}
            title={category.name}
            description={category.description}
            className={index % 2 ? 'bg-[var(--surface-soft)]' : ''}
          >
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {category.skills.map(function renderSkill(skill) {
                return (
                  <article key={skill.name} className="surface p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-[var(--accent)]">
                          <AppIcon name={category.icon} />
                        </span>
                        <h2 className="font-bold">{skill.name}</h2>
                      </div>
                      <span className="text-xs font-semibold text-[var(--muted)]">
                        {skill.level}
                      </span>
                    </div>
                    <div
                      className="mt-5 h-1.5 overflow-hidden rounded-full bg-[var(--surface-strong)]"
                      aria-hidden="true"
                    >
                      <span
                        className={
                          'block h-full rounded-full bg-gradient-to-r from-sky-400 to-red-400 ' +
                          levelWidth[skill.level]
                        }
                      />
                    </div>
                    <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                      {skill.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Section>
        );
      })}
    </>
  );
}
