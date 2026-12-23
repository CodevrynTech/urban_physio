import { site } from "@/content/site";

/**
 * JSON-LD builders. Only verified, published facts:
 * - No openingHours (published sources conflict: TODO_CLIENT).
 * - No AggregateRating / Review (self-serving review markup is not allowed).
 * - No geo (unknown).
 */
export const BUSINESS_ID = `${site.url}/#clinic`;

export function clinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "Physiotherapy"],
    "@id": BUSINESS_ID,
    name: site.name.display,
    alternateName: site.name.short,
    url: `${site.url}/`,
    telephone: site.phone.e164,
    email: site.email,
    image: `${site.url}/og.png`,
    logo: `${site.url}/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "94-D, Nishter Colony, Lahore–Kasur Road",
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: { "@type": "City", name: "Lahore" },
    medicalSpecialty: ["Physiotherapy", "Musculoskeletal", "Neurologic", "Pediatric", "Geriatric"],
    availableService: [
      { "@type": "MedicalTherapy", name: "Physiotherapy" },
      { "@type": "MedicalTherapy", name: "Chiropractic treatment" },
      { "@type": "MedicalTherapy", name: "Rehabilitation" },
    ],
    sameAs: [site.social.facebook, site.social.instagram, site.social.linkedin],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name.short,
    url: `${site.url}/`,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en-PK",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function servicePageJsonLd(opts: { name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: `${site.url}${opts.path}`,
    name: opts.name,
    description: opts.description,
    about: { "@type": "MedicalTherapy", name: opts.name },
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en-PK",
  };
}
