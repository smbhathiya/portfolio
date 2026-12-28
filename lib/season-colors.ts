import type { Season } from "@/lib/season";

/** Particle and bubble colours, shared by every nano effect. */
export type SeasonColors = [main: string, accent: string];

const palettes: Record<
  Exclude<Season, null> | "default",
  { light: SeasonColors; dark: SeasonColors }
> = {
  default: { light: ["#0284c7", "#4f46e5"], dark: ["#7dd3fc", "#818cf8"] },
  christmas: { light: ["#0284c7", "#2563eb"], dark: ["#e0f2fe", "#60a5fa"] },
  "new-year": { light: ["#7c3aed", "#0284c7"], dark: ["#a78bfa", "#67e8f9"] },
  avurudu: { light: ["#ea580c", "#e11d48"], dark: ["#fbbf24", "#fb7185"] },
  vesak: { light: ["#ca8a04", "#ea580c"], dark: ["#fef08a", "#fdba74"] },
  deepavali: { light: ["#c026d3", "#e11d48"], dark: ["#f0abfc", "#fb7185"] },
  eid: { light: ["#059669", "#0d9488"], dark: ["#6ee7b7", "#5eead4"] },
  independence: { light: ["#dc2626", "#059669"], dark: ["#fca5a5", "#fcd34d"] },
};

export function getSeasonColors(season: Season, isDark: boolean): SeasonColors {
  return palettes[season ?? "default"][isDark ? "dark" : "light"];
}

/** Channels as 0–1, the way shaders want them. */
export function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}
