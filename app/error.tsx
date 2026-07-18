'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(
    function reportError() {
      console.error(error);
    },
    [error]
  );

  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="surface mx-auto max-w-2xl p-8 text-center sm:p-12">
          <p className="eyebrow">Unexpected error</p>
          <h1 className="text-4xl font-black">
            This page could not be displayed
          </h1>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Retry the request. If the problem continues, return to the home
            page.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className="btn-primary"
              onClick={reset}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Try again
            </button>
            <Link href="/" className="btn-secondary">
              Return home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
