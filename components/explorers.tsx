'use client';

import {
  useMemo,
  useState,
} from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Share2,
} from 'lucide-react';
import type {
  BlogPost,
  Project,
  Testimonial,
} from '@/data/site';
import { EmptyState } from '@/components/ui';
import { trackEvent } from '@/components/client-shell';
import { readingTime } from '@/lib/seo';

export function ProjectExplorer({ items }: { items: Project[] }) {
  const categories = [
    'All',
    ...Array.from(
      new Set(
        items.map(function getCategory(item) {
          return item.category;
        })
      )
    ),
  ];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(
    function filterItems() {
      if (activeCategory === 'All') {
        return items;
      }

      return items.filter(function matchesCategory(item) {
        return item.category === activeCategory;
      });
    },
    [activeCategory, items]
  );

  return (
    <>
      <div
        className="mb-8 flex flex-wrap gap-2"
        aria-label="Filter projects"
      >
        {categories.map(function renderCategory(category) {
          const active = activeCategory === category;

          return (
            <button
              type="button"
              key={category}
              aria-pressed={active}
              className={
                'rounded-full border px-4 py-2 text-sm font-semibold transition ' +
                (active
                  ? 'border-sky-400 bg-sky-400 text-slate-950'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-sky-400/60')
              }
              onClick={function selectCategory() {
                setActiveCategory(category);
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length ? (
          filtered.map(function renderProject(project) {
            return (
              <article
                key={project.slug}
                className="surface group flex h-full flex-col overflow-hidden"
              >
                <div className="tech-grid aspect-[16/9] border-b border-[var(--border)] p-6">
                  <div className="flex h-full items-end">
                    <p className="rounded-full bg-[var(--background)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      {project.category}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-medium text-[var(--muted)]">
                    {project.industry}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    {project.name}
                  </h2>
                  <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">
                    {project.summary}
                  </p>
                  <Link
                    href={'/projects/' + project.slug}
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--accent)]"
                    onClick={function trackProject() {
                      trackEvent('project_view', {
                        project: project.slug,
                      });
                    }}
                  >
                    Read case study
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })
        ) : (
          <EmptyState
            title="No matching projects"
            description="Choose another category to view available case studies."
          />
        )}
      </div>
    </>
  );
}

export function BlogExplorer({ items }: { items: BlogPost[] }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = [
    'All',
    ...Array.from(
      new Set(
        items.map(function getCategory(item) {
          return item.category;
        })
      )
    ),
  ];

  const filtered = useMemo(
    function filterPosts() {
      const normalizedQuery = query.trim().toLowerCase();

      return items.filter(function matches(post) {
        const categoryMatches =
          activeCategory === 'All' ||
          post.category === activeCategory;

        const textMatches =
          !normalizedQuery ||
          post.title.toLowerCase().includes(normalizedQuery) ||
          post.description.toLowerCase().includes(normalizedQuery) ||
          post.category.toLowerCase().includes(normalizedQuery);

        return categoryMatches && textMatches;
      });
    },
    [activeCategory, items, query]
  );

  return (
    <>
      <div className="surface mb-8 grid gap-5 p-5 lg:grid-cols-[1fr_auto]">
        <label>
          <span className="label">Search articles</span>
          <span className="relative block">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              className="field pl-12"
              placeholder="Search by topic or title"
              onChange={function updateSearch(event) {
                setQuery(event.target.value);
              }}
            />
          </span>
        </label>

        <label>
          <span className="label">Category</span>
          <select
            className="field min-w-60"
            value={activeCategory}
            onChange={function updateCategory(event) {
              setActiveCategory(event.target.value);
            }}
          >
            {categories.map(function renderOption(category) {
              return <option key={category}>{category}</option>;
            })}
          </select>
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length ? (
          filtered.map(function renderPost(post) {
            return (
              <article
                key={post.slug}
                className="surface flex h-full flex-col p-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-sky-400/12 px-3 py-1 text-[var(--accent)]">
                    {post.category}
                  </span>
                  {post.isDraft ? (
                    <span className="rounded-full bg-amber-400/12 px-3 py-1 text-amber-500">
                      Draft
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-5 text-2xl font-bold">
                  <Link
                    href={'/blog/' + post.slug}
                    className="hover:text-[var(--accent)]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">
                  {post.description}
                </p>
                <p className="mt-5 text-sm text-[var(--muted)]">
                  {readingTime(post)} min read
                </p>
              </article>
            );
          })
        ) : (
          <EmptyState
            title="No articles found"
            description="Try a broader search term or another category."
          />
        )}
      </div>
    </>
  );
}

export function TestimonialCarousel({
  items,
}: {
  items: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  if (!item) {
    return null;
  }

  return (
    <div className="surface p-7 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="rounded-full bg-amber-400/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-500">
          Placeholder — not a published review
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            className="icon-button"
            aria-label="Previous testimonial"
            onClick={function previous() {
              setIndex(function update(current) {
                return (current - 1 + items.length) % items.length;
              });
            }}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Next testimonial"
            onClick={function next() {
              setIndex(function update(current) {
                return (current + 1) % items.length;
              });
            }}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <blockquote className="mt-7 max-w-4xl text-balance text-xl font-medium leading-9 sm:text-2xl">
        “{item.testimonial}”
      </blockquote>
      <div className="mt-7">
        <p className="font-bold">{item.name}</p>
        <p className="text-sm text-[var(--muted)]">
          {item.designation} · {item.company}
        </p>
      </div>
    </div>
  );
}

export function ShareButtons({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  function recordShare(channel: string) {
    trackEvent('article_share', {
      channel,
      title,
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2 text-sm font-semibold">
        <Share2 className="size-4" aria-hidden="true" />
        Share
      </span>
      <a
        className="btn-secondary"
        target="_blank"
        rel="noopener noreferrer"
        href={
          'https://www.linkedin.com/sharing/share-offsite/?url=' +
          encodedUrl
        }
        onClick={function shareLinkedIn() {
          recordShare('linkedin');
        }}
      >
        LinkedIn
      </a>
      <a
        className="btn-secondary"
        target="_blank"
        rel="noopener noreferrer"
        href={
          'https://twitter.com/intent/tweet?text=' +
          encodedTitle +
          '&url=' +
          encodedUrl
        }
        onClick={function shareX() {
          recordShare('x');
        }}
      >
        X
      </a>
      <a
        className="btn-secondary"
        href={
          'mailto:?subject=' +
          encodedTitle +
          '&body=' +
          encodedUrl
        }
        onClick={function shareEmail() {
          recordShare('email');
        }}
      >
        Email
      </a>
    </div>
  );
}
