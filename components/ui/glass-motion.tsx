"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Surfaces that carry the liquid glass style in globals.css. */
const GLASS =
  '[class*="bg-card/"], :is(a, button)[class*="bg-background/"], .glass';

/** Blocks on inner pages that rise into focus as they scroll into view. */
const REVEALS = 'h1, h2, article, [class*="bg-card/"][class*="rounded-"]';

/**
 * Site-wide glass and motion behaviour:
 * - a soft light follows the pointer across whichever glass surface it is over
 * - content on inner pages comes into focus on scroll (the home and contact
 *   sections animate themselves with GSAP)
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
    if (
      pathname === "/" ||
      pathname === "/contact" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const main = document.querySelector("main");
    if (!main) return;
    // Paused animations hide each block without touching its HTML, which React
    // may still be hydrating.
    const waiting = new Map<Element, Animation>();
    for (const element of main.querySelectorAll(REVEALS)) {
      // Animate the outermost block only, not every card inside a card.
      if (element.parentElement?.closest(REVEALS)) continue;
      // On a direct visit the server-rendered top of the page is already showing.
      const onScreen = element.getBoundingClientRect().top < window.innerHeight;
      if (firstPage && onScreen) continue;
      const animation = element.animate(
        [
          { opacity: 0, translate: "0 32px", scale: 0.97, filter: "blur(10px)" },
          { opacity: 1, translate: "0 0", scale: 1, filter: "blur(0px)" },
        ],
        {
          duration: 800,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
      animation.pause();
      waiting.set(element, animation);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, order) => {
            observer.unobserve(target);
            const animation = waiting.get(target);
            animation?.effect?.updateTiming({ delay: Math.min(order, 6) * 70 });
            animation?.play();
            waiting.delete(target);
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    waiting.forEach((_, element) => observer.observe(element));

    return () => {
      observer.disconnect();
      waiting.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
