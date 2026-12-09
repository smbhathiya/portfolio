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
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { IconMenu2, IconX, IconArrowUpRight } from "@tabler/icons-react";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import type { Season } from "@/lib/season";

const drawerSeasonGlow: Record<Exclude<Season, null> | "default", string> = {
  default: "from-sky-300/18 dark:from-sky-300/12",
  christmas: "from-sky-300/25 dark:from-sky-400/18",
  "new-year": "from-violet-400/24 dark:from-violet-400/18",
  avurudu: "from-orange-400/24 dark:from-amber-400/18",
  vesak: "from-yellow-300/24 dark:from-yellow-200/16",
  deepavali: "from-fuchsia-400/24 dark:from-fuchsia-500/18",
  eid: "from-emerald-400/24 dark:from-emerald-400/18",
  independence: "from-red-400/20 dark:from-amber-400/16",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const mobileNavItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/uses", label: "Uses" },
  { href: "/contact", label: "Contact" },
];

export function NavBar() {
  const pathname = usePathname();
  const { season, snowEnabled } = useSeasonal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeDrawerGlow =
    drawerSeasonGlow[snowEnabled && season ? season : "default"];

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      {/* ─── Top Header (Seamless Transparent Blur on Desktop & Mobile) ─── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] glass-frosted border-0! transition-all duration-300">
        <div className="container max-w-7xl mx-auto h-full px-5 md:px-8 flex items-center justify-between">
          {/* Brand wordmark */}
          <Link
            href="/"
            onClick={(e) => handleHomeClick(e, "/")}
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
            <span className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Bhathiya<span className="text-muted-foreground">.dev</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = isActivePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleHomeClick(e, item.href)}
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

          {/* Right controls: theme toggle + mobile drawer trigger */}
          <div className="flex items-center gap-2">
            <ModeToggle
              className="h-9 w-9 rounded-full border border-border/70 bg-card/60 hover:bg-accent transition-colors"
              iconSize="h-4 w-4"
            />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden h-9 w-9 rounded-full border border-border/70 bg-card/60 flex items-center justify-center text-foreground hover:bg-accent transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <IconX className="h-4 w-4" />
              ) : (
                <IconMenu2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ─── Modern Mobile Navigation Drawer (Frosted Glass + Seasonal Glow) ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-40 md:hidden bg-background/72 dark:bg-background/68 backdrop-blur-2xl backdrop-saturate-150 pt-20 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            {/* Seasonal ambient tint inside frosted drawer */}
            <div
              aria-hidden="true"
              className={`pointer-events-none fixed top-0 right-0 w-72 h-72 rounded-full bg-radial ${activeDrawerGlow} via-transparent to-transparent blur-3xl`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none fixed bottom-0 left-0 w-72 h-72 rounded-full bg-radial ${activeDrawerGlow} via-transparent to-transparent blur-3xl`}
            />

            <nav
              aria-label="Mobile navigation"
              className="relative z-10 flex flex-col pt-4"
            >
              {mobileNavItems.map((item, i) => {
                const isActive = isActivePath(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.03 * i,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleHomeClick(e, item.href)}
                      className={cn(
                        "flex items-center justify-between py-4 border-b border-border/60 group transition-colors",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span className="font-display text-2xl font-semibold tracking-tight">
                        {item.label}
                      </span>
                      <IconArrowUpRight
                        className={cn(
                          "w-5 h-5 transition-transform duration-200",
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                        )}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Drawer footer info */}
            <div className="relative z-10 pt-8 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/70 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-status" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Available for opportunities
                </span>
              </div>
              <p className="font-mono text-[11px] text-muted-foreground/70">
                info@bhathiya.dev · Kadawatha, Sri Lanka
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
