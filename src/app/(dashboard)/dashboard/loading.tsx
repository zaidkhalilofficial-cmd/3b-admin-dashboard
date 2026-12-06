// Shown instantly on navigation while the page's server data loads; the sidebar stays put.
export default function Loading() {
  return (
    <div className="animate-pulse space-y-6" aria-busy="true" aria-label="Loading">
      <div className="h-8 w-full max-w-56 rounded-lg bg-border" />
      <div className="h-4 w-full max-w-80 rounded bg-border/70" />
      <div className="space-y-3 rounded-xl border border-border bg-surface p-5 shadow-card">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="h-4 flex-1 rounded bg-border/70" />
            <div className="h-4 flex-1 rounded bg-border/70" />
            <div className="h-4 w-24 rounded bg-border/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
