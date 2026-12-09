"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconSnowflake,
  IconSparkles,
  IconSunHigh,
  IconFlower,
  IconFlame,
  IconMoonStars,
  IconFlag,
  IconX,
} from "@tabler/icons-react";
import { getCurrentSeason, VALID_SEASONS, type Season } from "@/lib/season";

interface SeasonalContextValue {
  season: Season;
  isWinter: boolean;
  snowEnabled: boolean;
  toggleSnow: () => void;
}

const SeasonalContext = createContext<SeasonalContextValue>({
  season: null,
  isWinter: false,
  snowEnabled: false,
  toggleSnow: () => {},
});

export function useSeasonal() {
  return useContext(SeasonalContext);
}

const STORAGE_KEY = "bhathiya_seasonal_fx";

export function SeasonalProvider({ children }: { children: ReactNode }) {
  const [season, setSeason] = useState<Season>(() => getCurrentSeason());
  const [snowEnabled, setSnowEnabled] = useState(() => getCurrentSeason() !== null);

  // Allow instant preview via ?season=<festival>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const override = params.get("season") as Exclude<Season, null> | null;
    if (override && VALID_SEASONS.includes(override)) {
      const t = window.setTimeout(() => {
        setSeason(override);
        setSnowEnabled(true);
      }, 0);
      return () => window.clearTimeout(t);
    }

    if (!season) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "off") {
        const t = window.setTimeout(() => setSnowEnabled(false), 0);
        return () => window.clearTimeout(t);
      }
    } catch {
      // Ignore storage errors
    }
  }, [season]);

  useEffect(() => {
    const root = document.documentElement;
    if (season && snowEnabled) {
      root.setAttribute(
        "data-season",
        season === "christmas" ? "winter" : season,
      );
    } else {
      root.removeAttribute("data-season");
    }
    return () => {
      root.removeAttribute("data-season");
    };
  }, [season, snowEnabled]);

  const toggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const isWinter = season !== null;

  return (
    <SeasonalContext.Provider
      value={{ season, isWinter, snowEnabled, toggleSnow }}
    >
      {children}
      {season && snowEnabled && (
        <>
          {season === "christmas" && <SnowCanvas />}
          {season === "new-year" && <NewYearCanvas />}
          {season === "avurudu" && <AvuruduCanvas />}
          {season === "vesak" && <VesakCanvas />}
          {season === "deepavali" && <DeepavaliCanvas />}
          {season === "eid" && <EidCanvas />}
          {season === "independence" && <IndependenceCanvas />}
          <SeasonalGreeting season={season} />
        </>
      )}
    </SeasonalContext.Provider>
  );
}

const GREETING_DISMISSED_KEY = "bhathiya_holiday_greeting_dismissed";

type ActiveSeason = Exclude<Season, null>;

