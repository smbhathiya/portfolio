"use client";

import { useEffect, useState, type MouseEvent } from "react";
import dynamic from "next/dynamic";
const ModeToggle = dynamic(
  () => import("../mode-toggle").then((mod) => mod.ModeToggle),
  { ssr: false },
);
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/public/logo.png";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  IconHome2,
  IconUser,
  IconBriefcase,
  IconLayoutGrid,
  IconMail,
  IconArrowUpRight,
} from "@tabler/icons-react";

const navItems = [
  { href: "#home", label: "Home", icon: IconHome2 },
  { href: "/about", label: "About", icon: IconUser },
  { href: "/services", label: "Services", icon: IconBriefcase },
  { href: "/projects", label: "Projects", icon: IconLayoutGrid },
  { href: "#contact", label: "Contact", icon: IconMail },
];

const NAVBAR_HEIGHT = 76;

export function NavBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScrollState = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScrollState, { passive: true });
    onScrollState();
    return () => window.removeEventListener("scroll", onScrollState);
  }, []);

  useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith("/projects")) setActiveSection("/projects");
      else if (pathname.startsWith("/services")) setActiveSection("/services");
      else if (pathname.startsWith("/about")) setActiveSection("/about");
      else setActiveSection("");
      return;
    }

    const handleScroll = () => {
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      navItems.forEach((item, idx) => {
        if (!item.href.startsWith("#")) return;
        const el = document.getElementById(item.href.replace("#", ""));
        if (el) {
          const dist = Math.abs(
            el.getBoundingClientRect().top - NAVBAR_HEIGHT - 20,
          );
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        }
      });
      setActiveSection(navItems[closestIdx].href);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, pathname]);

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el)
      window.scrollTo({
        top: el.offsetTop - NAVBAR_HEIGHT,
        behavior: "smooth",
      });
  };

  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    return isHome ? href : `/${href}`;
  };

  const handleDesktopNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#") || !isHome) return;
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <>
      {/* ─── Desktop / Mobile top header ─── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] transition-all duration-300",
          scrolled
            ? "glass-frosted glass-edge-b"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="container max-w-7xl mx-auto h-full px-5 md:px-8 flex items-center justify-between">
          {/* Brand wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <Image
              src={logoImg}
              alt="Bhathiya Lakshan logo"
              width={32}
              height={22}
              className="h-6 w-auto invert dark:invert-0 transition-transform duration-200 group-hover:scale-105"
              priority
            />
            <span className="font-display text-sm font-semibold tracking-tight text-foreground">
              Bhathiya<span className="text-muted-foreground">.dev</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <Link
                  key={item.href}
                  href={resolveHref(item.href)}
                  onClick={(e) =>
                    handleDesktopNavClick(
                      e as MouseEvent<HTMLAnchorElement>,
                      item.href,
                    )
                  }
                  className={cn(
                    "relative px-3.5 py-2 text-[13px] font-medium tracking-normal transition-colors duration-200",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-foreground"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Button
              size="sm"
              className="h-8 sm:h-9 px-3.5 sm:px-4 rounded-full text-[11px] sm:text-xs font-medium tracking-wide gap-1 sm:gap-1.5"
              asChild
            >
              <a
                href="https://wa.me/94758041606"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hire Me
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Button>

            <ModeToggle
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-border/70 bg-card/60 hover:bg-accent transition-colors"
              iconSize="h-4 w-4"
            />
          </div>
        </div>
      </header>

      {/* ─── Mobile bottom navigation ─── */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="glass-frosted glass-edge-t relative px-1.5 pt-1.5 pb-[calc(8px+env(safe-area-inset-bottom,0px))]">
          <div className="flex items-center justify-between">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.href;
              return (
                <Link
                  key={item.href}
                  href={resolveHref(item.href)}
                  onClick={(e) => {
                    if (item.href.startsWith("#") && isHome) {
                      e.preventDefault();
                      scrollTo(item.href);
                    }
                  }}
                  className={cn(
                    "relative flex-1 flex flex-col items-center justify-center gap-1 py-1.5 min-h-[48px] rounded-xl transition-colors duration-200",
                    isActive ? "text-foreground" : "text-muted-foreground",
                  )}
                  aria-label={item.label}
                >
                  {isActive && (
                    <span className="absolute -top-1.5 h-0.5 w-6 rounded-full bg-primary" />
                  )}
                  <Icon
                    className={cn(
                      "relative z-10 transition-transform duration-200",
                      isActive ? "w-5 h-5 scale-105" : "w-5 h-5 opacity-75",
                    )}
                  />
                  <span className="relative z-10 text-[10px] font-medium tracking-wide leading-none">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
