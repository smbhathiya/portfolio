"use client";

import Image from "next/image";
import Link from "next/link";
// Static import: transparent background cutout PNG with immutable hashed cache.
import heroPhoto from "@/public/me-nobg.png";
import { Button } from "@/components/ui/button";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  IconBrandTwitter,
  IconBrandLinkedin,
  IconBrandGithub,
  IconBrandFacebook,
  IconArrowRight,
  IconArrowUpRight,
  IconMapPin,
  IconBriefcase,
} from "@tabler/icons-react";

gsap.registerPlugin(useGSAP);

const socials = [
  {
    icon: IconBrandGithub,
    href: "https://github.com/smbhathiya",
    label: "GitHub",
  },
  {
    icon: IconBrandLinkedin,
    href: "https://www.linkedin.com/in/bhathiya-lakshan-91579722a/",
    label: "LinkedIn",
  },
  {
    icon: IconBrandTwitter,
    href: "https://x.com/smbhathiya",
    label: "X (Twitter)",
  },
  {
    icon: IconBrandFacebook,
    href: "https://www.facebook.com/smbhathiya/",
    label: "Facebook",
  },
];

const metrics = [
  { value: "2+", label: "Years Experience" },
  { value: "50+", label: "Org Users Supported" },
  { value: "10+", label: "Production Systems" },
];

