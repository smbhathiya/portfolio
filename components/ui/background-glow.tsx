"use client";

import { NanoSwarm } from "@/components/ui/nano-swarm";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import type { Season } from "@/lib/season";

const glowPalettes: Record<
  Exclude<Season, null> | "default",
  { top: string; bottom: string; left: string }
> = {
  default: {
    top: "from-sky-300/20 dark:from-sky-300/14",
    bottom: "from-cyan-300/15 dark:from-sky-400/10",
    left: "from-sky-200/15 dark:from-sky-300/8",
  },
  christmas: {
    top: "from-sky-300/20 dark:from-sky-300/14",
    bottom: "from-cyan-300/15 dark:from-sky-400/10",
    left: "from-sky-200/15 dark:from-sky-300/8",
  },
  "new-year": {
    top: "from-violet-400/20 dark:from-violet-400/16",
    bottom: "from-indigo-400/16 dark:from-indigo-400/14",
    left: "from-fuchsia-300/14 dark:from-violet-300/10",
  },
  avurudu: {
    top: "from-orange-400/22 dark:from-amber-400/16",
    bottom: "from-rose-400/15 dark:from-rose-500/12",
    left: "from-amber-300/16 dark:from-orange-400/10",
  },
  vesak: {
    top: "from-yellow-300/22 dark:from-yellow-200/15",
    bottom: "from-amber-200/16 dark:from-amber-200/10",
    left: "from-yellow-200/15 dark:from-yellow-100/8",
  },
  deepavali: {
    top: "from-fuchsia-400/20 dark:from-fuchsia-500/15",
    bottom: "from-rose-400/18 dark:from-rose-500/14",
    left: "from-pink-300/16 dark:from-pink-400/10",
  },
  eid: {
    top: "from-emerald-400/20 dark:from-emerald-400/15",
    bottom: "from-teal-300/16 dark:from-teal-400/12",
    left: "from-emerald-300/15 dark:from-emerald-300/10",
  },
  independence: {
    top: "from-red-400/18 dark:from-red-500/14",
    bottom: "from-amber-400/16 dark:from-amber-400/12",
    left: "from-emerald-400/14 dark:from-emerald-500/10",
  },
};

export function BackgroundGlow() {
  const { season, snowEnabled } = useSeasonal();
  const activeSeason = snowEnabled && season ? season : null;
  const palette = glowPalettes[activeSeason ?? "default"];

  return (
    <div
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Permanent ambient top spotlight with slow breathing */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[540px]">
        <div
          className={`w-full h-full rounded-full bg-radial via-transparent to-transparent blur-3xl animate-ambient-float ${palette.top}`}
        />
      </div>

      {/* Permanent bottom ambient depth with slow drift */}
      <div
        className={`absolute bottom-[-25%] right-[-10%] w-[640px] h-[480px] rounded-full bg-radial via-transparent to-transparent blur-3xl animate-ambient-drift ${palette.bottom}`}
      />

      {/* Secondary soft ambient glow on left edge */}
      <div
        className={`absolute top-[38%] left-[-12%] w-[460px] h-[460px] rounded-full bg-radial via-transparent to-transparent blur-3xl animate-ambient-float ${palette.left}`}
      />

      {/* Particle swarm that travels with the scroll */}
      <NanoSwarm season={activeSeason} />

      {/* Seasonal parallax dust & 4-corner viewport overlays */}
      {activeSeason === "christmas" && (
        <>
          <div className="winter-bg-snow absolute inset-0 opacity-60 dark:opacity-50" />
          <div className="winter-page-frost fixed inset-0 pointer-events-none" />
        </>
      )}
      {activeSeason === "new-year" && (
        <>
          <div className="new-year-bg-dust absolute inset-0 opacity-60 dark:opacity-50" />
          <div className="new-year-page-glow fixed inset-0 pointer-events-none" />
        </>
      )}
      {activeSeason === "avurudu" && (
        <>
          <div className="avurudu-bg-dust absolute inset-0 opacity-60 dark:opacity-50" />
          <div className="avurudu-page-glow fixed inset-0 pointer-events-none" />
        </>
      )}
      {activeSeason === "vesak" && (
        <>
          <div className="vesak-bg-dust absolute inset-0 opacity-60 dark:opacity-50" />
          <div className="vesak-page-glow fixed inset-0 pointer-events-none" />
        </>
      )}
      {activeSeason === "deepavali" && (
        <>
          <div className="deepavali-bg-dust absolute inset-0 opacity-60 dark:opacity-50" />
          <div className="deepavali-page-glow fixed inset-0 pointer-events-none" />
        </>
      )}
      {activeSeason === "eid" && (
        <>
          <div className="eid-bg-dust absolute inset-0 opacity-60 dark:opacity-50" />
          <div className="eid-page-glow fixed inset-0 pointer-events-none" />
        </>
      )}
      {activeSeason === "independence" && (
        <div className="independence-page-glow fixed inset-0 pointer-events-none" />
      )}
    </div>
  );
}
