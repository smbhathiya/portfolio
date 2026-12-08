"use client";

export function BackgroundGlow() {
  return (
    <div
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle architectural top spotlight */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[540px] rounded-full bg-radial from-foreground/[0.045] dark:from-foreground/[0.06] via-transparent to-transparent blur-3xl" />

      {/* Whisper-subtle bottom ambient depth */}
      <div className="absolute bottom-[-25%] right-[-10%] w-[640px] h-[480px] rounded-full bg-radial from-foreground/[0.03] dark:from-foreground/[0.04] via-transparent to-transparent blur-3xl" />
    </div>
  );
}
