"use client";

import Link from "next/link";
import Image from "next/image";
import {
  IconBrandGithub,
  IconExternalLink,
  IconArrowUpRight,
} from "@tabler/icons-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const caseStudyHref = `/projects/${project.slug}`;
  const visibleTags = (project.tag ?? []).filter((t) => t !== "All").slice(0, 4);

  return (
    <article className="project-card group relative flex flex-col h-full rounded-2xl overflow-hidden border border-border/80 bg-card/85 hover:border-foreground/25 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      {/* Preview image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted border-b border-border/60">
        <Link href={caseStudyHref} className="absolute inset-0 z-0 block">
          <Image
            src={project.images[0]}
            alt={`${project.title}${project.tagline ? ` - ${project.tagline}` : ""} screenshot`}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
        </Link>

        {/* Quick external links */}
        <div className="absolute top-3 right-3 flex gap-1.5 z-10 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200">
          {project.gitUrl && (
            <a
              href={project.gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-background/85 backdrop-blur-md border border-border/80 text-foreground/80 hover:text-foreground hover:border-foreground/30 transition-colors"
              aria-label="Source code"
            >
              <IconBrandGithub className="w-4 h-4" />
            </a>
          )}
          {project.previewUrl && project.previewUrl !== "#" && (
            <a
              href={project.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-background/85 backdrop-blur-md border border-border/80 text-foreground/80 hover:text-foreground hover:border-foreground/30 transition-colors"
              aria-label="Live demo"
            >
              <IconExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 flex flex-col grow">
        <Link href={caseStudyHref} className="group/title">
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground group-hover/title:text-foreground/80 transition-colors mb-2 flex items-start justify-between gap-2">
            <span>{project.title}</span>
            <IconArrowUpRight className="w-4 h-4 mt-1 shrink-0 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground leading-relaxed grow mb-5 line-clamp-3">
          {project.description}
        </p>

        {visibleTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {visibleTags.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] font-medium text-muted-foreground bg-secondary/80 border border-border/70 px-2 py-0.5 rounded-md"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Footer links */}
        <div className="flex items-center gap-4 pt-3.5 border-t border-border/60">
          {project.gitUrl && (
            <a
              href={project.gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <IconBrandGithub className="h-3.5 w-3.5" />
              Source
            </a>
          )}
          {project.previewUrl && project.previewUrl !== "#" && (
            <a
              href={project.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <IconExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
          <Link
            href={caseStudyHref}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Case Study
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
