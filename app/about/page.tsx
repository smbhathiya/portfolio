import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import heroPhoto from "@/public/me-nobg.png";
import {
  IconBriefcase,
  IconSchool,
  IconMapPin,
  IconChevronRight,
  IconArrowUpRight,
} from "@tabler/icons-react";
import { workExperience, education } from "@/data/aboutData";
import { JsonLd } from "@/components/json-ld";
import { OG_IMAGE, PERSON, SITE_URL, absoluteUrl } from "@/lib/site";

const TITLE = "About Bhathiya Lakshan - Full Stack Software Engineer";
const DESCRIPTION =
  "Learn about Bhathiya Lakshan, a Full Stack Software Engineer in Sri Lanka specializing in Next.js, React, TypeScript, .NET, PostgreSQL, and enterprise cloud systems.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "About Bhathiya Lakshan",
    "Software Engineer Sri Lanka",
    "Cardiff Metropolitan University Software Engineering",
    "IMOS Software Engineer",
    "Digi Pro Solutions",
    "Full Stack Engineer Resume Sri Lanka",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    url: "/about",
    type: "profile",
    images: [{ ...OG_IMAGE, alt: "Bhathiya Lakshan - Full Stack Software Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const principles = [
  {
    index: "01",
    title: "Reliability Over Hype",
    description:
      "Choosing proven, maintainable architectures and strong typing so production systems stay predictable long after launch.",
  },
  {
    index: "02",
    title: "Performance as a Feature",
    description:
      "Fast page loads, lean bundles, indexed database queries, and clean SEO foundations built in from day one.",
  },
  {
    index: "03",
    title: "Business-First Engineering",
    description:
      "Every technical decision maps back to real operational impact — saving staff hours, reducing errors, and improving clarity.",
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        url: absoluteUrl("/about"),
        name: TITLE,
        description: DESCRIPTION,
        mainEntity: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: absoluteUrl("/about"),
          },
        ],
      },
    ],
  };

  return (
    <main className="pt-24 pb-16 md:py-36 relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="container px-5 md:px-8 max-w-6xl mx-auto relative z-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <IconChevronRight className="w-3 h-3 opacity-50" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">
              About
            </li>
          </ol>
        </nav>

        {/* Hero bio split */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Biography &amp; Background
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06]">
              Hi, I&apos;m {PERSON.name}.
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I&apos;m a Full Stack Software Engineer based in{" "}
              <span className="text-foreground font-medium">
                {PERSON.locality}, Sri Lanka
              </span>
              , focused on designing and building scalable web applications and
              mission-critical internal platforms.
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Currently, I architect and manage the end-to-end digital ecosystem
              at <span className="text-foreground font-medium">IMOS</span>{" "}
              (supporting 50+ staff across payroll, enrollment, CRM, and
              logistics) while building client software at{" "}
              <span className="text-foreground font-medium">
                Digi Pro Solutions
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Get in Touch
                <IconArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-5 py-2.5 text-sm font-medium hover:border-foreground/30 hover:bg-accent transition-colors"
              >
                Explore Projects
              </Link>
              <Link
                href="/uses"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors px-2"
              >
                /uses →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
              <div
                className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[85%] aspect-square rounded-full bg-radial from-foreground/[0.08] dark:from-white/[0.08] via-transparent to-transparent blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] w-full flex items-end justify-center select-none">
                <Image
                  src={heroPhoto}
                  alt="Bhathiya Lakshan portrait"
                  fill
                  sizes="(max-width: 767px) 320px, 360px"
                  className="object-contain object-bottom"
                  priority
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background via-background/80 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
              <div className="relative z-10 -mt-4 flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/85 backdrop-blur-md px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  <IconMapPin className="w-3.5 h-3.5" />
                  {PERSON.locality}, Sri Lanka
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Engineering principles */}
        <section className="mb-20 pt-14 border-t border-border/60">
          <div className="mb-10 space-y-2">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Approach
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              Engineering Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {principles.map((p) => (
              <div
                key={p.index}
                className="rounded-2xl border border-border/80 bg-card/80 p-6 space-y-3"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {p.index}
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14 border-t border-border/60">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg border border-border/80 bg-card flex items-center justify-center">
                <IconBriefcase className="h-4 w-4" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-tight">
                Work Experience
              </h2>
            </div>

            <div className="space-y-4">
              {workExperience.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border/80 bg-card/80 p-6"
                >
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.duration}
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    {item.company}
                  </p>
                  <p className="text-sm text-muted-foreground/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg border border-border/80 bg-card flex items-center justify-center">
                <IconSchool className="h-4 w-4" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-tight">
                Education
              </h2>
            </div>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border/80 bg-card/80 p-6"
                >
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.duration}
                  </span>
                  <h3 className="font-display text-base md:text-lg font-semibold tracking-tight mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mb-2.5">
                    {item.institution}
                  </p>
                  <p className="text-sm text-muted-foreground/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
