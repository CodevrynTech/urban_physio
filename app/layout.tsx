import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { clinicJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { site } from "@/content/site";
import { home } from "@/content/copy/pages";

/**
 * Atkinson Hyperlegible Next (Braille Institute): designed so every letter is easy to tell apart
 * (I/l/1, O/0, b/d), which helps older readers and anyone with low vision. Regular and bold only.
 */
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  /** Two static weights lay out faster on low-end phones than the variable file. */
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
  /** Next.js has no metric overrides for this family; Verdana has similar widths, so the swap barely shifts text. */
  adjustFontFallback: false,
  fallback: ["Verdana", "Segoe UI", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: home.meta.title, template: `%s | ${site.name.short}` },
  description: home.meta.description,
  applicationName: site.name.short,
  formatDetection: { telephone: true, email: true, address: false },
  robots: { index: true, follow: true },
  verification: {
    /** Kept from the old site so Search Console ownership survives the relaunch. */
    google: "Os1tX-YSsbXknzXfKoK1YcztyRe1Py-Wa0fE4oeq8F4",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f4f3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Adds `js` to <html> before paint, so scroll animations only start from their "before" state when JS runs. */
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-PK" className={`${atkinson.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="antialiased">
        <JsonLd data={[clinicJsonLd(), websiteJsonLd()]} />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
