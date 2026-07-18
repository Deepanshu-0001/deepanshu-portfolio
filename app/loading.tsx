export default function Loading() {
  return (
    <div
      className="container-shell section-space"
      aria-label="Loading page"
      aria-live="polite"
    >
      <div className="animate-pulse space-y-5">
        <div className="h-4 w-32 rounded-full bg-[var(--surface-strong)]" />
        <div className="h-12 max-w-2xl rounded-2xl bg-[var(--surface-strong)]" />
        <div className="h-6 max-w-xl rounded-xl bg-[var(--surface-strong)]" />
        <div className="grid gap-5 pt-8 md:grid-cols-3">
          {[1, 2, 3].map(function renderSkeleton(item) {
            return (
              <div
                key={item}
                className="h-64 rounded-3xl bg-[var(--surface-strong)]"
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
