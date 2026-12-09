export type Season =
  | "christmas"
  | "new-year"
  | "independence"
  | "eid"
  | "avurudu"
  | "vesak"
  | "deepavali"
  | null;

export const VALID_SEASONS: Exclude<Season, null>[] = [
  "christmas",
  "new-year",
  "independence",
  "eid",
  "avurudu",
  "vesak",
  "deepavali",
];

// Set to any Season to force-preview; leave null for automatic calendar scheduling.
const PREVIEW_SEASON: Season = "deepavali";

/**
 * Multi-year lunar holiday lookup (2026–2030), stored as [month (1-12), day].
 * Each lunar holiday activates for a 3-day window (day - 1 through day + 1).
 */
const LUNAR_HOLIDAYS: Record<
  "vesak" | "deepavali" | "eid",
  Record<number, [number, number]>
> = {
  // Sri Lanka Vesak Full Moon Poya Day
  vesak: {
    2026: [5, 1],
    2027: [5, 20],
    2028: [5, 8],
    2029: [5, 27],
    2030: [5, 16],
  },
  // Deepavali / Diwali
  deepavali: {
    2026: [11, 8],
    2027: [10, 28],
    2028: [10, 17],
    2029: [11, 5],
    2030: [10, 26],
  },
  // Eid al-Fitr (Ramazan Festival)
  eid: {
    2026: [3, 20],
    2027: [3, 10],
    2028: [2, 27],
    2029: [2, 15],
    2030: [2, 5],
  },
};

function isWithinLunarWindow(
  date: Date,
  table: Record<number, [number, number]>,
  paddingDays = 1,
): boolean {
  const entry = table[date.getFullYear()];
  if (!entry) return false;
  const target = new Date(date.getFullYear(), entry[0] - 1, entry[1]);
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.abs(
    Math.round((current.getTime() - target.getTime()) / 86_400_000),
  );
  return diffDays <= paddingDays;
}

/**
 * Automatic festival detection:
 * - Feb 3 – Feb 5: "independence" (Sri Lanka Independence Day)
 * - Lunar ±1 day: "eid" (Eid al-Fitr)
 * - Apr 11 – Apr 17: "avurudu" (Sinhala & Tamil New Year)
 * - Lunar ±1 day: "vesak" (Vesak Full Moon Poya)
 * - Lunar ±1 day: "deepavali" (Deepavali / Festival of Lights)
 * - Dec 1 – Dec 26: "christmas" (Christmas Snow & Frozen Glass)
 * - Dec 27 – Jan 5: "new-year" (New Year Midnight Violet & Starlight)
 */
export function getCurrentSeason(date: Date = new Date()): Season {
  if (PREVIEW_SEASON) return PREVIEW_SEASON;

  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();

  if (month === 1 && day >= 3 && day <= 5) return "independence";
  if (month === 3 && day >= 11 && day <= 17) return "avurudu";
  if (month === 11 && day <= 26) return "christmas";
  if ((month === 11 && day >= 27) || (month === 0 && day <= 5)) {
    return "new-year";
  }

  if (isWithinLunarWindow(date, LUNAR_HOLIDAYS.vesak)) return "vesak";
  if (isWithinLunarWindow(date, LUNAR_HOLIDAYS.deepavali)) return "deepavali";
  if (isWithinLunarWindow(date, LUNAR_HOLIDAYS.eid)) return "eid";

  return null;
}

export function isWinterSeason(date: Date = new Date()): boolean {
  return getCurrentSeason(date) !== null;
}
