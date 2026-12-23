import { TODO_CLIENT, type Maybe, type OpeningHours } from "./types";

/**
 * Clinic facts: name, address, phone (NAP), hours, links.
 * Captured from https://urbanphysio.pk/ on 2026-12-22.
 */
export const site = {
  url: "https://urbanphysio.pk",

  name: {
    /** Name used in body copy on every page. */
    display: "Urban Physiotherapy Clinic",
    /** Short brand used in the logo and page titles. */
    short: "Urban Physio",
    /** Name on the Google Business listing (resolved from https://g.co/kgs/gzSzcBX). */
    googleListing: "Urban Physiotherapy Clinic - Best Physiotherapist in Lahore",
    /** Old site's Organization schema used "Urban Physio Physio Therapy Clinic". Not reused. */
    legalName: TODO_CLIENT as Maybe<string>,
  },

  /** Logo tagline, from the logo artwork (Picture1.png). */
  tagline: "We'll help you get healthy",

  phone: {
    display: "0300-3460900",
    /** E.164, as in the old Organization schema (+923003460900). */
    e164: "+923003460900",
    href: "tel:+923003460900",
    /** The old pages say "Call Now\ WhatsApp" but never give a WhatsApp link. */
    isOnWhatsApp: TODO_CLIENT as Maybe<boolean>,
  },

  email: "info@urbanphysio.pk",

  address: {
    /** Exactly as on /contact-us/. */
    asPublished: "Urban Physiotherapy clinic, 94-D, Lahore - Kasur Rd, Nishter Colony, Lahore.",
    streetAddress: "94-D, Lahore–Kasur Road",
    locality: "Nishter Colony",
    city: "Lahore",
    region: "Punjab",
    country: "PK",
    postalCode: TODO_CLIENT as Maybe<string>,
    /**
     * Three published versions differ slightly:
     * - Contact page: "94-D, Lahore - Kasur Rd, Nishter Colony, Lahore"
     * - Map embed query: "94-D, 18km Lahore – Kasur Rd, Nishter Colony, Lahore"
     * - Pediatric flyer (Picture15.jpg): "94-D, Urban Homes Nishter colony Lahore"
     */
    conflict:
      "Confirm the exact postal address: is '94-D' in Urban Homes, and should '18 km Lahore–Kasur Road' appear?",
    /** Landmark / directions text for patients. */
    directions: TODO_CLIENT as Maybe<string>,
    geo: TODO_CLIENT as Maybe<{ lat: number; lng: number }>,
    /** Query used by the old Google Maps embed; replace with the listing's place embed once confirmed. */
    mapQuery: "Urban Physiotherapy clinic, 94-D, 18km Lahore – Kasur Rd, Nishter Colony, Lahore",
  },

  hours: {
    /** Contact page, verbatim: "Mon-Fri: 3:00pm-9:30pm / Sat-Sun: 3:00pm-9:30" */
    contactPage: [
      { days: "Mon–Fri", opens: "15:00", closes: "21:30" },
      { days: "Sat–Sun", opens: "15:00", closes: "21:30" },
    ] satisfies OpeningHours[],
    /** Pediatric flyer (Picture15.jpg): "Monday - Saturday 03:00 Pm - 09:30 Pm" (implies Sunday closed). */
    flyer: [{ days: "Mon–Sat", opens: "15:00", closes: "21:30" }] satisfies OpeningHours[],
    /** Home page "Why choose us" also claims: "24/7 Availability - Just Call Us". */
    conflict:
      "Contact page says open 7 days, the flyer says Mon–Sat, and the home page says 24/7. Which is correct? Do hours differ on public holidays or in Ramadan?",
    confirmed: TODO_CLIENT as Maybe<OpeningHours[]>,
  },

  google: {
    /** Short link used on the old site. Resolves to a Google Search knowledge panel. */
    shortLink: "https://g.co/kgs/gzSzcBX",
    knowledgeGraphId: "/g/11l5g8tsyp",
    /** Canonical Maps URL and Place ID give a better link and map embed. */
    placeId: TODO_CLIENT as Maybe<string>,
    mapsUrl: TODO_CLIENT as Maybe<string>,
    /** "Write a review" link for the footer. */
    reviewUrl: TODO_CLIENT as Maybe<string>,
    /**
     * Old site widget (Trustindex): "EXCELLENT – Based on 266 reviews".
     * The numeric average was not shown. Re-check both values on the live listing before launch,
     * and show them only as text linking to Google (no AggregateRating schema).
     */
    reviewCountSnapshot: { value: 266, capturedOn: "2026-12-22", via: "Trustindex widget on old home page" },
    ratingValue: TODO_CLIENT as Maybe<number>,
  },

  social: {
    facebook: "https://www.facebook.com/p/Urban-Physiotherapy-clinic",
    instagram: "https://www.instagram.com/urban_physiotherapy_clinic/",
    linkedin: "https://www.linkedin.com/company/urban-physiotherapy-clinic/",
    /** Linked from the old physiotherapy page ("For More – LinkedIn"). */
    linkedinPost:
      "https://www.linkedin.com/posts/urban-physiotherapy-clinic_physiotherapy-services-for-all-activity-7270862550320250880-XSXo",
  },

  /** Old meta description for the home page, verbatim. */
  defaultDescription:
    "At Urban Physiotherapy Clinic, we believe in restoring your health, mobility, and quality of life through expert-led physiotherapy and rehabilitation solutions.",

  /** Old footer: "© April 15, 2025 _ Developed By Boost Trigger". Credit to keep or drop: client's call. */
  oldFooterCredit: "Developed By Boost Trigger",

  /** Old footer had "Subscribe Us For Latest News" (email only). No sign it was ever used. */
  newsletter: {
    existedOnOldSite: true,
    keep: TODO_CLIENT as Maybe<boolean>,
  },
} as const;

export type Site = typeof site;
