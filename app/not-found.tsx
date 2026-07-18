import Link from 'next/link';
import {
  ArrowLeft,
  Search,
} from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="surface mx-auto max-w-2xl p-8 text-center sm:p-12">
          <Search
            className="mx-auto size-14 text-[var(--accent)]"
            aria-hidden="true"
          />
          <p className="eyebrow mt-6">404</p>
          <h1 className="text-4xl font-black">Page not found</h1>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            The address may be outdated, incomplete or no longer available.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Return home
            </Link>
            <Link href="/projects" className="btn-secondary">
              Browse projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
