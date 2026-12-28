"use client";

import { useEffect, useState } from "react";
import { IconArrowUp } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed bottom-[4.75rem] right-4 md:bottom-20 md:right-6 z-[35] flex h-11 w-11 items-center justify-center rounded-full glass text-foreground/75 hover:text-foreground hover:border-foreground/25 hover:-translate-y-0.5 cursor-pointer transition-all duration-300",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none",
      )}
      aria-label="Scroll to top"
    >
      <IconArrowUp className="h-4 w-4" />
    </button>
  );
}
