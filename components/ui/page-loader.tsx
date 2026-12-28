"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import { getSeasonColors } from "@/lib/season-colors";
import logoImg from "@/public/logo.png";

/** The nano swarm waits this long too, so it assembles as the logo scatters. */
export const LOADER_MS = 1500;

const GATHER_MS = 950;
const SCATTER_MS = 500;
const LOGO_WIDTH = 220;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * logoImg.height) / logoImg.width);
/** Pixels between neighbouring particles in the logo. */
const GAP = 2.5;

interface Speck {
  /** Its place in the logo, from the centre. */
  x: number;
  y: number;
  /** Where it flies in from, as a fraction of the screen from the centre. */
  fromX: number;
  fromY: number;
  curl: number;
  delay: number;
  size: number;
  color: string;
}

/** Turns the logo's solid pixels into particles, blended from main to accent. */
function createSpecks(
  logo: HTMLImageElement,
  main: string,
  accent: string,
): Speck[] {
  const sampler = document.createElement("canvas");
  sampler.width = LOGO_WIDTH;
  sampler.height = LOGO_HEIGHT;
  const ctx = sampler.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.drawImage(logo, 0, 0, LOGO_WIDTH, LOGO_HEIGHT);
  const { data } = ctx.getImageData(0, 0, LOGO_WIDTH, LOGO_HEIGHT);
  const specks: Speck[] = [];
  for (let y = 0; y < LOGO_HEIGHT; y += GAP) {
    for (let x = 0; x < LOGO_WIDTH; x += GAP) {
      const pixel = Math.floor(y) * LOGO_WIDTH + Math.floor(x);
      if (data[pixel * 4 + 3] < 128) continue;
      const blend = Math.round((x / LOGO_WIDTH) * 100);
      specks.push({
        x: x - LOGO_WIDTH / 2,
        y: y - LOGO_HEIGHT / 2,
        fromX: Math.random() - 0.5,
        fromY: Math.random() - 0.5,
        curl: (Math.random() - 0.5) * 160,
        delay: (x / LOGO_WIDTH) * 0.25 + Math.random() * 0.2,
        size: 1 + Math.random() * 0.9,
        color: `color-mix(in srgb, ${accent} ${blend}%, ${main})`,
      });
    }
  }
  return specks;
}

function ParticleLogo({
  colors: [main, accent],
}: {
  colors: [string, string];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    mountedRef.current ||= performance.now();

    let rafId = 0;
    let specks: Speck[] = [];
    let began = 0;

    const drawSpeck = (speck: Speck, gathered: number, scatter: number) => {
      const t = Math.min(Math.max((gathered - speck.delay) / 0.55, 0), 1);
      const away = (1 - t) ** 3;
      const bend = Math.sin(away * Math.PI) * speck.curl;
      const push = 1 + scatter * scatter * (2 + speck.delay * 10);
      const x = speck.x * push + speck.fromX * width * away + bend;
      const y = speck.y * push + speck.fromY * height * away - bend * 0.6;
      ctx.fillRect(x, y, speck.size, speck.size);
      return t;
    };

    const frame = (now: number) => {
      began ||= now;
      const gathered = (now - began) / GATHER_MS;
      const leaving = now - mountedRef.current - LOADER_MS;
      const scatter = Math.max(0, leaving / SCATTER_MS);
      // The particles melt into clear glass, which breaks up again at the end.
      const set = Math.min(Math.max((gathered - 0.72) / 0.3, 0), 1);
      const glass = set * Math.max(0, 1 - scatter * 3);
      if (glassRef.current) {
        glassRef.current.style.opacity = String(glass);
      }
      ctx.setTransform(ratio, 0, 0, ratio, canvas.width / 2, canvas.height / 2);
      ctx.clearRect(-width / 2, -height / 2, width, height);
      for (const speck of specks) {
        const visible = Math.max(0, 1 - scatter);
        const moving = gathered < speck.delay + 0.55;
        ctx.fillStyle = speck.color;
        if (moving) {
          // Fainter copies slightly in the past read as light trails.
          ctx.globalAlpha = 0.16 * visible;
          drawSpeck(speck, gathered - 0.03, scatter);
          ctx.globalAlpha = 0.32 * visible;
          drawSpeck(speck, gathered - 0.015, scatter);
        }
        ctx.globalAlpha = visible * (1 - glass * 0.85);
        drawSpeck(speck, gathered, scatter);
      }
      if (scatter < 1) rafId = window.requestAnimationFrame(frame);
    };

    const logo = new window.Image();
    logo.onload = () => {
      specks = createSpecks(logo, main, accent);
      rafId = window.requestAnimationFrame(frame);
    };
    logo.src = logoImg.src;

    return () => {
      logo.onload = null;
      window.cancelAnimationFrame(rafId);
    };
  }, [main, accent]);

  return (
    <>
      <svg width="0" height="0" className="absolute">
        <filter
          id="loader-glass"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          {/* A thin bright rim is all it takes to read as glass */}
          <feMorphology in="SourceAlpha" operator="erode" radius="0.7" result="core" />
          <feComposite in="SourceAlpha" in2="core" operator="out" result="outline" />
          <feColorMatrix
            in="outline"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0"
            result="rim"
          />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
      </svg>
      <div
        ref={glassRef}
        className="loader-glass absolute"
        style={{ width: LOGO_WIDTH, height: LOGO_HEIGHT, opacity: 0 }}
      >
        <div style={{ "--logo": `url(${logoImg.src})` } as CSSProperties} />
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </>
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

  // Set after mounting: the server can't know the theme, so it can't be in the HTML.
  useEffect(() => {
    loaderRef.current?.style.setProperty("--main", main);
    loaderRef.current?.style.setProperty("--accent-glow", accent);
  }, [main, accent]);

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
          className="page-loader fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
          aria-hidden="true"
        >
          {/* A faint logo holds the spot until the particles arrive */}
          <Image
            src={logoImg}
            alt=""
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            priority
            className="invert dark:invert-0 opacity-[0.06]"
          />
          <ParticleLogo colors={[main, accent]} />
          <div className="absolute left-1/2 top-1/2 mt-28 flex -translate-x-1/2 flex-col items-center gap-4">
            <span className="font-display text-xs font-bold uppercase tracking-[0.35em] text-foreground pl-[0.35em]">
              Bhathiya<span className="text-muted-foreground">.dev</span>
            </span>
            <span className="loader-line">
              <span
                className="loader-fill"
                style={{ animationDuration: `${LOADER_MS}ms` }}
              />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
