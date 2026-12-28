"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import { getSeasonColors, type SeasonColors } from "@/lib/season-colors";

/** Cards, buttons and menu links whose edge comes alive on hover. */
const HOSTS = [
  '[class*="bg-card/"]:is([class*="rounded-2xl"], [class*="rounded-xl"])',
  '.glass[class*="rounded-xl"]',
  '[data-slot="button"]',
  "header nav a",
  ':is(a, button)[class*="rounded-full"]',
].join(", ");

interface Particle {
  /** Place along the edge, from 0 to 1. */
  place: number;
  pace: number;
  /** Distance in from the edge, in pixels. */
  inset: number;
  size: number;
  color: string;
}

/** Point on a rounded rectangle, `place` (0 to 1) of the way around it. */
function edgePoint(place: number, w: number, h: number, r: number) {
  const across = w - 2 * r;
  const down = h - 2 * r;
  const corner = (Math.PI * r) / 2;
  let along = (place % 1) * 2 * (across + down + 2 * corner);
  // Each side runs straight, then turns its corner: top, right, bottom, left.
  const sides = [
    { length: across, x: r, y: 0, dx: 1, dy: 0, cx: w - r, cy: r },
    { length: down, x: w, y: r, dx: 0, dy: 1, cx: w - r, cy: h - r },
    { length: across, x: w - r, y: h, dx: -1, dy: 0, cx: r, cy: h - r },
    { length: down, x: 0, y: h - r, dx: 0, dy: -1, cx: r, cy: r },
  ];
  for (const [i, side] of sides.entries()) {
    if (along <= side.length) {
      return { x: side.x + side.dx * along, y: side.y + side.dy * along };
    }
    along -= side.length;
    if (along <= corner) {
      const angle = ((i - 1) * Math.PI) / 2 + along / Math.max(r, 0.01);
      return {
        x: side.cx + Math.cos(angle) * r,
        y: side.cy + Math.sin(angle) * r,
      };
    }
    along -= corner;
  }
  return { x: r, y: 0 };
}

/** Starts particles inside one element; they fade out after `leave`. */
function startParticles(host: HTMLElement, colors: SeasonColors) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.className = "nano-hover";
  canvas.setAttribute("aria-hidden", "true");
  const style = getComputedStyle(host);
  if (style.position === "static") host.style.position = "relative";
  host.dataset.nano = "";

  const width = host.clientWidth;
  const height = host.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  // Menu links have no corners of their own, but their highlight is a pill.
  const shortest = Math.min(width, height);
  const rounding = host.matches("nav a") ? shortest : parseFloat(style.borderTopLeftRadius) || 0;
  const corner = Math.min(rounding, shortest / 2);
  canvas.style.borderRadius = `${corner}px`;
  // First, not last: Tailwind's space-y-* spaces every child but the last.
  host.prepend(canvas);

  const around = 2 * (width + height);
  const particles = Array.from(
    { length: Math.round(Math.min(110, 14 + around / 16)) },
    (): Particle => ({
      place: Math.random(),
      pace: (30 + Math.random() * 60) / around,
      inset: 0.8 + Math.random() ** 3 * 4,
      size: 0.8 + Math.random() ** 3 * 1.5,
      color: colors[Math.random() < 0.5 ? 0 : 1],
    }),
  );

  const mouse = { x: width / 2, y: height / 2 };
  let shown = true;
  let strength = 0;
  // Starts at one so the first trails never reach behind the edge's start.
  let time = 1;
  let lastFrame = 0;

  const frame = (now: number) => {
    const dt = Math.min((now - (lastFrame || now)) / 1000, 0.032);
    lastFrame = now;
    time += dt;
    strength += ((shown ? 1 : 0) - strength) * (1 - Math.exp(-dt * 6));
    if (!ctx || !host.isConnected || (!shown && strength < 0.02)) {
      canvas.remove();
      return;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";
    for (const { place, pace, inset, size, color } of particles) {
      const at = (along: number) => {
        const point = edgePoint(
          along,
          width - inset * 2,
          height - inset * 2,
          Math.max(corner - inset, 0),
        );
        return { x: point.x + inset, y: point.y + inset };
      };
      const head = at(place + pace * time);
      // Particles near the mouse shine; the far side of the edge stays quiet.
      const away = Math.hypot(head.x - mouse.x, head.y - mouse.y);
      const near = Math.exp(-((away / 170) ** 2));
      ctx.globalAlpha = strength * (0.22 + near * 0.78);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * (1 + near * 0.4);
      // Drawn as a short streak, so each particle leaves a trail.
      const tail = at(place + pace * (time - 0.06));
      ctx.beginPath();
      ctx.moveTo(head.x, head.y);
      ctx.lineTo(tail.x + 0.01, tail.y);
      ctx.stroke();
    }
    window.requestAnimationFrame(frame);
  };
  window.requestAnimationFrame(frame);

  return {
    host,
    follow(clientX: number, clientY: number) {
      const box = host.getBoundingClientRect();
      mouse.x = clientX - box.left;
      mouse.y = clientY - box.top;
    },
    leave() {
      shown = false;
    },
  };
}

/**
 * Nano particles on hover: they run around the edge of the card or button under
 * the mouse and shine brightest near it. The inside stays clear for reading.
 */
export function NanoHover() {
  const { season, snowEnabled } = useSeasonal();
  const { resolvedTheme } = useTheme();
  const activeSeason = snowEnabled ? season : null;
  const isDark = resolvedTheme !== "light";
  const lookRef = useRef({ season: activeSeason, isDark });

  useEffect(() => {
    lookRef.current = { season: activeSeason, isDark };
  }, [activeSeason, isDark]);

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let current: ReturnType<typeof startParticles> | null = null;

    const colorsFor = (host: HTMLElement): SeasonColors => {
      const look = lookRef.current;
      // Solid buttons are light on dark pages and dark on light ones.
      const onDark = host.matches(".bg-primary") ? !look.isDark : look.isDark;
      return getSeasonColors(look.season, onDark);
    };
    const leave = () => {
      current?.leave();
      current = null;
    };
    const handleMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const next =
        event.pointerType === "mouse"
          ? (target?.closest<HTMLElement>(HOSTS) ?? null)
          : null;
      if (next !== (current?.host ?? null)) {
        leave();
        if (next) current = startParticles(next, colorsFor(next));
      }
      current?.follow(event.clientX, event.clientY);
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", handleMove, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", leave);
      leave();
    };
  }, []);

  return null;
}
