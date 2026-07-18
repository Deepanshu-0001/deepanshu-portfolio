import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import { LinkedInIcon } from '@/components/brand-icons';
import {
  achievements,
  blogPosts,
  education,
  experience,
  projects,
  services,
  siteConfig,
  skillCategories,
  testimonials,
} from '@/data/site';
import {
  AppIcon,
  Section,
  TextLink,
} from '@/components/ui';
import {
  TestimonialCarousel,
} from '@/components/explorers';
import { ContactForm } from '@/components/contact-form';
import { TrackedLink } from '@/components/client-shell';
import { readingTime } from '@/lib/seo';

export function HomeSections() {
  const featuredProjects = projects
    .filter(function isFeatured(project) {
      return project.featured;
    })
    .slice(0, 4);

  return (
    <>
      <section
        aria-label="Professional trust indicators"
        className="border-b border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="container-shell grid gap-px py-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            'Founder of Scallar IT Solution',
            'B.Tech CSE – AIML',
            'Technology and digital growth',
            'End-to-end business solutions',
            'Available for collaborations',
          ].map(function renderTrust(item) {
            return (
              <div
                key={item}
                className="flex items-center gap-3 px-4 py-3 text-sm font-semibold"
              >
                <CheckCircle2
                  className="size-5 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                {item}
              </div>
            );
          })}
        </div>
      </section>

      <Section
        id="about"
        eyebrow="About Deepanshu"
        title="Technology with practical business purpose"
        description="A multidisciplinary approach connecting engineering, client needs, operations and digital growth."
      >
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="surface p-7 sm:p-9">
            <p className="text-lg leading-8 text-[var(--muted)]">
              Deepanshu Kumar Prajapati is a Computer Science and
              Engineering student specialising in Artificial Intelligence
              and Machine Learning. Alongside his academic journey, he
              founded Scallar IT Solution to help businesses adopt
              technology, improve their digital presence and automate
              repetitive operations.
            </p>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              His work combines web development, artificial intelligence,
              business automation, SEO, performance marketing and
              client-focused problem solving. His focus is practical
              technology that delivers useful business value rather than
              technology for its own sake.
            </p>
            <div className="mt-7">
              <TextLink href="/about">Read the complete story</TextLink>
            </div>
          </div>

          <aside className="surface p-7">
            <p className="eyebrow">Quick facts</p>
            <dl className="grid gap-5">
              <div>
                <dt className="text-sm text-[var(--muted)]">Location</dt>
                <dd className="mt-1 font-semibold">{siteConfig.location}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--muted)]">Education</dt>
                <dd className="mt-1 font-semibold">
                  {education.degree}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--muted)]">
                  Specialisation
                </dt>
                <dd className="mt-1 font-semibold">
                  {education.specialization}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--muted)]">Venture</dt>
                <dd className="mt-1 font-semibold">
                  {siteConfig.company.name}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section
        id="expertise"
        eyebrow="Core expertise"
        title="One perspective across technology, growth and execution"
        description="Capabilities are combined when integration creates value and separated when specialist focus is more appropriate."
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map(function renderCategory(category) {
            return (
              <article key={category.name} className="surface p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-400/12 text-sky-400">
                  <AppIcon name={category.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{category.name}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {category.description}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        id="projects"
        eyebrow="Selected work"
        title="Projects and practical case studies"
        description="Each case study separates verified information from editable result placeholders."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map(function renderProject(project) {
            return (
              <article key={project.slug} className="surface group p-7">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-sky-400/12 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {project.category}
                  </span>
                  <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1 text-xs font-semibold text-[var(--muted)]">
                    {project.industry}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{project.name}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {project.summary}
                </p>
                <Link
                  href={'/projects/' + project.slug}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--accent)]"
                >
                  View case study
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <Link href="/projects" className="btn-secondary">
            Explore all projects
          </Link>
        </div>
      </Section>

      <Section
        id="founder"
        eyebrow="Founder journey"
        title="Building Scallar IT Solution"
        description="Deepanshu founded Scallar IT Solution to provide businesses with practical, integrated technology and growth solutions."
        className="bg-[var(--surface-soft)]"
      >
        <div className="surface overflow-hidden p-7 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-lg leading-8 text-[var(--muted)]">
                Scallar represents the entrepreneurial side of Deepanshu&apos;s
                work: discovering business problems, defining realistic
                solutions, coordinating multidisciplinary contributors and
                maintaining responsibility for delivery.
              </p>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
                Its service areas include web and application development,
                artificial intelligence, automation, SEO, digital
                advertising, analytics, cloud and API integration, and
                business-process optimization.
              </p>
              {siteConfig.company.url ? (
                <TrackedLink
                  href={siteConfig.company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="outbound_website_click"
                  eventData={{ destination: 'scallar' }}
                  className="btn-primary mt-7"
                >
                  Explore Scallar IT Solution
                  <ArrowRight className="size-4" aria-hidden="true" />
                </TrackedLink>
              ) : (
                <Link href="/contact" className="btn-primary mt-7">
                  Discuss a Scallar collaboration
                </Link>
              )}
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                'Web and application development',
                'Artificial intelligence',
                'Business automation',
                'SEO and local visibility',
                'Digital advertising',
                'Analytics and reporting',
                'Cloud and API integration',
                'Process optimization',
              ].map(function renderArea(area) {
                return (
                  <li
                    key={area}
                    className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm font-semibold"
                  >
                    {area}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="Founder-led, client-facing and hands-on"
        description="Date fields remain explicitly editable until verified."
      >
        <div className="relative grid gap-6 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-px before:bg-[var(--border)]">
          {experience.slice(0, 4).map(function renderExperience(item) {
            return (
              <article
                key={item.role + item.organization}
                className="relative ml-12 surface p-6"
              >
                <span
                  className="absolute -left-[2.45rem] top-7 size-4 rounded-full border-4 border-[var(--background)] bg-sky-400"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {item.period}
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  {item.role} — {item.organization}
                </h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {item.summary}
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <TextLink href="/experience">View complete experience</TextLink>
        </div>
      </Section>

      <Section
        id="services"
        eyebrow="Services"
        title="Capabilities for products, operations and growth"
        description="Available personally or through suitable professional collaboration."
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.slice(0, 6).map(function renderService(service) {
            return (
              <article
                key={service.slug}
                className="surface flex h-full flex-col p-6"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-400/12 text-sky-400">
                  <AppIcon name={service.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">
                  {service.description}
                </p>
                <Link
                  href={'/contact?service=' + encodeURIComponent(service.title)}
                  className="mt-5 font-semibold text-[var(--accent)] hover:underline"
                >
                  Discuss your project
                </Link>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <Link href="/services" className="btn-secondary">
            View all services
          </Link>
        </div>
      </Section>

      <Section
        id="skills"
        eyebrow="Skills"
        title="A growing multidisciplinary toolkit"
        description="Proficiency labels are editable self-assessments and should be reviewed before publication."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {skillCategories.map(function renderSkills(category) {
            return (
              <article key={category.name} className="surface p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-sky-400/12 text-sky-400">
                    <AppIcon name={category.icon} />
                  </span>
                  <h3 className="text-xl font-bold">{category.name}</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.slice(0, 8).map(function renderSkill(item) {
                    return (
                      <span
                        key={item.name}
                        className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                      >
                        {item.name}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <TextLink href="/skills">Explore skill details</TextLink>
        </div>
      </Section>

      <Section
        id="achievements"
        eyebrow="Achievements"
        title="Progress grounded in real work"
        description="No unsupported client, revenue or performance numbers are displayed."
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {achievements.map(function renderAchievement(item) {
            return (
              <article key={item.title} className="surface p-6">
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
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        id="testimonials"
        eyebrow="Testimonials"
        title="Client feedback architecture"
        description="Placeholder records are visibly labelled and must be replaced with approved, genuine testimonials."
      >
        <TestimonialCarousel items={testimonials} />
      </Section>

      <Section
        id="insights"
        eyebrow="Latest insights"
        title="Writing about practical technology and entrepreneurship"
        description="Initial articles are saved as drafts and excluded from search indexing until dates and final editorial review are supplied."
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.slice(0, 3).map(function renderPost(post) {
            return (
              <article key={post.slug} className="surface flex flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                  <span className="text-[var(--accent)]">
                    {post.category}
                  </span>
                  <span className="text-amber-500">Draft</span>
                </div>
                <h3 className="mt-4 text-xl font-bold">
                  <Link
                    href={'/blog/' + post.slug}
                    className="hover:text-[var(--accent)]"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">
                  {post.description}
                </p>
                <p className="mt-5 text-sm text-[var(--muted)]">
                  {readingTime(post)} min read
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <TextLink href="/blog">Browse all insights</TextLink>
        </div>
      </Section>

      <section className="section-space">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[2rem] border border-sky-400/30 bg-gradient-to-br from-sky-500/15 via-[var(--surface)] to-red-500/12 p-8 sm:p-12">
            <p className="eyebrow">Consultation</p>
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="max-w-4xl text-balance text-3xl font-bold sm:text-5xl">
                  Turn a business problem into a clear technology plan.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  Share the current situation, constraints and desired
                  outcome. The first step is defining what should actually be
                  built.
                </p>
              </div>
              <Link href="/contact" className="btn-primary">
                Start a conversation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section
        id="contact"
        eyebrow="Contact"
        title="Discuss a project, role or collaboration"
        description="Provide enough context to make the first response useful."
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="surface h-fit p-7">
            <h3 className="text-2xl font-bold">Professional enquiries</h3>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              Suitable for client projects, technology consulting,
              collaborations, startup discussions and relevant employment
              opportunities.
            </p>

            <div className="mt-6 grid gap-3">
              <TrackedLink
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                eventName="linkedin_click"
                className="btn-secondary justify-start"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </TrackedLink>
              <Link href="/resume" className="btn-secondary justify-start">
                <GraduationCap className="size-4" aria-hidden="true" />
                Resume and profile
              </Link>
            </div>
          </aside>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
