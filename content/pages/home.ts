/**
 * Old home page copy, VERBATIM (typos kept). Source: https://urbanphysio.pk/ (captured 2026-12-22).
 *
 * EXCLUDED ON PURPOSE: a French online-casino paragraph and link ("Hello Casino" / "Créer un compte
 * et entrer vite..." linking to an external casino domain) injected into the "Welcome" section.
 * It is spam from a compromised site and must never be reused.
 */
export const homeOld = {
  status: "verbatim",
  source: "https://urbanphysio.pk/",

  meta: {
    title: "Urban Physio - Physio Therapy Clinic In Lahore",
    description:
      "At Urban Physiotherapy Clinic, we believe in restoring your health, mobility, and quality of life through expert-led physiotherapy and rehabilitation solutions.",
  },

  hero: {
    eyebrow: "Welcome to Urban Physiotherapy Clinic",
    /** Rendered as "The Best <rotating word> Center In Lahore". */
    headlinePattern: "The Best {discipline} Center In Lahore",
    disciplines: ["Pain Management", "Physiotherapy", "Chiropractic", "Rehabilitation"],
    cta: "Book Appointment",
  },

  welcome: {
    heading: "Welcome to urban physiotherapy",
    body: "At Urban Physiotherapy Clinic, we believe in restoring your health, mobility, and quality of life through expert-led physiotherapy and rehabilitation solutions. Recognized as one of Lahore's top physiotherapy centers, we combine evidence-based practices with advanced equipment for quicker, more effective recovery.",
    /** Short labels shown beside the welcome text. */
    labels: ["Pain Management", "Rehabilitation in Lahore", "Chiropractic", "Physiotherapy"],
  },

  /** "Our Services" was a gallery of image banners; their text is captured in content/services.ts (conditions). */
  servicesHeading: "Our Services",

  whyChooseUs: {
    heading: "Why Choose Us !",
    points: [
      "Highly Experienced & Qualified Therapists",
      "State-of-the-Art Facilities & Equipment",
      /** Conflicts with published opening hours. See content/site.ts hours.conflict. */
      "24/7 Availability - Just Call Us",
      "Personalized Treatment Plans",
      "International Standard Care",
      "Focused on Patient Education",
    ],
  },

  /** Heading verbatim; the body is content/services.ts serviceSummary. */
  summaryHeading: "Best Say For Urban Physio",

  appointment: {
    heading: "Book An Appointment to relief yourself",
    submit: "Submit Appointment",
  },

  footer: {
    blurb:
      "Recognized as one of Lahore's top physiotherapy centers, we combine evidence based practices with advanced equipment for quicker.",
    linksHeading: "Useful Links",
    links: ["Home", "About Us", "Our Services", "Reviews", "Contact Us"],
    newsletterHeading: "Subscribe Us For Latest News",
    newsletterButton: "Subscribe Us",
  },

  /** Old main navigation, in order. "About", "Our Services" and "Reviews" were home-page anchors. */
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Our Services", href: "/#Services" },
    { label: "Physiotherapy- Best Physical therapist in Lahore", href: "/physiotherapy-best-physical-therapist-in-lahore/" },
    { label: "CHIROPRACTIC TREATMENT IN LAHORE", href: "/chiropractic-treatment-in-lahore/" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact Us", href: "/contact-us/" },
  ],
} as const;
