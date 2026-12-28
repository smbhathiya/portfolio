const GITHUB_USER = "smbhathiya";
const ONE_DAY = 60 * 60 * 24;

/** Shown only if GitHub can't be reached. Correct as of 2026-12-28. */
const FALLBACK_COUNT = 26;

/** Public repositories on GitHub, refreshed once a day. */
export async function getPublicRepoCount(): Promise<number> {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: ONE_DAY },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return FALLBACK_COUNT;
    const { public_repos: count } = await response.json();
    return typeof count === "number" ? count : FALLBACK_COUNT;
  } catch {
    return FALLBACK_COUNT;
  }
}
