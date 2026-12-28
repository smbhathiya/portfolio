import { useLayoutEffect, type RefObject } from "react";
import { getQuality } from "@/lib/effects-quality";

/**
 * Hides elements and brings them into focus as they scroll into view. These are
 * browser animations, so they run beside the page's own work: animating styles
 * from a script made slow phones lag while scrolling.
 *
 * Paused animations do the hiding, so the HTML that React may still be hydrating
 * stays untouched. Returns a function that shows everything again.
 */
export function revealOnView(elements: Iterable<Element>): () => void {
  const quality = getQuality();
  if (
    quality.particles === 0 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return () => {};
  }
  // Blurring big blocks is slow, so only strong devices do it.
  const [blurred, sharp] =
    quality.particles === 1 ? ["blur(10px)", "blur(0px)"] : ["none", "none"];

  const waiting = new Map<Element, Animation>();
  for (const element of elements) {
    const animation = element.animate(
      [
        { opacity: 0, translate: "0 28px", filter: blurred },
        { opacity: 1, translate: "0 0", filter: sharp },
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
    // Everything above the line counts, also when jumping far down the page.
    { rootMargin: "1000000px 0px -8% 0px" },
  );
  waiting.forEach((_, element) => observer.observe(element));

  return () => {
    observer.disconnect();
    waiting.forEach((animation) => animation.cancel());
  };
}

/** Reveals the matching parts of a section as they scroll into view. */
export function useRevealOnView(
  sectionRef: RefObject<HTMLElement | null>,
  selector: string,
) {
  // Layout effect: the parts must be hidden before they first paint.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    return revealOnView(section.querySelectorAll(selector));
  }, [sectionRef, selector]);
}
