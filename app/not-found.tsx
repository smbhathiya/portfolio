import type { Metadata } from "next";
import Link from "next/link";
import {
  IconArrowLeft,
  IconBriefcase,
  IconLayoutGrid,
  IconMail,
} from "@tabler/icons-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/", label: "Home", icon: IconArrowLeft },
  { href: "/services", label: "Services", icon: IconBriefcase },
  { href: "/projects", label: "Projects", icon: IconLayoutGrid },
  { href: "/#contact", label: "Contact", icon: IconMail },
];

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-5 py-32">
      <div className="rounded-2xl border border-border/80 bg-card/85 p-8 md:p-12 max-w-lg w-full text-center shadow-sm">
        <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase mb-3">
          Error 404
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Page not found
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Try
          one of these instead:
        </p>
        <nav
          aria-label="Helpful links"
          className="flex flex-wrap justify-center gap-2.5"
        >
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex items-center gap-2 text-xs font-medium rounded-full border border-border/80 bg-background/80 px-4 py-2 hover:border-foreground/30 hover:bg-accent transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
