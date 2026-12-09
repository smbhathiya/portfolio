import type { Metadata } from "next";
import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";
import { JsonLd } from "@/components/json-ld";
import { OG_IMAGE, SITE_URL, absoluteUrl } from "@/lib/site";

const TITLE = "Uses - Engineering Stack, Tools & Workflow";
const DESCRIPTION =
  "The frameworks, databases, cloud platforms, editors, and developer tools Bhathiya Lakshan uses daily to build production web applications.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Bhathiya Lakshan Uses",
    "Next.js Developer Setup",
    "Full Stack Developer Tools",
    "TypeScript PostgreSQL Vercel Stack",
  ],
  alternates: { canonical: "/uses" },
  openGraph: {
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    url: "/uses",
    type: "website",
    images: [{ ...OG_IMAGE, alt: "Developer stack and tools used by Bhathiya Lakshan" }],
  },
};

const groups = [
  {
    index: "01",
    category: "Core Stack",
    items: [
      {
        name: "Next.js & React",
        detail: "App Router, Server Components, static generation, and SEO-first architectures.",
      },
      {
        name: "TypeScript",
        detail: "Strict end-to-end type safety across UI, API routes, and database layers.",
      },
      {
        name: "Tailwind CSS",
        detail: "Design-token-driven styling with fast iteration and zero runtime CSS overhead.",
      },
      {
        name: "Node.js & .NET (C#)",
        detail: "Backend APIs, business logic engines, background jobs, and enterprise integrations.",
      },
    ],
  },
  {
    index: "02",
    category: "Data & Cloud Infrastructure",
    items: [
      {
        name: "PostgreSQL & Neon",
        detail: "Primary relational database for financial, payroll, LMS, and CRM workloads.",
      },
      {
        name: "Vercel",
        detail: "Global edge deployments, preview branches, and zero-config Next.js hosting.",
      },
      {
        name: "Cloudflare",
        detail: "DNS management, edge security, SSL/TLS, WAF rules, and asset caching.",
      },
      {
        name: "Docker & AWS",
        detail: "Containerized environments, scalable storage, and cloud compute.",
      },
    ],
  },
  {
    index: "03",
    category: "Editor, Design & Workflow",
    items: [
      {
        name: "VS Code & Git / GitHub",
        detail: "Daily coding environment, code reviews, branch workflows, and automated CI.",
      },
      {
        name: "Figma",
        detail: "UI wireframing, design system tokens, and responsive layout prototyping.",
      },
      {
        name: "Stripe & Resend",
        detail: "Production payment processing and reliable transactional email delivery.",
      },
    ],
  },
];

export default function UsesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/uses#page`,
        url: absoluteUrl("/uses"),
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Uses",
            item: absoluteUrl("/uses"),
          },
        ],
      },
    ],
  };

  return (
    <main className="pt-24 pb-16 md:py-36 relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="container px-5 md:px-8 max-w-4xl mx-auto relative z-10">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <IconChevronRight className="w-3 h-3 opacity-50" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">
              Uses
            </li>
          </ol>
        </nav>

        <header className="mb-14 space-y-3">
          <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Stack &amp; Tooling
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            What I Use
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
            A living overview of the software, cloud platforms, and tools I rely
            on every day to ship production systems.
          </p>
        </header>

        <div className="space-y-12">
          {groups.map((group) => (
            <section
              key={group.category}
              className="pt-10 first:pt-0 border-t first:border-t-0 border-border/60"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-xl md:text-2xl font-semibold tracking-tight">
                  {group.category}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {group.index}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-border/80 bg-card/80 p-5 space-y-1.5"
                  >
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
