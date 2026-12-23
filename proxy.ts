import { NextResponse, type NextRequest } from "next/server";
import { legacySpamPaths } from "./content/legacy-spam-urls";

/**
 * Answers URLs from the hacked WordPress site with "410 Gone" so search engines drop them fast.
 * See content/legacy-urls.ts for the full handling table.
 */
const strip = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p).toLowerCase();
const spam = new Set(legacySpamPaths.map(strip));
const gonePrefixes = ["/author/", "/feed", "/category/uncategorized/page/", "/wp-content/", "/sitemap.rss", "/comments/feed"];

export function proxy(request: NextRequest) {
  const path = strip(request.nextUrl.pathname);
  if (spam.has(path) || gonePrefixes.some((p) => path === strip(p) || path.startsWith(p))) {
    return new NextResponse("410 Gone: this page was removed permanently.", {
      status: 410,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }
  // Old WordPress attachment pages (/?attachment_id=15…26): 301 to the home page, query dropped
  // (a config redirect would keep the query and loop).
  if (path === "/" && request.nextUrl.searchParams.has("attachment_id")) {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon|og.png|robots.txt|sitemap.xml).*)"],
};
