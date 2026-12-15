// Keep legal versions fixed; update only when publishing a new dated release.
// Terms and Privacy are versioned separately so a change to one never re-versions the other.

import { seoReleaseDate } from "./seo-release";

// The 2026-10-21 Terms are archived unchanged. The new version shares the
// production date of the combined website release.
const [year, month, day] = seoReleaseDate.split("-");
export const termsRelease = {
  updated: `${day}.${month}.${year}`,
  version: seoReleaseDate,
  effectiveDate: seoReleaseDate,
} as const;

export const privacyRelease = {
  updated: "21.10.2026",
  version: "2026-10-21",
  effectiveDate: "2026-10-21",
} as const;
