"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  { prefix: "$", text: "bhathiya --init", isCommand: true, delay: 0.05 },
  {
    prefix: "✓",
    text: "compiling stack [next · ts · rust]",
    isCommand: false,
    delay: 0.28,
  },
  { prefix: "✓", text: "ready — bhathiya.dev", isCommand: false, delay: 0.56 },
];

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const delay = prefersReduced ? 0 : 1050;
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
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background px-6 pointer-events-auto"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full max-w-[320px] rounded-xl border border-border/80 bg-card/85 px-5 py-4 shadow-sm font-mono text-xs"
          >
            {/* Minimal terminal header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60">
              <span className="text-[10px] tracking-widest uppercase text-muted-foreground">
                bhathiya.dev — zsh
              </span>
              <span className="h-2 w-2 rounded-full bg-status" />
            </div>

            {/* Boot lines */}
            <div className="space-y-2">
              {bootLines.map((line, i) => (
                <motion.div
                  key={line.text}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: line.delay,
                    ease: "easeOut",
                  }}
                  className="flex items-center gap-2"
                >
                  <span
                    className={
                      line.isCommand
                        ? "text-muted-foreground select-none"
                        : "text-status select-none"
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
                      className="inline-block w-1.5 h-3.5 bg-foreground/80 ml-0.5"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
