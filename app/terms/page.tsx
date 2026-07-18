import type { Metadata } from 'next';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Terms',
  'Terms of use for the Deepanshu Kumar Prajapati portfolio website.',
  '/terms'
);

export default function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Terms of Use"
        description="Review and adapt these general website terms with qualified legal counsel before publication."
      />

      <Section eyebrow="Terms" title="Website use">
        <div className="surface prose-custom p-7 sm:p-10">
          <h2>Informational purpose</h2>
          <p>
            Portfolio content describes professional capabilities, projects
            and areas of interest. It does not create a client relationship
            or a binding offer.
          </p>

          <h2>Project information</h2>
          <p>
            Case studies intentionally use labelled placeholders where
            verified performance results, dates, links or screenshots have
            not yet been supplied.
          </p>

          <h2>No performance guarantee</h2>
          <p>
            Search rankings, advertising outcomes, revenue, lead volume and
            other commercial results depend on many factors and are not
            guaranteed.
          </p>

          <h2>Intellectual property</h2>
          <p>
            Replace placeholder assets and confirm permission for every
            client logo, screenshot, testimonial and third-party work before
            publication.
          </p>

          <h2>External links</h2>
          <p>
            External websites are operated independently. Their availability,
            security and content are outside this portfolio&apos;s control.
          </p>
        </div>
      </Section>
    </>
  );
}
