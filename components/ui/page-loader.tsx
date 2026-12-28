"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import { getQuality } from "@/lib/effects-quality";
import { getSeasonColors } from "@/lib/season-colors";

/** The nano swarm waits this long too, so it assembles as the text scatters. */
export const LOADER_MS = 1500;

/** Time between lines, and how long a line's particles take to form it. */
const LINE_MS = 105;
const FORM_MS = 460;
const SCATTER_MS = 500;

const BOOT_LINES = [
  { prefix: "$", text: "bhathiya --init" },
  { prefix: "›", text: "resolving host bhathiya.dev" },
  { prefix: "✓", text: "secure connection established" },
  { prefix: "✓", text: "syncing profile & timeline" },
  { prefix: "✓", text: "indexing featured projects" },
  { prefix: "✓", text: "hydrating ui & motion engine" },
  { prefix: "✓", text: "applying theme preferences" },
  { prefix: "✓", text: "ready — welcome" },
];

interface Speck {
  line: number;
  x: number;
  y: number;
  /** Where it flies in from, relative to its place in the text. */
  fromX: number;
  fromY: number;
  delay: number;
  size: number;
  isAccent: boolean;
}

/** Turns the text on screen into particles that sit exactly on its letters. */
function createSpecks(lines: HTMLElement[], gap: number): Speck[] {
  const sampler = document.createElement("canvas");
  const ctx = sampler.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const specks: Speck[] = [];
  lines.forEach((element, line) => {
    const box = element.getBoundingClientRect();
    const width = (sampler.width = Math.ceil(box.width));
    const height = (sampler.height = Math.ceil(box.height));
    if (!width || !height) return;
    const style = getComputedStyle(element);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.textBaseline = "middle";
    for (const part of element.querySelectorAll("[data-text]")) {
      const place = part.getBoundingClientRect();
      ctx.fillText(part.textContent ?? "", place.left - box.left, height / 2);
    }
    const { data } = ctx.getImageData(0, 0, width, height);
    for (let y = 0; y < height; y += gap) {
      for (let x = 0; x < width; x += gap) {
        const pixel = Math.floor(y) * width + Math.floor(x);
        if (data[pixel * 4 + 3] < 90) continue;
        const angle = Math.random() * Math.PI * 2;
        const reach = 40 + Math.random() ** 2 * 260;
        specks.push({
          line,
          x: box.left + x,
          y: box.top + y,
          fromX: Math.cos(angle) * reach,
          fromY: Math.sin(angle) * reach,
          // Letters form from left to right, as if typed.
          delay: (x / width) * 0.35 + Math.random() * 0.1,
          size: 0.9 + Math.random() * 0.8,
          isAccent: Math.random() < 0.4,
        });
      }
    }
  });
  // Grouped by colour, because switching colours is slow on a canvas.
  return specks.sort((a, b) => Number(a.isAccent) - Number(b.isAccent));
}

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

/** Particles that gather into each terminal line, then blow away at the end. */
function LineParticles({
  linesRef,
  colors: [main, accent],
}: {
  linesRef: RefObject<HTMLDivElement | null>;
  colors: [string, string];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beganRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const list = linesRef.current;
    if (!canvas || !ctx || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const quality = getQuality();
    const ratio = Math.min(window.devicePixelRatio || 1, quality.pixelRatio);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    beganRef.current ||= performance.now();

    const lines = [...list.children] as HTMLElement[];
    // Without effects the lines simply appear one after the other.
    const specks =
      quality.particles === 0
        ? []
        : createSpecks(lines, quality.trails > 1 ? 1.4 : 2);
    let rafId = 0;

    const frame = (now: number) => {
      const elapsed = now - beganRef.current;
      const scatter = clamp((elapsed - LOADER_MS) / SCATTER_MS);
      // The first line is there from the start; each next one follows the last.
      const formed = lines.map((_, line) =>
        line === 0 ? 1.45 : (elapsed - line * LINE_MS) / FORM_MS,
      );
      // Once its particles land, a line turns into real, sharp text.
      const sharp = formed.map((t) => clamp((t - 1) / 0.35));
      lines.forEach((element, line) => {
        element.style.opacity = String(sharp[line] * (1 - clamp(scatter * 6)));
      });

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      let color = "";
      for (const speck of specks) {
        const t = clamp((formed[speck.line] - speck.delay) / 0.55);
        const alpha = scatter > 0 ? 1 - scatter : t * (1 - sharp[speck.line]);
        if (alpha <= 0.01) continue;
        const next = speck.isAccent ? accent : main;
        if (next !== color) ctx.fillStyle = color = next;
        ctx.globalAlpha = alpha;
        const away = (1 - t) ** 3 + scatter * scatter * 0.9;
        // Shrinks as it flies off, so the text turns to dust.
        const size = speck.size * (1 - scatter * 0.4);
        ctx.fillRect(
          speck.x + speck.fromX * away,
          speck.y + speck.fromY * away - scatter * 14,
          size,
          size,
        );
      }
      if (scatter < 1) rafId = window.requestAnimationFrame(frame);
    };
    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [linesRef, main, accent]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 size-full pointer-events-none"
    />
  );
}

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const { season, snowEnabled } = useSeasonal();
  const { resolvedTheme } = useTheme();
  const [main, accent] = getSeasonColors(
    snowEnabled ? season : null,
    resolvedTheme !== "light",
  );
  const loaderRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  // Set after mounting: the server can't know the theme, so it can't be in the HTML.
  useEffect(() => {
    loaderRef.current?.style.setProperty("--main", main);
  }, [main]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => setVisible(false),
      prefersReduced ? 0 : LOADER_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          ref={loaderRef}
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: SCATTER_MS / 1000, ease: "easeIn" }}
          className="page-loader fixed inset-0 z-[100] flex items-center justify-center bg-background px-6 overflow-hidden"
          aria-hidden="true"
        >
          <div className="loader-glow absolute h-[280px] w-[520px]" />
          <div
            ref={linesRef}
            className="relative w-full max-w-[320px] space-y-2 font-mono text-xs sm:text-[13px]"
          >
            {BOOT_LINES.map(({ prefix, text }, index) => (
              <div
                key={text}
                className={`flex items-center gap-2.5 ${index === 0 ? "font-medium text-foreground" : "text-muted-foreground opacity-0"}`}
              >
                <span
                  data-text
                  className={
                    index === 0 ? "text-muted-foreground" : "loader-mark"
                  }
                >
                  {prefix}
                </span>
                <span data-text>{text}</span>
                {index === BOOT_LINES.length - 1 && (
                  <span className="h-3.5 w-1.5 animate-pulse bg-foreground/85" />
                )}
              </div>
            ))}
          </div>
          <LineParticles linesRef={linesRef} colors={[main, accent]} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
