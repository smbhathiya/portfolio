import type { Metadata } from "next";
import { IconLock } from "@tabler/icons-react";
import projectsData, { getPublicProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { JsonLd } from "@/components/json-ld";
import { OG_IMAGE, SITE_URL, absoluteUrl } from "@/lib/site";

const TITLE = "Projects & Case Studies";
const DESCRIPTION =
  "Web apps, business websites and open-source templates by Bhathiya Lakshan, built with React, Next.js and TypeScript - plus enterprise systems for clients.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    url: "/projects",
    type: "website",
    images: [{ ...OG_IMAGE, alt: "Projects by Bhathiya Lakshan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function ProjectsPage() {
  const featuredProjects = getPublicProjects();
  const internalProjects = projectsData.filter((p) => p.isInternal);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#page`,
        url: `${SITE_URL}/projects`,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: featuredProjects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/projects/${p.slug}`),
            name: p.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
        ],
      },
    ],
  };

  return (
    <main className="py-28 md:py-36 relative overflow-hidden">
      <JsonLd data={jsonLd} />
      <div className="absolute top-0 right-0 w-96 h-96 from-primary/[0.03] rounded-full bg-radial to-transparent to-70% pointer-events-none" />

      <div className="container px-5 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14 md:mb-18 space-y-3">
          <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Archive / Selected Work
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            All Projects
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl leading-relaxed">
            Every project I&apos;ve designed and built — from solo experiments
            to production systems for real businesses.
          </p>
        </div>

        {/* Featured project cards */}
        <h2 className="sr-only">Featured projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Professional / internal work */}
        {internalProjects.length > 0 && (
          <div className="pt-16 border-t border-border/60">
            <div className="mb-10 flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  Enterprise Systems
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                  Professional Work
                </h2>
                <p className="text-sm text-muted-foreground">
                  Confidential systems built for production environments.
                </p>
              </div>
              <div className="hidden md:inline-flex items-center gap-2 shrink-0 rounded-full border border-border/70 bg-card/70 px-3.5 py-1.5">
                <IconLock className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="font-mono text-[11px] text-muted-foreground font-medium">
                  NDA Protected
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {internalProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group relative overflow-hidden flex items-start gap-4 p-5 md:p-6 rounded-2xl border border-border/80 bg-card/80 hover:border-foreground/25 hover:shadow-xs transition-all duration-200"
                >
                  {/* Index number */}
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-secondary/80 border border-border/70 flex items-center justify-center">
                    <span className="font-mono text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <h3 className="font-display text-base font-semibold tracking-tight text-foreground">
                        {project.title}
                      </h3>
                      <IconLock className="w-3.5 h-3.5 text-muted-foreground/50 shrink-0 mt-1" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3.5">
                      {project.description}
                    </p>
                    {project.tag && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.tag
                          .filter((t) => t !== "All")
                          .slice(0, 4)
                          .map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[11px] font-medium text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-md border border-border/70"
                            >
                              {t}
                            </span>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
