export default function Loading() {
  return (
    <div
      className="flex-1 min-h-[60vh] flex items-center justify-center px-5 font-mono text-xs text-muted-foreground"
      role="status"
      aria-label="Loading page"
    >
      <div className="inline-flex items-center gap-2">
        <span className="text-status">&gt;</span>
        <span className="text-foreground tracking-wider">loading</span>
        <span className="inline-block w-1.5 h-4 bg-foreground/80 animate-pulse" />
      </div>
    </div>
  );
}
