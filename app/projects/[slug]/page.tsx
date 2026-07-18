import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '@/components/brand-icons';
import {
  projects,
  siteConfig,
} from '@/data/site';
import {
  Breadcrumbs,
  JsonLd,
} from '@/components/ui';
import {
  TrackOnMount,
  TrackedLink,
} from '@/components/client-shell';
import {
  breadcrumbSchema,
  metadataFor,
  projectSchema,
} from '@/lib/seo';

export function generateStaticParams() {
  return projects.map(function createParam(project) {
    return {
      slug: project.slug,
    };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(function findProject(item) {
    return item.slug === slug;
  });

  if (!project) {
    return metadataFor(
      'Project not found',
      'The requested project could not be found.',
      '/projects',
      { noIndex: true }
    );
  }

  return metadataFor(
    project.name + ' Case Study',
    project.summary,
    '/projects/' + project.slug
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find(function findProject(item) {
    return item.slug === slug;
  });

  if (!project) {
    notFound();
  }

  const eventData = {
    project: project.slug,
  };

  return (
    <article className="section-space">
      <TrackOnMount
        eventName="project_view"
        eventData={eventData}
      />
      <JsonLd
        data={[
          projectSchema(project),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
            {
              name: project.name,
              path: '/projects/' + project.slug,
            },
          ]),
        ]}
      />

      <div className="container-shell">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
            {
              label: project.name,
              href: '/projects/' + project.slug,
            },
          ]}
        />

        <header className="max-w-5xl">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-sky-400/12 px-3 py-1 text-sm font-semibold text-[var(--accent)]">
              {project.category}
            </span>
            <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1 text-sm font-semibold text-[var(--muted)]">
              {project.industry}
            </span>
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-4xl text-xl leading-9 text-[var(--muted)]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <TrackedLink
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="outbound_website_click"
                eventData={{ project: project.slug }}
                className="btn-primary"
              >
                Live website
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </TrackedLink>
            ) : null}
            {project.githubUrl ? (
              <TrackedLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="github_click"
                eventData={{ project: project.slug }}
                className="btn-secondary"
              >
                <GitHubIcon className="size-4" />
                Public repository
              </TrackedLink>
            ) : null}
          </div>
        </header>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <section className="surface p-6">
            <p className="eyebrow">Objective</p>
            <p className="leading-7 text-[var(--muted)]">
              {project.objective}
            </p>
          </section>
          <section className="surface p-6">
            <p className="eyebrow">Deepanshu&apos;s role</p>
            <p className="leading-7 text-[var(--muted)]">
              {project.role}
            </p>
          </section>
          <section className="surface p-6">
            <p className="eyebrow">Technology</p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(function renderTechnology(item) {
                return (
                  <span
                    key={item}
                    className="rounded-full bg-[var(--surface-strong)] px-3 py-1 text-sm"
                  >
                    {item}
                  </span>
                );
              })}
            </div>
          </section>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.34fr]">
          <div className="grid gap-10">
            {[
              {
                title: 'Problem',
                paragraphs: [project.problem],
              },
              {
                title: 'Strategy',
                bullets: project.strategy,
              },
              {
                title: 'Implementation',
                bullets: project.implementation,
              },
              {
                title: 'Results',
                bullets: project.results,
                warning:
                  'Editable placeholders — add only verified measurements.',
              },
              {
                title: 'Challenges',
                bullets: project.challenges,
              },
              {
                title: 'Lessons learned',
                bullets: project.lessons,
              },
            ].map(function renderSection(section) {
              return (
                <section key={section.title} className="surface p-7 sm:p-9">
                  <h2 className="text-3xl font-bold">{section.title}</h2>
                  {section.warning ? (
                    <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm font-semibold text-amber-600 dark:text-amber-400">
                      {section.warning}
                    </p>
                  ) : null}
                  {section.paragraphs?.map(function renderParagraph(
                    paragraph
                  ) {
                    return (
                      <p
                        key={paragraph}
                        className="mt-5 text-lg leading-8 text-[var(--muted)]"
                      >
                        {paragraph}
                      </p>
                    );
                  })}
                  {section.bullets ? (
                    <ul className="mt-5 grid gap-3">
                      {section.bullets.map(function renderBullet(bullet) {
                        return (
                          <li
                            key={bullet}
                            className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 leading-7 text-[var(--muted)]"
                          >
                            {bullet}
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </section>
              );
            })}

            <section className="surface p-7 sm:p-9">
              <h2 className="text-3xl font-bold">Project screenshots</h2>
              <p className="mt-3 text-[var(--muted)]">
                Replace these labelled placeholders with optimized,
                permission-cleared project images.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {[1, 2].map(function renderPlaceholder(number) {
                  return (
                    <div
                      key={number}
                      className="tech-grid grid aspect-video place-items-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)] p-5 text-center text-sm font-semibold text-[var(--muted)]"
                    >
                      Add project screenshot {number}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="h-fit space-y-6 lg:sticky lg:top-28">
            <div className="surface p-6">
              <h2 className="font-bold">Related services</h2>
              <ul className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
                {project.relatedServices.map(function renderService(item) {
                  return <li key={item}>• {item}</li>;
                })}
              </ul>
            </div>

            <div className="surface p-6">
              <h2 className="text-xl font-bold">
                Planning something similar?
              </h2>
              <p className="mt-3 leading-7 text-[var(--muted)]">
                Share the business context and desired outcome.
              </p>
              <Link
                href={
                  '/contact?service=' +
                  encodeURIComponent(project.relatedServices[0] || '')
                }
                className="btn-primary mt-5 w-full"
              >
                Discuss your project
              </Link>
            </div>

            <div className="surface p-6">
              <h2 className="font-bold">Project owner</h2>
              <p className="mt-3 text-sm text-[var(--muted)]">
                {siteConfig.name}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
