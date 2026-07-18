import type { Metadata } from 'next';
import {
  PageIntro,
  Section,
} from '@/components/ui';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Privacy Policy',
  'Privacy information for the Deepanshu Kumar Prajapati portfolio website.',
  '/privacy-policy'
);

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Privacy Policy"
        description="Review this policy with qualified legal counsel and adapt it to the final analytics, hosting and data-processing setup."
      />

      <Section eyebrow="Privacy" title="How information is handled">
        <div className="surface prose-custom p-7 sm:p-10">
          <h2>Information submitted through the contact form</h2>
          <p>
            Contact-form information is used to review and respond to the
            enquiry. Depending on the configured service, the information may
            be delivered through the selected email provider.
          </p>

          <h2>Analytics</h2>
          <p>
            Optional analytics scripts are designed to load only after
            consent. Available integrations include Google Analytics,
            Google Tag Manager, Microsoft Clarity and the LinkedIn Insight
            Tag. Remove integrations that are not required.
          </p>

          <h2>Retention and deletion</h2>
          <p>
            Define a documented retention period for enquiry information.
            Provide a verified professional email address through which a
            person can request access, correction or deletion where
            applicable.
          </p>

          <h2>Third-party services</h2>
          <p>
            Hosting, email and analytics providers may process limited
            technical or contact information according to their own terms.
            The final published policy should identify every enabled
            provider.
          </p>

          <h2>Policy updates</h2>
          <p>
            Add an effective date and update this document whenever the
            website&apos;s data-processing practices change.
          </p>
        </div>
      </Section>
    </>
  );
}
