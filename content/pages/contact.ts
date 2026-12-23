/**
 * Old contact page copy, VERBATIM. Source: https://urbanphysio.pk/contact-us/ (captured 2026-12-22).
 * This path is kept exactly in the new site. Address, hours, phone and email live in content/site.ts.
 */
export const contactOld = {
  status: "verbatim",
  source: "https://urbanphysio.pk/contact-us/",
  path: "/contact-us/",

  meta: {
    title: "Contact Us - Urban Physio",
    /** The old description was the page text run together; not worth keeping. */
    description:
      "Get in touch Contact us What Are You Waiting For... Make an appointment Whether you're recovering from surgery, injury, or chronic pain we're here to restore your strength and confidence. ...",
  },

  eyebrow: "Get in touch",
  heading: "Contact us",
  subEyebrow: "What Are You Waiting For...",
  subHeading: "Make an appointment",
  body: "Whether you're recovering from surgery, injury, or chronic pain we're here to restore your strength and confidence.",

  labels: {
    location: "Our location",
    hours: "Opening Hours",
    contact: "Contact",
  },

  /** Old form heading. "Free quote" implies free pricing advice; confirm before reusing. */
  formHeading: "Get a free quote",
} as const;

/** Copy from the old pediatric flyer image (Picture15.jpg), verbatim. */
export const pediatricFlyer = {
  status: "verbatim",
  source: "https://urbanphysio.pk/wp-content/uploads/2025/04/Picture15.jpg",
  heading: "PEADIATRIC PHYSIOTHERAPY SERVICES",
  body: "Urbanphysiotherapy and rehabilitation clinic is dedicated to helping you reclaim your vitality, one movement at a time.",
} as const;
