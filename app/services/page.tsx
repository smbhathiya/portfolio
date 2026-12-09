import type { Metadata } from "next";
import Link from "next/link";
import {
  IconCheck,
  IconArrowUpRight,
  IconChevronRight,
  IconMessageCircle,
} from "@tabler/icons-react";
import { servicesData, processSteps, servicesFaqs } from "@/data/services";
import { JsonLd } from "@/components/json-ld";
import { OG_IMAGE, PERSON, SITE_URL, absoluteUrl } from "@/lib/site";

const TITLE = "Services - Custom Software & Full-Stack Web Development";
const DESCRIPTION =
  "Full-stack web application development, custom LMS, payroll & CRM systems, cloud DevOps, and technical SEO services by Bhathiya Lakshan in Sri Lanka.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Custom Software Development Sri Lanka",
    "Next.js Web Development Services",
    "Enterprise LMS & Payroll Software Developer",
    "Freelance Full Stack Developer Sri Lanka",
    "Cloud DevOps Vercel Cloudflare",
    "Bhathiya Lakshan Services",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    url: "/services",
    type: "website",
    images: [{ ...OG_IMAGE, alt: "Software Engineering Services by Bhathiya Lakshan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/services#page`,
        url: absoluteUrl("/services"),
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#professionalService` },
      },
      {
        "@type": "ItemList",
        name: "Software Engineering Services",
        itemListElement: servicesData.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            provider: { "@id": `${SITE_URL}/#person` },
            areaServed: ["LK", "Worldwide"],
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: servicesFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: absoluteUrl("/services"),
          },
        ],
      },
    ],
  };

  return (
    <main className="pt-24 pb-16 md:py-36 relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="container px-5 md:px-8 max-w-7xl mx-auto relative z-10">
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
              Services
            </li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mb-16 md:mb-20 max-w-3xl space-y-4">
          <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Services &amp; Capabilities
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06]">
            Engineering software built for real business operations.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Whether you need a customer-facing Next.js product, an internal
            payroll or LMS platform, or resilient cloud infrastructure, I
            deliver clean, maintainable systems end to end.
          </p>
        </header>

        {/* Services Grid */}
        <section aria-labelledby="services-list-heading" className="mb-24">
          <h2 id="services-list-heading" className="sr-only">
            Core Services
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {servicesData.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="flex flex-col rounded-2xl border border-border/80 bg-card/85 p-6 md:p-8 hover:border-foreground/25 hover:shadow-sm transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-border/60">
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs font-medium text-muted-foreground">
                    {service.index}
                  </span>
                </div>

                <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-6 grow">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <IconCheck
                        className="w-4 h-4 mt-0.5 shrink-0 text-status"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/60">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] font-medium text-muted-foreground bg-secondary/80 border border-border/70 px-2.5 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section
          aria-labelledby="process-heading"
          className="mb-24 pt-16 border-t border-border/60"
        >
          <div className="mb-12 max-w-xl space-y-2">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              How I Work
            </p>
            <h2
              id="process-heading"
              className="font-display text-3xl md:text-4xl font-bold tracking-tight"
            >
              Engagement Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border/80 bg-card/75 p-6 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  STEP {item.step}
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section
          aria-labelledby="faq-heading"
          className="mb-24 pt-16 border-t border-border/60"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="font-display text-3xl md:text-4xl font-bold tracking-tight"
              >
                Common Questions
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                Everything you need to know about timelines, collaboration, and
                technical scope.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {servicesFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-border/80 bg-card/80 p-6"
                >
                  <h3 className="font-display text-base md:text-lg font-semibold tracking-tight mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs font-medium tracking-widest text-status uppercase">
              Ready to Build
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              Have a system or product in mind?
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              Share your requirements and I&apos;ll get back to you within 24
              hours with a clear technical plan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Start a Project
              <IconArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${PERSON.telephone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border/80 bg-background/80 px-5 py-3 text-sm font-medium hover:border-foreground/30 hover:bg-accent transition-colors"
            >
              <IconMessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
