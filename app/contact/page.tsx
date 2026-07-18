import type { Metadata } from 'next';
import {
  Mail,
  MessageCircle,
} from 'lucide-react';
import { LinkedInIcon } from '@/components/brand-icons';
import { siteConfig } from '@/data/site';
import { ContactForm } from '@/components/contact-form';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { TrackedLink } from '@/components/client-shell';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Contact',
  'Contact Deepanshu Kumar Prajapati for projects, technology consulting, collaborations and relevant professional opportunities.',
  '/contact'
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Describe the problem you want to solve"
        description="Project context, constraints and desired outcomes make the first conversation more useful."
      />

      <Section
        eyebrow="Professional enquiries"
        title="Projects, collaborations and opportunities"
      >
        <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
          <aside className="surface h-fit p-7">
            <h2 className="text-2xl font-bold">Other contact options</h2>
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

              {siteConfig.email ? (
                <TrackedLink
                  href={'mailto:' + siteConfig.email}
                  eventName="email_click"
                  className="btn-secondary justify-start"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Email
                </TrackedLink>
              ) : (
                <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-600 dark:text-amber-300">
                  Add NEXT_PUBLIC_CONTACT_EMAIL before launch.
                </p>
              )}

              {siteConfig.whatsapp ? (
                <TrackedLink
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  className="btn-secondary justify-start"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </TrackedLink>
              ) : null}
            </div>
          </aside>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
