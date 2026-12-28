"use client";

import { useRef } from "react";
import { IconSchool, IconBriefcase } from "@tabler/icons-react";
import { workExperience, education } from "@/data/aboutData";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface JourneyEntry {
  title: string;
  company?: string;
  institution?: string;
  location?: string;
  duration: string;
  description: string;
}

const focusAreas = [
  "Full-Stack Architecture",
  "Enterprise LMS & Payroll",
  "Cloud & Infrastructure",
  "API & Database Design",
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.set(".about-header", { opacity: 0, y: 20, filter: "blur(10px)" });
      gsap.set(".about-row", { opacity: 0, y: 18, filter: "blur(10px)" });

      ScrollTrigger.create({
        trigger: ".about-header",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".about-header", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            ease: "power3.out",
          });
        },
      });

      document.querySelectorAll(".about-row").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              clearProps: "filter",
              duration: 0.8,
              delay: (i % 3) * 0.06,
              ease: "power3.out",
            });
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-28 border-t border-border/60"
    >
      <div className="container px-5 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left sticky intro column */}
          <div className="about-header lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
                01 / Background
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]">
                Professional Journey
              </h2>
            </div>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Focused on shipping reliable production software — from internal
              enterprise platforms and payment integrations to scalable web
              applications built with clean architecture.
            </p>

            <div className="hidden sm:flex flex-wrap gap-2 pt-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="font-mono text-[11px] text-foreground/80 bg-card border border-border/80 px-2.5 py-1 rounded-md"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Right timeline column */}
          <div className="lg:col-span-8 space-y-16">
            {/* Experience */}
            <div>
              <div className="flex items-center gap-2.5 mb-7">
                <div className="h-8 w-8 rounded-lg border border-border/80 bg-card flex items-center justify-center text-foreground/80">
                  <IconBriefcase className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-foreground">
                  Experience
                </h3>
              </div>

              <div className="relative pl-5 sm:pl-6 border-l border-border/80 space-y-4 sm:space-y-5">
                {workExperience.map((entry, idx) => {
                  const isCurrent = entry.duration
                    .toLowerCase()
                    .includes("present");
                  return (
                    <TimelineCard
                      key={idx}
                      entry={entry}
                      isCurrent={isCurrent}
                    />
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2.5 mb-7">
                <div className="h-8 w-8 rounded-lg border border-border/80 bg-card flex items-center justify-center text-foreground/80">
                  <IconSchool className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-foreground">
                  Education
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {education.map((entry, idx) => (
                  <div
                    key={idx}
                    className="about-row group rounded-xl border border-border/80 bg-card/80 p-5 md:p-6 transition-all duration-300 hover:border-foreground/25 hover:shadow-sm"
                  >
                    <span className="font-mono text-[11px] font-medium text-muted-foreground">
                      {entry.duration}
                    </span>
                    <h4 className="font-display text-base md:text-lg font-semibold tracking-tight mt-2 mb-1 text-foreground">
                      {entry.title}
                    </h4>
                    <p className="text-xs font-medium text-muted-foreground mb-3">
                      {entry.institution}
                    </p>
                    <p className="text-sm text-muted-foreground/90 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  entry,
  isCurrent,
}: {
  entry: JourneyEntry;
  isCurrent: boolean;
}) {
  return (
    <div className="about-row relative group rounded-xl border border-border/80 bg-card/80 p-5 md:p-6 transition-all duration-300 hover:border-foreground/25 hover:shadow-sm">
      {/* Timeline node on the vertical rail */}
      <span
        className="absolute -left-[25px] sm:-left-[29px] top-7 flex h-2.5 w-2.5 items-center justify-center"
        aria-hidden="true"
      >
        {isCurrent && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-70" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-background ${
            isCurrent ? "bg-status" : "bg-muted-foreground/50"
          }`}
        />
      </span>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="font-mono text-[11px] font-medium text-muted-foreground">
          {entry.duration}
        </span>
        {isCurrent && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-status bg-status/10 border border-status/20 px-2 py-0.5 rounded-full">
            Current
          </span>
        )}
      </div>

      <h4 className="font-display text-lg font-semibold tracking-tight text-foreground">
        {entry.title}
      </h4>
      <p className="text-sm font-medium text-muted-foreground mt-0.5 mb-3">
        {entry.company || entry.institution}
        {entry.location && (
          <span className="opacity-70"> · {entry.location}</span>
        )}
      </p>
      <p className="text-sm text-muted-foreground/90 leading-relaxed">
        {entry.description}
      </p>
    </div>
  );
}
