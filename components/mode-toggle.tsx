"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ModeToggle({
  className,
  iconSize = "h-[1.2rem] w-[1.2rem]",
}: {
  className?: string;
  iconSize?: string;
}) {
  const { setTheme, resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className={`rounded-full ${
        className || ""
      }`}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <IconSun className={`${iconSize} text-foreground/75`} />
      ) : (
        <IconMoon className={`${iconSize} text-foreground/75`} />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
