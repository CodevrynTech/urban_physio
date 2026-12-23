import type { NextConfig } from "next";

/** Content-Security-Policy. Inline styles/scripts are needed for Next.js runtime + JSON-LD. Maps iframe only after the user clicks "Show map". */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://maps.google.com https://www.google.com",
  "form-action 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  /** The old WordPress URLs end with a slash; the brief requires keeping them exactly. */
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /** 301s for legacy WordPress URLs (see content/legacy-urls.ts). Spam URLs get 410 and ?attachment_id= a 301 in proxy.ts. */
  async redirects() {
    return [
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/blog", destination: "/", statusCode: 301 },
      { source: "/category/uncategorized", destination: "/", statusCode: 301 },
      { source: "/post-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/category-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      /** Service ids that might be typed or linked without the pillar path. */
      { source: "/services/physiotherapy-pain-management", destination: "/physiotherapy-best-physical-therapist-in-lahore/", statusCode: 301 },
      { source: "/services/chiropractic", destination: "/chiropractic-treatment-in-lahore/", statusCode: 301 },
      { source: "/about-us", destination: "/about/", statusCode: 301 },
      { source: "/contact", destination: "/contact-us/", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
