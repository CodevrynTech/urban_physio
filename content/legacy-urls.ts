/**
 * Every public URL found on the old site (sitemap.xml, WordPress REST API, links, probes), 2026-12-22.
 *
 * Proposed handling (needs approval):
 * - keep   → same path on the new site, 200.
 * - 301    → permanent redirect to the closest new page.
 * - 410    → "Gone". Used for the 320 injected casino posts (see legacy-spam-urls.ts). Redirecting spam
 *            to real pages would tie it to the clinic; 410 tells Google to drop it quickly.
 *
 * New paths marked `proposed` depend on the Phase 2 sitemap.
 */
export type LegacyAction =
  | { action: "keep" }
  | { action: "301"; to: string; proposed?: boolean }
  | { action: "410" };

export interface LegacyUrl {
  path: string;
  status: number;
  note: string;
  handling: LegacyAction;
}

export const legacyUrls: LegacyUrl[] = [
  // Real content
  { path: "/", status: 200, note: "Home", handling: { action: "keep" } },
  { path: "/physiotherapy-best-physical-therapist-in-lahore/", status: 200, note: "Physiotherapy (WordPress post). Path required by brief.", handling: { action: "keep" } },
  { path: "/chiropractic-treatment-in-lahore/", status: 200, note: "Chiropractic (WordPress post). Path required by brief.", handling: { action: "keep" } },
  { path: "/contact-us/", status: 200, note: "Contact. Path required by brief.", handling: { action: "keep" } },

  // WordPress structure
  { path: "/home/", status: 301, note: "Already 301s to / on the old site", handling: { action: "301", to: "/" } },
  { path: "/blog/", status: 200, note: "Empty blog page (no posts shown)", handling: { action: "301", to: "/" } },
  { path: "/category/uncategorized/", status: 200, note: "Lists the 2 real posts plus casino spam", handling: { action: "301", to: "/" } },
  { path: "/category/uncategorized/page/:n/", status: 200, note: "Pagination of the spam-filled category", handling: { action: "410" } },
  { path: "/author/admbeinx7/", status: 200, note: "Only WordPress author archive (lists spam)", handling: { action: "410" } },
  { path: "/feed/", status: 200, note: "RSS feed (contains spam)", handling: { action: "410" } },
  { path: "/sitemap.xml", status: 200, note: "AIOSEO sitemap index. Replaced by the new app/sitemap.ts", handling: { action: "keep" } },
  { path: "/post-sitemap.xml", status: 200, note: "Old sub-sitemap", handling: { action: "301", to: "/sitemap.xml" } },
  { path: "/page-sitemap.xml", status: 200, note: "Old sub-sitemap", handling: { action: "301", to: "/sitemap.xml" } },
  { path: "/category-sitemap.xml", status: 200, note: "Old sub-sitemap", handling: { action: "301", to: "/sitemap.xml" } },
  { path: "/sitemap.rss", status: 406, note: "Listed in old robots.txt, returns 406", handling: { action: "410" } },
  { path: "/?attachment_id=15…26", status: 301, note: "Attachment pages; the old site redirects them to the image file", handling: { action: "301", to: "/" } },
  { path: "/wp-content/uploads/*", status: 200, note: "Old images (may be indexed in Google Images)", handling: { action: "410" } },

  // Old home-page anchors (not URLs, but linked from menus and possibly bookmarked)
  { path: "/#about", status: 200, note: "Anchor", handling: { action: "301", to: "/#about", proposed: true } },
  { path: "/#Services", status: 200, note: "Anchor (capital S)", handling: { action: "301", to: "/#services", proposed: true } },
  { path: "/#reviews", status: 200, note: "Anchor", handling: { action: "301", to: "/#reviews", proposed: true } },
  { path: "/#appointment", status: 200, note: "Anchor; also linked as /home#appointment", handling: { action: "301", to: "/#appointment", proposed: true } },
];

/** WordPress system paths: the new site simply returns 404 for these. Listed so nobody adds redirects for them. */
export const wordpressSystemPaths = ["/wp-admin/", "/wp-login.php", "/xmlrpc.php", "/wp-json/", "/?s="] as const;
