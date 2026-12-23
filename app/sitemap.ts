import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { serviceCopy } from "@/content/copy/services";

/** Update when content changes. A fixed date avoids claiming every page changed on every build. */
const LAST_UPDATED = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.8 },
    ...serviceCopy.map((s) => ({ path: s.path, priority: s.path.startsWith("/services/") ? 0.7 : 0.9 })),
    { path: "/conditions/", priority: 0.7 },
    { path: "/about/", priority: 0.6 },
    { path: "/contact-us/", priority: 0.8 },
    { path: "/privacy-policy/", priority: 0.2 },
  ];
  return paths.map((p) => ({ url: `${site.url}${p.path}`, lastModified: LAST_UPDATED, priority: p.priority }));
}
