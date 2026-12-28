"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { revealOnView } from "@/lib/reveal";

/** Surfaces that carry the liquid glass style in globals.css. */
const GLASS =
  '[class*="bg-card/"], :is(a, button)[class*="bg-background/"], .glass';

/** Blocks on inner pages that rise into focus as they scroll into view. */
const REVEALS = 'h1, h2, article, [class*="bg-card/"][class*="rounded-"]';

/**
 * Site-wide glass and motion behaviour:
 * - a soft light follows the pointer across whichever glass surface it is over
 * - content on inner pages comes into focus on scroll (the home and contact
 *   sections pick their own parts)
 */
export function GlassMotion() {
  const pathname = usePathname();
  const isFirstPage = useRef(true);

  useEffect(() => {
    let lit: HTMLElement | null = null;
    const handleMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const surface = target?.closest<HTMLElement>(GLASS) ?? null;
      if (lit && lit !== surface) {
        lit.style.removeProperty("--light-x");
        lit.style.removeProperty("--light-y");
      }
      lit = surface;
      if (!surface) return;
      const box = surface.getBoundingClientRect();
      surface.style.setProperty("--light-x", `${event.clientX - box.left}px`);
      surface.style.setProperty("--light-y", `${event.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  // Layout effect: content must be hidden before the new page first paints.
  useLayoutEffect(() => {
    const firstPage = isFirstPage.current;
    isFirstPage.current = false;
    if (pathname === "/" || pathname === "/contact") return;

    const main = document.querySelector("main");
    if (!main) return;
    const blocks = [...main.querySelectorAll(REVEALS)].filter((element) => {
      // Animate the outermost block only, not every card inside a card.
      if (element.parentElement?.closest(REVEALS)) return false;
      // On a direct visit the server-rendered top of the page is already showing.
      const onScreen = element.getBoundingClientRect().top < window.innerHeight;
      return !(firstPage && onScreen);
    });
    return revealOnView(blocks);
  }, [pathname]);

  return null;
}
