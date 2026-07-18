import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/site';
import {
  AppIcon,
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Services',
  'Website development, AI automation, chatbots, voice agents, SEO, advertising, analytics, integrations and technology consulting.',
  '/services'
);

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Practical digital capabilities for growing businesses"
        description="Services can be delivered personally or through suitable professional collaboration, depending on scope."
      />

      <Section
        eyebrow="Capabilities"
        title="Choose the problem before choosing the tool"
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(function renderService(service) {
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="surface scroll-mt-28 p-7"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-400/12 text-sky-400">
                  <AppIcon name={service.icon} />
                </span>
                <h2 className="mt-5 text-2xl font-bold">{service.title}</h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {service.description}
                </p>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wider">
                  Common use cases
                </h3>
                <ul className="mt-3 grid gap-2 text-sm text-[var(--muted)]">
                  {service.useCases.map(function renderUseCase(item) {
                    return <li key={item}>• {item}</li>;
                  })}
                </ul>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wider">
                  Potential benefits
                </h3>
                <ul className="mt-3 grid gap-2 text-sm text-[var(--muted)]">
                  {service.benefits.map(function renderBenefit(item) {
                    return <li key={item}>• {item}</li>;
                  })}
                </ul>

                <Link
                  href={
                    '/contact?service=' +
                    encodeURIComponent(service.title)
                  }
                  className="btn-secondary mt-7"
                >
                  Discuss your project
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </Section>
    </>
  );
}