const rotatingRoles = [
  "Full-Stack Software Engineer",
  "Enterprise Systems Architect",
  "Next.js & TypeScript Specialist",
  "Rust Desktop App Developer",
];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function ScrambleText({
  text,
  delayMs = 0,
  className,
}: {
  text: string;
  delayMs?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(text);
      return;
    }

    if (timerRef.current) window.clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === ".") return char;
            if (idx < iteration) return text[idx];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join(""),
      );

      iteration += 0.45;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 32);
  };

  useEffect(() => {
    const startTimeout = window.setTimeout(runScramble, delayMs);
    return () => {
      window.clearTimeout(startTimeout);
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, delayMs]);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 260], [1, 0]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  // Subtle spring mouse parallax for the portrait halo & pills
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const haloX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const haloY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const pillsX = useTransform(smoothX, [-0.5, 0.5], [6, -6]);
  const pillsY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useGSAP(
    () => {
      // Keep the LCP portrait visible immediately; subtle settle-in motion only.
      gsap.set(".hero-portrait", { y: 14, scale: 0.985 });
      gsap.set(".hero-reveal", { opacity: 0, y: 20 });

      gsap
        .timeline({ delay: 0.04 })
        .to(
          ".hero-portrait",
          { y: 0, scale: 1, duration: 0.75, ease: "power3.out" },
          0,
        )
        .to(
          ".hero-reveal",
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
          },
          0.08,
        );
    },
    { scope: sectionRef },
  );

  const scrollToContact = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("contact");
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: el.offsetTop - 76, behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="min-h-screen relative overflow-hidden flex items-center"
    >
      {/* Subtle architectural dot grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 mask-fade opacity-[0.045] dark:opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="w-full pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-20 relative z-10">
        <div className="container px-5 md:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            {/* ── Left Column: Editorial Intro ── */}
            <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              {/* Status badge */}
              <div className="hero-reveal inline-flex items-center gap-2 w-fit rounded-full border border-border/80 bg-card/80 backdrop-blur-md px-3 sm:px-3.5 py-1.5 shadow-2xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-status" />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-foreground/85">
                  Available for new opportunities
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-2.5 sm:space-y-3">
                <div className="hero-reveal flex items-center gap-2 font-mono text-[11px] sm:text-xs font-medium tracking-wider sm:tracking-widest uppercase text-muted-foreground min-h-5 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingRoles[roleIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block text-foreground/85 truncate"
                    >
                      {rotatingRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="hidden sm:inline opacity-40">/</span>
                  <span className="hidden sm:inline shrink-0">Sri Lanka</span>
                </div>

                <h1 className="hero-reveal font-display text-[clamp(2.75rem,12vw,4.5rem)] lg:text-[clamp(3.75rem,6vw,5.75rem)] font-bold tracking-tighter leading-[0.96] text-foreground">
                  <span className="sr-only">
                    Bhathiya Lakshan - Full Stack Software Engineer in Sri Lanka
                  </span>
                  <span aria-hidden="true" className="block cursor-default">
                    <ScrambleText text="Bhathiya" delayMs={120} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="block text-muted-foreground/75 cursor-default"
                  >
                    <ScrambleText text="Lakshan." delayMs={320} />
                  </span>
                </h1>
              </div>

              {/* About me */}
              <p className="hero-reveal text-muted-foreground text-[15px] sm:text-base md:text-lg leading-relaxed max-w-xl">
                I&apos;m a Full Stack Software Engineer passionate about
                building fast, reliable web apps, desktop tools, and custom
                software that solve real-world problems with clean code and
                thoughtful design.
              </p>

              {/* CTAs & Socials */}
              <div className="hero-reveal flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3">
                  <Button
                    size="lg"
                    className="h-11 sm:h-12 px-4 sm:px-6 rounded-full text-xs sm:text-sm font-medium tracking-wide group cursor-pointer shadow-sm"
                    asChild
                  >
                    <a href="#contact" onClick={scrollToContact}>
                      <span className="truncate">Let&apos;s Talk</span>
                      <IconArrowRight className="ml-1.5 sm:ml-2 w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="h-11 sm:h-12 px-4 sm:px-6 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-card/70 hover:bg-accent group"
                    asChild
                  >
                    <Link href="/projects">
                      <span className="truncate">View Projects</span>
                      <IconArrowUpRight className="ml-1 sm:ml-1.5 w-4 h-4 shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  </Button>
                </div>

                <div className="hidden sm:flex items-center gap-2 sm:ml-1">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={label}
                      className="w-10 h-10 flex items-center justify-center rounded-full border border-border/70 bg-card/60 text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-card hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Metrics strip */}
              <div className="hero-reveal grid grid-cols-3 gap-3 sm:gap-8 pt-5 sm:pt-6 mt-1 sm:mt-2 border-t border-border/70 max-w-lg">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                      {m.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground leading-snug mt-0.5">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right Column: Seamless Blended Portrait ── */}
            <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center">
              <div className="hero-portrait relative w-full max-w-[305px] sm:max-w-[360px] lg:max-w-[460px]">
                {/* Soft borderless ambient halo directly on the page canvas */}
                <motion.div
                  style={{ x: haloX, y: haloY }}
                  className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[85%] aspect-square rounded-full bg-radial from-foreground/[0.09] dark:from-white/[0.1] via-transparent to-transparent blur-3xl pointer-events-none animate-ambient-float"
                  aria-hidden="true"
                />

                {/* Borderless transparent cutout blended straight into the background */}
                <div className="relative aspect-[3/3.85] sm:aspect-[3/4] w-full flex items-end justify-center select-none">
                  <Image
                    src={heroPhoto}
                    alt="Bhathiya Lakshan, Full Stack Software Engineer in Sri Lanka"
                    fill
                    sizes="(max-width: 639px) 305px, (max-width: 1023px) 360px, 460px"
                    preload
                    className="object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]"
                  />

                  {/* Smooth bottom gradient dissolve into the page background */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 sm:h-32 bg-linear-to-t from-background via-background/80 to-transparent pointer-events-none z-10"
                    aria-hidden="true"
                  />
                </div>

                {/* Minimal floating credential row below the fade (desktop only — avoids badge stacking on mobile) */}
                <motion.div
                  style={{ x: pillsX, y: pillsY }}
                  className="relative z-20 -mt-5 hidden lg:flex items-center justify-center gap-3"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/85 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium text-foreground shadow-2xs whitespace-nowrap">
                    <IconBriefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-muted-foreground shrink-0" />
                    Software Engineer
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/85 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11px] text-muted-foreground shadow-2xs whitespace-nowrap">
                    <IconMapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    Sri Lanka
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - desktop only */}
      <motion.div
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 z-20"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] font-medium tracking-widest text-muted-foreground/60 uppercase">
          Scroll
        </span>
        <div className="w-4 h-7 border border-border rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 bg-foreground/60 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
