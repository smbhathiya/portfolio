"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import type { Season } from "@/lib/season";

type ActiveSeason = Exclude<Season, null>;

const seasonAccents: Record<
  ActiveSeason | "default",
  { accentText: string; accentGlow: string }
> = {
  default: {
    accentText: "text-status",
    accentGlow: "from-sky-300/15 dark:from-sky-300/10",
  },
  christmas: {
    accentText: "text-sky-500 dark:text-sky-300",
    accentGlow: "from-sky-300/24 dark:from-sky-400/15",
  },
  "new-year": {
    accentText: "text-violet-500 dark:text-violet-300",
    accentGlow: "from-violet-400/24 dark:from-violet-400/15",
  },
  avurudu: {
    accentText: "text-orange-500 dark:text-amber-300",
    accentGlow: "from-orange-400/24 dark:from-amber-400/15",
  },
  vesak: {
    accentText: "text-yellow-600 dark:text-yellow-200",
    accentGlow: "from-yellow-300/24 dark:from-yellow-200/15",
  },
  deepavali: {
    accentText: "text-fuchsia-500 dark:text-fuchsia-300",
    accentGlow: "from-fuchsia-400/24 dark:from-fuchsia-500/15",
  },
  eid: {
    accentText: "text-emerald-600 dark:text-emerald-300",
    accentGlow: "from-emerald-400/24 dark:from-emerald-400/15",
  },
  independence: {
    accentText: "text-red-500 dark:text-amber-300",
    accentGlow: "from-red-400/20 dark:from-amber-400/14",
  },
};

const bootLines = [
  { prefix: "$", text: "bhathiya --init", isCommand: true, delay: 0.03 },
  { prefix: "›", text: "resolving host bhathiya.dev", isCommand: false, delay: 0.06 },
  { prefix: "✓", text: "secure connection established", isCommand: false, delay: 0.11 },
  { prefix: "✓", text: "syncing profile & timeline", isCommand: false, delay: 0.16 },
  { prefix: "✓", text: "indexing featured projects", isCommand: false, delay: 0.21 },
  { prefix: "✓", text: "hydrating ui & motion engine", isCommand: false, delay: 0.26 },
  { prefix: "✓", text: "applying theme preferences", isCommand: false, delay: 0.31 },
  { prefix: "✓", text: "ready — welcome", isCommand: false, delay: 0.36 },
];

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const { season, snowEnabled } = useSeasonal();
  const activeKey = snowEnabled && season ? season : "default";
  const accent = seasonAccents[activeKey];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const delay = prefersReduced ? 0 : 650;
    const timer = window.setTimeout(() => setVisible(false), delay);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="page-loader fixed inset-0 z-[100] flex items-center justify-center bg-background px-6 pointer-events-auto overflow-hidden"
          aria-hidden="true"
        >
          {/* Subtle seasonal ambient glow behind the frameless terminal lines */}
          <div
            className={`absolute w-[440px] h-[240px] rounded-full bg-radial ${accent.accentGlow} via-transparent to-transparent blur-3xl pointer-events-none`}
          />

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[320px] font-mono text-xs sm:text-[13px] space-y-2"
          >
            {bootLines.map((line, i) => (
              <motion.div
                key={line.text}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.15,
                  delay: line.delay,
                  ease: "easeOut",
                }}
                className="flex items-center gap-2.5"
              >
                <span
                  className={
                    line.isCommand
                      ? "text-muted-foreground select-none"
                      : `${accent.accentText} select-none`
                  }
                >
                  {line.prefix}
                </span>
                <span
                  className={
                    line.isCommand
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }
                >
                  {line.text}
                </span>
                {i === bootLines.length - 1 && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{
                      duration: 0.75,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="inline-block w-1.5 h-3.5 bg-foreground/85 ml-0.5"
                  />
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
