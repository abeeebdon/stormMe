export function ScreenLoading({ label = "Loading…" }: { label?: string }) {
  return (
    <div
      role="status"
      className="flex h-full items-center justify-center bg-surface-muted/70 px-4 py-10 text-sm font-medium text-muted-foreground"
    >
      {label}
    </div>
  );
}
