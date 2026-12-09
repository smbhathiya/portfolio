"use client";

export function BackgroundGlow() {
  return (
    <div
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle architectural top spotlight with slow ambient breathing */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[540px]">
        <div className="w-full h-full rounded-full bg-radial from-foreground/[0.048] dark:from-foreground/[0.065] via-transparent to-transparent blur-3xl animate-ambient-float" />
      </div>

      {/* Whisper-subtle bottom ambient depth with slow drift */}
      <div className="absolute bottom-[-25%] right-[-10%] w-[640px] h-[480px] rounded-full bg-radial from-foreground/[0.032] dark:from-foreground/[0.045] via-transparent to-transparent blur-3xl animate-ambient-drift" />
    </div>
  );
}
