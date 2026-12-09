import Link from "next/link";
import { IconArrowUpRight, IconBrandWhatsapp } from "@tabler/icons-react";

export function ContactCtaSection() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 border-t border-border/60 relative overflow-hidden"
    >
      <div className="container px-5 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl border border-border/80 bg-card/85 p-7 sm:p-10 md:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              05 / Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]">
              Let&apos;s build something together.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Have a project in mind, need a custom system, or want to discuss
              an opportunity? Reach out and I&apos;ll reply within 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Get in Touch
              <IconArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="https://wa.me/94758041606"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-border/80 bg-background/75 text-sm font-medium hover:border-foreground/30 hover:bg-accent transition-colors"
            >
              <IconBrandWhatsapp className="w-4 h-4 text-emerald-500" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
