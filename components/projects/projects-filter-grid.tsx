"use client";

import { useMemo, useState } from "react";
import { IconSearch, IconX } from "@tabler/icons-react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "desktop", label: "Desktop / Rust" },
  { id: "web", label: "Web Apps" },
  { id: "open-source", label: "Open Source" },
  { id: "live", label: "Live Demos" },
];

export function ProjectsFilterGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeFilter === "desktop" && !p.tag?.includes("Desktop")) return false;
      if (activeFilter === "web" && !p.tag?.includes("Web")) return false;
      if (activeFilter === "open-source" && !p.gitUrl) return false;
      if (activeFilter === "live" && (!p.previewUrl || p.previewUrl === "#")) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.title,
        p.tagline ?? "",
        p.description,
        ...(p.stack ?? []),
        ...(p.tag ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeFilter, query]);

  return (
    <div className="mb-24">
      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card/80 text-muted-foreground border-border/80 hover:text-foreground hover:border-foreground/25",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <IconSearch className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full h-10 sm:h-9 pl-9 pr-8 rounded-full bg-card/80 border border-border/80 focus:border-foreground/35 focus:outline-none text-base sm:text-xs placeholder:text-muted-foreground/60 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <IconX className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <span className="font-mono text-[11px] text-muted-foreground shrink-0 hidden sm:inline">
            {filtered.length}/{projects.length}
          </span>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border/80 bg-card/70 p-12 text-center">
          <p className="text-sm font-medium text-foreground mb-1">
            No matching projects found
          </p>
          <p className="text-xs text-muted-foreground">
            Try adjusting your filter or search term.
          </p>
        </div>
      )}
    </div>
  );
}
