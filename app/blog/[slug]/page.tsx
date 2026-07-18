import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CalendarDays,
  Clock3,
} from 'lucide-react';
import {
  blogPosts,
  siteConfig,
} from '@/data/site';
import {
  Breadcrumbs,
  JsonLd,
} from '@/components/ui';
import { ShareButtons } from '@/components/explorers';
import {
  absoluteUrl,
  articleSchema,
  breadcrumbSchema,
  metadataFor,
  readingTime,
  slugify,
} from '@/lib/seo';

export function generateStaticParams() {
  return blogPosts.map(function createParam(post) {
    return {
      slug: post.slug,
    };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(function findPost(item) {
    return item.slug === slug;
  });

  if (!post) {
    return metadataFor(
      'Article not found',
      'The requested article could not be found.',
      '/blog',
      { noIndex: true }
    );
  }

  return metadataFor(
    post.title,
    post.description,
    '/blog/' + post.slug,
    {
      noIndex: post.isDraft,
      type: 'article',
    }
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find(function findPost(item) {
    return item.slug === slug;
  });

  if (!post) {
    notFound();
  }

  const related = blogPosts
    .filter(function relatedPost(item) {
      return item.slug !== post.slug && item.category === post.category;
    })
    .slice(0, 3);

  const articleUrl = absoluteUrl('/blog/' + post.slug);

  return (
    <article className="section-space">
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            {
              name: post.title,
              path: '/blog/' + post.slug,
            },
          ]),
        ]}
      />

      <div className="container-shell">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            {
              label: post.title,
              href: '/blog/' + post.slug,
            },
          ]}
        />

        <header className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sky-400/12 px-3 py-1 text-sm font-semibold text-[var(--accent)]">
              {post.category}
            </span>
            {post.isDraft ? (
              <span className="rounded-full bg-amber-400/12 px-3 py-1 text-sm font-semibold text-amber-500">
                Draft — noindex
              </span>
            ) : null}
          </div>

          <h1 className="mt-6 text-balance text-4xl font-black tracking-tight sm:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-9 text-[var(--muted)]">
            {post.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-5 text-sm text-[var(--muted)]">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden="true" />
              {post.publishedAt || 'Add verified publish date'}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="size-4" aria-hidden="true" />
              {readingTime(post)} min read
            </span>
            <span>By {siteConfig.name}</span>
          </div>
        </header>

        <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-[0.28fr_0.72fr]">
          <aside className="h-fit lg:sticky lg:top-28">
            <nav className="surface p-6" aria-label="Table of contents">
              <h2 className="font-bold">On this page</h2>
              <ol className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
                {post.sections.map(function renderToc(section) {
                  return (
                    <li key={section.heading}>
                      <a
                        href={'#' + slugify(section.heading)}
                        className="hover:text-[var(--accent)]"
                      >
                        {section.heading}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          <div>
            {post.isDraft ? (
              <div className="mb-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm leading-6 text-amber-700 dark:text-amber-300">
                This article is intentionally marked as a draft. Add a
                verified publication date, complete editorial review, set
                isDraft to false and rebuild before promoting it publicly.
              </div>
            ) : null}

            <div className="prose-custom">
              {post.sections.map(function renderSection(section) {
                return (
                  <section
                    key={section.heading}
                    aria-labelledby={slugify(section.heading)}
                  >
                    <h2 id={slugify(section.heading)}>
                      {section.heading}
                    </h2>
                    {section.paragraphs.map(function renderParagraph(
                      paragraph
                    ) {
                      return <p key={paragraph}>{paragraph}</p>;
                    })}
                    {section.bullets ? (
                      <ul>
                        {section.bullets.map(function renderBullet(bullet) {
                          return <li key={bullet}>{bullet}</li>;
                        })}
                      </ul>
                    ) : null}
                  </section>
                );
              })}
            </div>

            <div className="mt-12 border-t border-[var(--border)] pt-8">
              <ShareButtons title={post.title} url={articleUrl} />
            </div>

            <div className="surface mt-10 p-7">
              <p className="eyebrow">Author</p>
              <h2 className="text-2xl font-bold">{siteConfig.name}</h2>
              <p className="mt-3 leading-7 text-[var(--muted)]">
                Entrepreneur, founder, web developer, AI and automation
                enthusiast, digital marketing strategist and technology
                consultant based in India.
              </p>
              <Link href="/about" className="btn-secondary mt-5">
                About Deepanshu
              </Link>
            </div>

            {related.length ? (
              <section className="mt-12">
                <h2 className="text-3xl font-bold">Related articles</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {related.map(function renderRelated(item) {
                    return (
                      <article key={item.slug} className="surface p-6">
                        <p className="text-sm font-semibold text-[var(--accent)]">
                          {item.category}
                        </p>
                        <h3 className="mt-3 text-xl font-bold">
                          <Link
                            href={'/blog/' + item.slug}
                            className="hover:text-[var(--accent)]"
                          >
                            {item.title}
                          </Link>
                        </h3>
                      </article>
                    );
                  })}
                </div>
              </section>
            ) : null}

            <section className="mt-12 rounded-[2rem] border border-sky-400/30 bg-sky-400/8 p-8">
              <h2 className="text-3xl font-bold">
                Apply this thinking to your business
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
                Discuss a website, automation, SEO or technology-planning
                requirement.
              </p>
              <Link href="/contact" className="btn-primary mt-6">
                Start a conversation
              </Link>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
