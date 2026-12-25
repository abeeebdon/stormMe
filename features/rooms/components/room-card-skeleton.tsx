export function RoomCardSkeleton() {
  return (
    <div
      className="flex h-full flex-col rounded-3xl border border-border/80 bg-surface p-5 shadow-sm"
      aria-hidden="true"
    >
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 shrink-0 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="h-4 w-2/3 animate-pulse rounded bg-surface-muted" />
            <div className="h-4 w-6 animate-pulse rounded-full bg-surface-muted" />
          </div>
          <div className="h-3 w-full animate-pulse rounded bg-surface-muted" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-surface-muted" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="h-6 w-16 animate-pulse rounded-full bg-surface-muted" />
        <div className="h-6 w-20 animate-pulse rounded-full bg-surface-muted" />
        <div className="h-6 w-14 animate-pulse rounded-full bg-surface-muted" />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3">
        <div className="h-3 w-20 animate-pulse rounded bg-surface-muted" />
        <div className="h-3 w-14 animate-pulse rounded bg-surface-muted" />
      </div>
    </div>
  );
}