function SeasonalGreeting({ season }: { season: ActiveSeason }) {
  const [visible, setVisible] = useState(false);

  const now = new Date();
  const displayYear =
    now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();

  const meta: Record<
    ActiveSeason,
    { heading: string; lines: string[]; badgeClass: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    christmas: {
      heading: "Merry Christmas",
      lines: ["Wishing you joy, peace, and a wonderful holiday season."],
      badgeClass:
        "border-sky-400/30 bg-sky-400/10 text-sky-500 dark:text-sky-300",
      Icon: IconSnowflake,
    },
    "new-year": {
      heading: `Happy New Year ${displayYear}`,
      lines: ["Wishing you a bright, healthy, and successful year ahead."],
      badgeClass:
        "border-violet-400/40 bg-violet-400/12 text-violet-500 dark:text-violet-300",
      Icon: IconSparkles,
    },
    avurudu: {
      heading: "Happy Sinhala & Tamil New Year",
      lines: [
        "සුබ අලුත් අවුරුද්දක් වේවා!",
        "இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!",
        "Wishing you joy and prosperity.",
      ],
      badgeClass:
        "border-orange-400/40 bg-orange-400/12 text-orange-500 dark:text-amber-300",
      Icon: IconSunHigh,
    },
    vesak: {
      heading: "Happy Vesak",
      lines: [
        "සුබ වෙසක් මංගල්‍යයක් වේවා!",
        "Wishing you peace, light, and serenity.",
      ],
      badgeClass:
        "border-yellow-400/45 bg-yellow-400/12 text-yellow-600 dark:text-yellow-200",
      Icon: IconFlower,
    },
    deepavali: {
      heading: "Happy Deepavali",
      lines: [
        "இனிய தீபாவளி நல்வாழ்த்துக்கள்!",
        "May the festival of lights bring joy and warmth.",
      ],
      badgeClass:
        "border-fuchsia-400/45 bg-fuchsia-400/12 text-fuchsia-500 dark:text-fuchsia-300",
      Icon: IconFlame,
    },
    eid: {
      heading: "Eid Mubarak",
      lines: [
        "عيد مبارك",
        "Wishing you peace, blessings, and happiness.",
      ],
      badgeClass:
        "border-emerald-400/45 bg-emerald-400/12 text-emerald-600 dark:text-emerald-300",
      Icon: IconMoonStars,
    },
    independence: {
      heading: "Happy Independence Day, Sri Lanka",
      lines: [
        "නිදහස් දින සුබ පැතුම්!",
        "சுதந்திர தின நல்வாழ்த்துக்கள்!",
        "Celebrating unity, heritage, and progress.",
      ],
      badgeClass:
        "border-red-400/45 bg-red-400/12 text-red-500 dark:text-red-300",
      Icon: IconFlag,
    },
  };

  const { heading, lines, badgeClass, Icon } = meta[season];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isPreview = Boolean(params.get("season"));
    if (!isPreview) {
      try {
        if (sessionStorage.getItem(`${GREETING_DISMISSED_KEY}_${season}`)) return;
      } catch {
        // Ignore storage errors
      }
    }

    const timer = window.setTimeout(() => setVisible(true), 1250);
    return () => window.clearTimeout(timer);
  }, [season]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(`${GREETING_DISMISSED_KEY}_${season}`, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key={`seasonal-greeting-${season}`}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Seasonal greeting"
          className="fixed bottom-20 left-4 right-4 sm:right-auto sm:left-6 md:bottom-6 z-50 sm:max-w-[390px] rounded-2xl border border-border/80 bg-card/85 px-4 py-3.5 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <div
              className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1 pr-1">
              <p className="font-display text-xs font-semibold tracking-tight text-foreground">
                {heading}
              </p>
              <div className="mt-1 space-y-0.5 text-[11px] text-muted-foreground leading-relaxed">
                {lines.map((line) => (
                  <p key={line} className="sm:whitespace-nowrap">
                    {line}
                  </p>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss greeting"
              className="text-muted-foreground/70 hover:text-foreground transition-colors p-0.5 cursor-pointer shrink-0"
            >
              <IconX className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* ─── Christmas Snowfall Canvas ─── */
interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.85;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  ctx.stroke();
  ctx.restore();
}

function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = resolvedTheme !== "light";
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = width < 768 ? 28 : 54;
    const flakes: Flake[] = Array.from({ length: count }, (_, idx) => {
      const isCrystal = idx % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isCrystal
          ? Math.random() * 2.2 + 2.6
          : Math.random() * 1.4 + 0.7,
        speedY: Math.random() * 0.55 + 0.28,
        driftAmp: Math.random() * 0.45 + 0.15,
        driftFreq: Math.random() * 0.008 + 0.004,
        phase: Math.random() * Math.PI * 2,
        opacity: isDark
          ? Math.random() * 0.42 + 0.22
          : Math.random() * 0.35 + 0.18,
        isCrystal,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.008,
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      if (!document.hidden) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.speedY;
          f.x += Math.sin(tick * f.driftFreq + f.phase) * f.driftAmp;
          f.rotation += f.rotationSpeed;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;

          const rgb = isDark ? "226, 240, 255" : "130, 165, 200";
          const color = `rgba(${rgb}, ${f.opacity})`;

          if (f.isCrystal) {
            drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, color);
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
    />
  );
}

/* ─── New Year Champagne Stardust & Minimalist Fireworks Canvas ─── */
interface Sparkle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  baseAlpha: number;
  hue: string;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  hue: string;
}

function NewYearCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = resolvedTheme !== "light";
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = isDark
      ? ["226, 232, 240", "196, 181, 253", "165, 180, 252"]
      : ["124, 58, 237", "99, 102, 241", "71, 85, 105"];

    const count = width < 768 ? 24 : 44;
    const sparkles: Sparkle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.6,
      vy: -(Math.random() * 0.32 + 0.12),
      vx: (Math.random() - 0.5) * 0.16,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: isDark
        ? Math.random() * 0.45 + 0.2
        : Math.random() * 0.35 + 0.15,
      hue: palette[Math.floor(Math.random() * palette.length)],
    }));

    const bursts: BurstParticle[] = [];

    const spawnBurst = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.12 + Math.random() * 0.36);
      const hue = palette[Math.floor(Math.random() * palette.length)];
      const particles = width < 768 ? 16 : 24;
      for (let i = 0; i < particles; i++) {
        const angle = (Math.PI * 2 * i) / particles + Math.random() * 0.2;
        const speed = 0.7 + Math.random() * 1.4;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 55 + Math.random() * 28,
          r: Math.random() * 1.3 + 0.7,
          hue,
        });
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Subtle initial burst shortly after loader finishes
    const firstBurst = window.setTimeout(spawnBurst, 1400);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      if (!document.hidden) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);

        // Occasional delicate firework burst every ~4.5 seconds
        if (tick % 270 === 0) {
          spawnBurst();
        }

        // Floating champagne stardust
        for (let i = 0; i < sparkles.length; i++) {
          const s = sparkles[i];
          s.y += s.vy;
          s.x += s.vx + Math.sin(tick * 0.01 + s.phase) * 0.12;
          if (s.y < -10) {
            s.y = height + 10;
            s.x = Math.random() * width;
          }
          if (s.x < -10) s.x = width + 10;
          if (s.x > width + 10) s.x = -10;

          const twinkle = 0.55 + 0.45 * Math.sin(tick * 0.04 + s.phase);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.hue}, ${s.baseAlpha * twinkle})`;
          ctx.fill();
        }

        // Firework burst particles
        for (let i = bursts.length - 1; i >= 0; i--) {
          const p = bursts[i];
          p.life += 1;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.975;
          p.vy = p.vy * 0.975 + 0.012; // subtle gravity

          if (p.life >= p.maxLife) {
            bursts.splice(i, 1);
            continue;
          }

          const alpha = (1 - p.life / p.maxLife) * (isDark ? 0.65 : 0.48);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${alpha})`;
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(firstBurst);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
    />
  );
}

