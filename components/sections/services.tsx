"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  IconAppWindow,
  IconBuildingSkyscraper,
  IconCloud,
  IconGauge,
  IconArrowUpRight,
} from "@tabler/icons-react";
import { servicesData } from "@/data/services";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const serviceIcons = [
  IconAppWindow,
  IconBuildingSkyscraper,
  IconCloud,
  IconGauge,
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.set(".services-header", { opacity: 0, y: 20, filter: "blur(10px)" });
      gsap.set(".service-card", { opacity: 0, y: 22, filter: "blur(10px)" });

      ScrollTrigger.create({
        trigger: ".services-header",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".services-header", {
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
        trigger: ".services-grid",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".service-card", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
          });
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden border-t border-border/60"
    >
      <div className="container px-5 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="services-header mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              02 / Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              What I Build
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">
              End-to-end engineering from system architecture and full-stack
              apps to cloud operations and technical SEO.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-xs font-medium rounded-full border border-border/80 bg-card/80 px-5 py-2.5 hover:border-foreground/30 hover:bg-accent transition-all duration-200 w-fit shrink-0"
          >
            Explore All Services
            <IconArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* 4-Card Bento */}
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-5">
          {servicesData.map((service, idx) => {
            const Icon = serviceIcons[idx] ?? IconAppWindow;
            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="service-card group relative overflow-hidden flex flex-col rounded-2xl border border-border/80 bg-card/80 p-5 md:p-7 hover:border-foreground/25 hover:-translate-y-1 hover:shadow-sm transition-all duration-300"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-foreground/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="h-10 w-10 rounded-xl border border-border/80 bg-background/80 flex items-center justify-center text-foreground/80 group-hover:border-foreground/25 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {service.index}
                    </span>
                    <IconArrowUpRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>

                <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-foreground mb-2">
                  {service.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5 grow">
                  {service.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/60">
                  {service.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] font-medium text-muted-foreground bg-secondary/80 border border-border/70 px-2 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
