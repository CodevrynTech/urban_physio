import type { Metadata } from "next";
import { site } from "@/content/site";

/** Static share image (public/og.png): brand navy with the aligned spine. Regenerate if the hero copy changes. */
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: `${site.name.display}: physiotherapy and chiropractic in Lahore` };

/** Per-page metadata with canonical, Open Graph and Twitter data. */
export function pageMetadata(opts: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const url = `${site.url}${opts.path}`;
  return {
    title: opts.absoluteTitle === false ? opts.title : { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: opts.title,
      description: opts.description,
      siteName: site.name.display,
      locale: "en_PK",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE.url],
    },
  };
}
