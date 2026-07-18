import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Download,
  GraduationCap,
  Lightbulb,
  Target,
} from 'lucide-react';
import {
  education,
  siteConfig,
} from '@/data/site';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { TrackedLink } from '@/components/client-shell';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'About',
  'Learn about Deepanshu Kumar Prajapati, his founder journey, technical interests, education, working philosophy and long-term vision.',
  '/about'
);

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="A builder working across technology, business and growth"
        description="Deepanshu combines hands-on technical implementation with founder-led discovery, communication and delivery."
      />

      <Section
        eyebrow="Personal introduction"
        title="Building useful systems, not technology for its own sake"
      >
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="surface h-fit p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem]">
              <Image
                src={siteConfig.profileImage}
                alt={siteConfig.profileAlt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="surface p-7 sm:p-10">
            <div className="space-y-5 text-lg leading-8 text-[var(--muted)]">
              <p>
                Deepanshu Kumar Prajapati is a Computer Science and
                Engineering student specialising in Artificial Intelligence
                and Machine Learning. Alongside his academic journey, he
                founded Scallar IT Solution to help businesses adopt
                technology, improve their digital presence and automate
                repetitive operations.
              </p>
              <p>
                His work combines web development, artificial intelligence,
                business automation, SEO, performance marketing and
                client-focused problem solving. He has worked on digital
                solutions for industries including healthcare, real estate,
                local services, hospitality, education, construction,
                e-commerce and professional services.
              </p>
              <p>
                Deepanshu is focused on building practical technology that
                delivers measurable business value rather than technology
                for its own sake.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedLink
                href={siteConfig.resumePath}
                download
                eventName="resume_download"
                className="btn-primary"
              >
                <Download className="size-4" aria-hidden="true" />
                Download resume
              </TrackedLink>
              <Link href="/contact" className="btn-secondary">
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Founder journey"
        title="From technical curiosity to client responsibility"
        className="bg-[var(--surface-soft)]"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Lightbulb,
              title: 'Technical interests',
              text: 'Web platforms, generative AI, workflow automation, data, cloud systems and useful software architecture.',
            },
            {
              icon: Target,
              title: 'Working philosophy',
              text: 'Understand the business problem, remove unnecessary complexity and communicate decisions clearly.',
            },
            {
              icon: GraduationCap,
              title: 'Long-term vision',
              text: 'Build responsible products and ventures that make advanced technology practical for more businesses.',
            },
          ].map(function renderCard(item) {
            const Icon = item.icon;

            return (
              <article key={item.title} className="surface p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-400/12 text-sky-400">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {item.text}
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
          education.specialization + ' at ' + education.institution
        }
      >
        <div className="surface p-7 sm:p-9">
          <p className="text-sm font-semibold text-amber-500">
            {education.period}
          </p>
          <h2 className="mt-3 text-2xl font-bold">
            Academic interests
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {education.interests.map(function renderInterest(interest) {
              return (
                <span
                  key={interest}
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-medium"
                >
                  {interest}
                </span>
              );
            })}
          </div>
        </div>
      </Section>
    </>
  );
}
