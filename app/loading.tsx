export default function Loading() {
  return (
    <div
      className="flex-1 min-h-[60vh] flex items-center justify-center px-5 font-mono text-xs text-muted-foreground"
      role="status"
      aria-label="Loading page"
    >
      <div className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-4 py-2.5">
        <span className="text-status">$</span>
        <span className="text-foreground">loading route</span>
        <span className="inline-block w-1.5 h-3.5 bg-foreground/80 animate-pulse" />
      </div>
    </div>
  );
}
