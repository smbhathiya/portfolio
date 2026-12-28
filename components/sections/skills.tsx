"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn, prefersReducedMotion } from "@/lib/utils";
import {
  IconBrandReact,
  IconBrandNextjs,
  IconBrandTypescript,
  IconBrandTailwind,
  IconBrandNodejs,
  IconBrandPython,
  IconCode,
  IconBrandMongodb,
  IconBrandMysql,
  IconDatabase,
  IconBrandDocker,
  IconBrandAws,
  IconBrandVercel,
  IconBrandFigma,
  IconBrandGit,
  IconBrandGithub,
  IconBrandVscode,
  IconBrandJavascript,
  IconBrandHtml5,
  IconBrandCss3,
  IconBrandSass,
  IconBrandFirebase,
  IconBrandStripe,
} from "@tabler/icons-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  {
    label: "01",
    title: "Frontend",
    fullTitle: "Frontend & UI",
    description:
      "Component-driven interfaces, accessible design systems, and fast client rendering.",
    skills: [
      { name: "TypeScript", Icon: IconBrandTypescript },
      { name: "React", Icon: IconBrandReact },
      { name: "Next.js", Icon: IconBrandNextjs },
      { name: "Tailwind CSS", Icon: IconBrandTailwind },
      { name: "JavaScript", Icon: IconBrandJavascript },
      { name: "HTML5", Icon: IconBrandHtml5 },
      { name: "CSS3", Icon: IconBrandCss3 },
      { name: "SASS", Icon: IconBrandSass },
    ],
  },
  {
    label: "02",
    title: "Backend",
    fullTitle: "Backend & Data",
    description:
      "Resilient APIs, relational data modeling, authentication, and core business logic.",
    skills: [
      { name: ".NET / C#", Icon: IconCode },
      { name: "Rust", Icon: IconCode },
      { name: "Node.js", Icon: IconBrandNodejs },
      { name: "Python", Icon: IconBrandPython },
      { name: "PostgreSQL", Icon: IconDatabase },
      { name: "MySQL", Icon: IconBrandMysql },
      { name: "MongoDB", Icon: IconBrandMongodb },
      { name: "Firebase", Icon: IconBrandFirebase },
    ],
  },
  {
    label: "03",
    title: "DevOps",
    fullTitle: "Cloud & Tooling",
    description:
      "Production deployments, CI/CD pipelines, payment gateways, and collaborative workflows.",
    skills: [
      { name: "Docker", Icon: IconBrandDocker },
      { name: "AWS", Icon: IconBrandAws },
      { name: "Vercel", Icon: IconBrandVercel },
      { name: "Stripe", Icon: IconBrandStripe },
      { name: "Git", Icon: IconBrandGit },
      { name: "GitHub", Icon: IconBrandGithub },
      { name: "VS Code", Icon: IconBrandVscode },
      { name: "Figma", Icon: IconBrandFigma },
    ],
  },
];

function SkillItem({
  name,
  Icon,
}: {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className="group flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-border/70 bg-background/60 hover:bg-accent/70 hover:border-foreground/20 transition-colors duration-200 cursor-default"
    >
      <Icon className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:scale-110 transition-all duration-200 shrink-0" />
      <span className="text-xs md:text-[13px] font-medium text-foreground/85 group-hover:text-foreground transition-colors duration-200 truncate">
        {name}
      </span>
    </motion.div>
  );
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCat, setActiveCat] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.set(".skills-header", { opacity: 0, y: 20, filter: "blur(10px)" });
      gsap.set(".skills-card", { opacity: 0, y: 22, filter: "blur(10px)" });

      ScrollTrigger.create({
        trigger: ".skills-header",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".skills-header", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            ease: "power3.out",
          });
        },
      });

      ScrollTrigger.create({
        trigger: ".skills-desktop-content",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".skills-card", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          });
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden border-t border-border/60"
    >
      <div className="container px-5 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="skills-header mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              03 / Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Technical Stack
            </h2>
          </div>
          <p className="text-sm md:text-base text-muted-foreground max-w-md">
            Production-proven technologies I rely on to architect, ship, and
            maintain full-stack systems.
          </p>
        </div>

        {/* ─── MOBILE: Native-style 3-column segmented control ─── */}
        <div className="md:hidden">
          <div className="grid grid-cols-3 gap-1 p-1 mb-5 rounded-xl border border-border/80 bg-card/70">
            {categories.map((cat, i) => (
              <button
                key={cat.title}
                type="button"
                onClick={() => setActiveCat(i)}
                className={cn(
                  "flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg text-xs font-medium transition-all duration-200",
                  activeCat === i
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="font-mono text-[10px] opacity-65">
                  {cat.label}
                </span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="rounded-xl border border-border/80 bg-card/80 p-5"
            >
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                {categories[activeCat].description}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {categories[activeCat].skills.map(({ name, Icon }) => (
                  <SkillItem key={name} name={name} Icon={Icon} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ─── DESKTOP: 3-column architectural bento ─── */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 skills-desktop-content">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="skills-card flex flex-col rounded-2xl border border-border/80 bg-card/80 p-6 lg:p-7 shadow-2xs hover:border-foreground/20 transition-colors duration-300"
            >
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-border/60">
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {cat.fullTitle}
                </h3>
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {cat.label}
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {cat.description}
              </p>

              <div className="grid grid-cols-2 gap-2.5 mt-auto">
                {cat.skills.map(({ name, Icon }) => (
                  <SkillItem key={name} name={name} Icon={Icon} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
