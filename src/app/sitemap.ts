import type { MetadataRoute } from "next";

// Written at build time like every page, so it always lists exactly the coins that have pages.
const APP = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
// a static export needs metadata routes marked static (Next 15 refuses the build otherwise)
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  return [
    { url: `${APP}/`, lastModified: built, changeFrequency: "hourly", priority: 1 },
    { url: `${APP}/leaderboard/`, lastModified: built, changeFrequency: "hourly", priority: 0.8 },
    { url: `${APP}/check/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${APP}/rewards/`, lastModified: built, changeFrequency: "hourly", priority: 0.8 },
    { url: `${APP}/tags/`, lastModified: built, changeFrequency: "hourly", priority: 0.7 },
    { url: `${APP}/method/`, changeFrequency: "monthly", priority: 0.4 },
    // Coin pages are deliberately NOT listed. They carry `robots: { index: false }` (see
    // coin/[address]/page.tsx): measured 2026-12-08, the 29 indexed ones held 47 impressions and
    // ZERO clicks in 28 days -- 29% of the domain's indexed surface for 2.7% of its volume.
    // Dropping them here also stops IndexNow (which reads this file daily) submitting them.
  ];
}
