"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/public/logo.png";
import { usePathname } from "next/navigation";
import { ScrollToTopButton } from "../ui/scroll-to-top-button";
import { WhatsAppMessageButton } from "../ui/whatsapp-message-button";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconBrandFacebook,
  IconMail,
  IconArrowUpRight,
  IconSnowflake,
  IconSparkles,
  IconSunHigh,
  IconFlower,
  IconFlame,
  IconMoonStars,
  IconFlag,
} from "@tabler/icons-react";
import { useSeasonal } from "@/components/ui/seasonal-snow";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Uses", href: "/uses" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  {
    icon: IconBrandGithub,
    href: "https://github.com/smbhathiya",
    label: "GitHub",
  },
  {
    icon: IconBrandLinkedin,
    href: "https://linkedin.com/in/bhathiya-lakshan-91579722a/",
    label: "LinkedIn",
  },
  {
    icon: IconBrandTwitter,
    href: "https://x.com/smbhathiya",
    label: "X (Twitter)",
  },
  {
    icon: IconBrandFacebook,
    href: "https://www.facebook.com/smbhathiya/",
    label: "Facebook",
  },
];

const subscribeToNothing = () => () => {};

export function Footer() {
  // Read on the client only: the page HTML may have been built last year.
  const currentYear = useSyncExternalStore<number | null>(
    subscribeToNothing,
    () => new Date().getFullYear(),
    () => null,
  );
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { season, isWinter, snowEnabled, toggleSnow } = useSeasonal();

  const SeasonIcon =
    season === "avurudu"
      ? IconSunHigh
      : season === "new-year"
        ? IconSparkles
        : season === "vesak"
          ? IconFlower
          : season === "deepavali"
            ? IconFlame
            : season === "eid"
              ? IconMoonStars
              : season === "independence"
                ? IconFlag
                : IconSnowflake;

  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    return isHome ? href : `/${href}`;
  };

  return (
    <footer className="relative border-t border-border/70 bg-card/50">
      <div className="container px-5 md:px-8 max-w-7xl mx-auto">
        <div className="pt-14 pb-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <Image
                src={logoImg}
                alt="Bhathiya Lakshan logo"
                width={36}
                height={24}
                className="h-7 w-auto invert dark:invert-0 transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <p className="font-display text-base font-bold uppercase tracking-wider leading-none">
                  Bhathiya<span className="text-muted-foreground">.dev</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                  Software Engineer
                </p>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Engineering reliable full-stack applications, internal enterprise
              systems, and scalable cloud infrastructure.
            </p>

            <div className="flex gap-2 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-border/80 bg-background/70 text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation (desktop — mobile already has the fixed bottom nav) */}
          <div className="hidden md:block space-y-4 md:col-span-3">
            <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-2.5 gap-x-4 max-w-[220px]">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={resolveHref(link.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Direct contact */}
          <div className="space-y-4 md:col-span-4">
            <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Direct Contact
            </p>
            <div className="flex flex-col space-y-2.5">
              <a
                href="mailto:info@bhathiya.dev"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                <IconMail className="w-4 h-4 shrink-0" />
                info@bhathiya.dev
              </a>
              <a
                href="https://wa.me/94758041606"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                +94 75 804 1606
              </a>
              <span className="text-sm text-muted-foreground">
                Kadawatha, Sri Lanka
              </span>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-xs font-medium rounded-full border border-border/80 bg-background/80 px-4 py-2 hover:border-foreground/30 hover:bg-accent transition-all duration-200 mt-1"
            >
              Start a project
              <IconArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Bhathiya Lakshan. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {isWinter && season && (
              <button
                type="button"
                onClick={toggleSnow}
                aria-label={
                  snowEnabled
                    ? "Disable seasonal effects"
                    : "Enable seasonal effects"
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
              >
                <SeasonIcon className="h-3 w-3" />
                <span>Effects: {snowEnabled ? "On" : "Off"}</span>
              </button>
            )}
            <p className="font-mono text-[11px] text-muted-foreground">
              Built with Next.js &amp; TypeScript
            </p>
          </div>
        </div>
      </div>

      <ScrollToTopButton />
      <WhatsAppMessageButton />
    </footer>
  );
}
