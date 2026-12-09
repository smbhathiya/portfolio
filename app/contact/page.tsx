import type { Metadata } from "next";
import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";
import { ContactSection } from "@/components/sections/contact";
import { JsonLd } from "@/components/json-ld";
import { OG_IMAGE, PERSON, SITE_URL, absoluteUrl } from "@/lib/site";

const TITLE = "Contact Bhathiya Lakshan - Start a Project or Get in Touch";
const DESCRIPTION =
  "Get in touch with Bhathiya Lakshan, Full Stack Software Engineer in Sri Lanka. Available for custom software development, web apps, and engineering roles.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Contact Bhathiya Lakshan",
    "Hire Full Stack Developer Sri Lanka",
    "Custom Software Inquiry Sri Lanka",
    "Next.js Developer Contact",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    url: "/contact",
    type: "website",
    images: [{ ...OG_IMAGE, alt: "Contact Bhathiya Lakshan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Bhathiya Lakshan`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#page`,
        url: absoluteUrl("/contact"),
        name: TITLE,
        description: DESCRIPTION,
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
          email: PERSON.email,
          telephone: PERSON.telephone,
        },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact",
            item: absoluteUrl("/contact"),
          },
        ],
      },
    ],
  };

  return (
    <main className="pt-24 pb-8 md:pt-32 md:pb-12 relative overflow-hidden">
      <JsonLd data={jsonLd} />

      <div className="container px-5 md:px-8 max-w-7xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <IconChevronRight
              className="w-3 h-3 opacity-50"
              aria-hidden="true"
            />
            <li aria-current="page" className="text-foreground">
              Contact
            </li>
          </ol>
        </nav>
      </div>

      <ContactSection standalone />
    </main>
  );
}
