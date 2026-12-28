"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getPublicProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { IconArrowUpRight } from "@tabler/icons-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TEASER_COUNT = 3;

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const featuredProjects = getPublicProjects().slice(0, TEASER_COUNT);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.set(".projects-header", { opacity: 0, y: 20, filter: "blur(10px)" });
      gsap.set(".project-card", { opacity: 0, y: 26, filter: "blur(10px)" });

      ScrollTrigger.create({
        trigger: ".projects-header",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".projects-header", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            ease: "power3.out",
          });
        },
      });

      document.querySelectorAll(".project-card").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              clearProps: "filter",
              duration: 0.8,
              delay: (i % 3) * 0.08,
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
      id="projects"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden border-t border-border/60"
    >
      <div className="container px-5 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="projects-header mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              04 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Featured Projects
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">
              A curated selection of web applications and business systems I have
              designed and engineered for production.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-xs font-medium rounded-full border border-border/80 bg-card/80 px-5 py-2.5 hover:border-foreground/30 hover:bg-accent transition-all duration-200 w-fit shrink-0"
          >
            View All Projects
            <IconArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Featured project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