/* ─── Sinhala & Tamil New Year (Avurudu) Erabadu Petals & Golden Sunlight Motes ─── */
interface AvuruduParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  isPetal: boolean;
  color: string;
}

function drawErabaduPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  ctx.beginPath();
  // Graceful teardrop Erabadu blossom petal
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.72, -size * 0.35, size * 0.65, size * 0.55, 0, size);
  ctx.bezierCurveTo(-size * 0.65, size * 0.55, -size * 0.72, -size * 0.35, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function AvuruduCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = resolvedTheme !== "light";
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const petalColors = isDark
      ? ["244, 92, 92", "239, 114, 78", "251, 146, 60"]
      : ["220, 62, 68", "218, 92, 54", "225, 128, 42"];

    const moteColors = isDark
      ? ["253, 224, 128", "251, 191, 36"]
      : ["217, 145, 24", "196, 122, 18"];

    const count = width < 768 ? 22 : 40;
    const particles: AvuruduParticle[] = Array.from({ length: count }, (_, i) => {
      const isPetal = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isPetal ? Math.random() * 3.2 + 3.2 : Math.random() * 1.5 + 0.7,
        speedY: isPetal
          ? Math.random() * 0.45 + 0.25
          : -(Math.random() * 0.22 + 0.08),
        speedX: isPetal ? Math.random() * 0.28 + 0.08 : (Math.random() - 0.5) * 0.14,
        swayAmp: isPetal ? Math.random() * 0.55 + 0.25 : 0.12,
        swayFreq: Math.random() * 0.012 + 0.005,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.016,
        opacity: isPetal
          ? isDark
            ? Math.random() * 0.34 + 0.22
            : Math.random() * 0.36 + 0.2
          : isDark
            ? Math.random() * 0.42 + 0.18
            : Math.random() * 0.34 + 0.14,
        isPetal,
        color: isPetal
          ? petalColors[Math.floor(Math.random() * petalColors.length)]
          : moteColors[Math.floor(Math.random() * moteColors.length)],
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      if (!document.hidden) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
          p.rotation += p.rotationSpeed;

          if (p.isPetal && p.y > height + 16) {
            p.y = -16;
            p.x = Math.random() * width;
          } else if (!p.isPetal && p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x > width + 16) p.x = -16;
          if (p.x < -16) p.x = width + 16;

          const alpha = p.isPetal
            ? p.opacity
            : p.opacity * (0.6 + 0.4 * Math.sin(tick * 0.04 + p.phase));

          if (p.isPetal) {
            drawErabaduPetal(
              ctx,
              p.x,
              p.y,
              p.size,
              p.rotation,
              `rgba(${p.color}, ${alpha})`,
            );
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
            ctx.fill();
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
    />
  );
}

/* ─── Shared Lightweight Festival Mote & Shape Canvas ─── */
type FestivalShape = "lantern" | "spark" | "star" | "dot";

function FestivalCanvas({
  darkColors,
  lightColors,
  shape,
  countDesktop = 38,
  countMobile = 20,
}: {
  darkColors: string[];
  lightColors: string[];
  shape: FestivalShape;
  countDesktop?: number;
  countMobile?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = resolvedTheme !== "light";
    const palette = isDark ? darkColors : lightColors;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = width < 768 ? countMobile : countDesktop;
    const items = Array.from({ length: count }, (_, idx) => {
      const isSpecial = idx % 4 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isSpecial
          ? shape === "lantern"
            ? Math.random() * 4 + 5
            : Math.random() * 2.5 + 3
          : Math.random() * 1.4 + 0.7,
        vy: -(Math.random() * 0.34 + 0.14),
        vx: (Math.random() - 0.5) * 0.15,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: isDark
          ? Math.random() * 0.4 + 0.2
          : Math.random() * 0.35 + 0.16,
        isSpecial,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      if (!document.hidden) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          it.y += it.vy;
          it.x += it.vx + Math.sin(tick * 0.01 + it.phase) * 0.16;
          if (it.y < -18) {
            it.y = height + 18;
            it.x = Math.random() * width;
          }
          if (it.x < -18) it.x = width + 18;
          if (it.x > width + 18) it.x = -18;

          const twinkle = 0.6 + 0.4 * Math.sin(tick * 0.045 + it.phase);
          const alpha = it.baseAlpha * twinkle;
          const color = `rgba(${it.color}, ${alpha})`;

          if (it.isSpecial && shape === "lantern") {
            // Soft glowing Vesak Atapattam diamond lantern
            ctx.save();
            ctx.translate(it.x, it.y);
            ctx.strokeStyle = color;
            ctx.fillStyle = `rgba(${it.color}, ${alpha * 0.28})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(0, -it.size);
            ctx.lineTo(it.size * 0.72, 0);
            ctx.lineTo(0, it.size);
            ctx.lineTo(-it.size * 0.72, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          } else if (it.isSpecial && (shape === "star" || shape === "spark")) {
            // Crisp 4-point star / diya glint
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(it.x - it.size, it.y);
            ctx.lineTo(it.x + it.size, it.y);
            ctx.moveTo(it.x, it.y - it.size);
            ctx.lineTo(it.x, it.y + it.size);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(it.x, it.y, it.size, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [resolvedTheme, darkColors, lightColors, shape, countDesktop, countMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
    />
  );
}

const VESAK_DARK = ["255, 244, 196", "253, 224, 128", "254, 249, 215"];
const VESAK_LIGHT = ["202, 148, 28", "180, 128, 24", "217, 165, 38"];
function VesakCanvas() {
  return (
    <FestivalCanvas
      darkColors={VESAK_DARK}
      lightColors={VESAK_LIGHT}
      shape="lantern"
    />
  );
}

const DEEPAVALI_DARK = ["244, 114, 182", "232, 121, 249", "251, 146, 120"];
const DEEPAVALI_LIGHT = ["192, 38, 136", "219, 39, 119", "194, 65, 80"];
function DeepavaliCanvas() {
  return (
    <FestivalCanvas
      darkColors={DEEPAVALI_DARK}
      lightColors={DEEPAVALI_LIGHT}
      shape="spark"
    />
  );
}

const EID_DARK = ["110, 231, 183", "167, 243, 208", "226, 232, 240"];
const EID_LIGHT = ["5, 150, 105", "13, 148, 136", "71, 85, 105"];
function EidCanvas() {
  return (
    <FestivalCanvas
      darkColors={EID_DARK}
      lightColors={EID_LIGHT}
      shape="star"
    />
  );
}

const INDEPENDENCE_DARK = ["248, 113, 113", "251, 191, 36", "52, 211, 153"];
const INDEPENDENCE_LIGHT = ["185, 28, 28", "202, 138, 4", "5, 150, 105"];
function IndependenceCanvas() {
  return (
    <FestivalCanvas
      darkColors={INDEPENDENCE_DARK}
      lightColors={INDEPENDENCE_LIGHT}
      shape="dot"
      countDesktop={30}
      countMobile={16}
    />
  );
}
