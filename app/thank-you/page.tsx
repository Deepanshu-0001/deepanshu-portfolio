import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor(
  'Thank You',
  'Your enquiry has been submitted.',
  '/thank-you',
  { noIndex: true }
);

export default function ThankYouPage() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="surface mx-auto max-w-2xl p-8 text-center sm:p-12">
          <CheckCircle2
            className="mx-auto size-14 text-emerald-500"
            aria-hidden="true"
          />
          <h1 className="mt-6 text-4xl font-black">Thank you</h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Your enquiry has been submitted. The supplied information will
            be reviewed before a response is prepared.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/projects" className="btn-primary">
              Explore projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/" className="btn-secondary">
              Return home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
