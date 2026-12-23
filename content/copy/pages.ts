/**
 * NEW page copy — DRAFT for the clinic to approve.
 * Each claim is either taken from the clinic's own published copy (see content/pages/*) or is
 * neutral process/description. No cure promises, no outcome guarantees, no invented facts.
 */
import { site } from "../site";

export const nav = {
  primary: [
    { label: "Services", href: "/services/" },
    { label: "Physiotherapy", href: "/physiotherapy-best-physical-therapist-in-lahore/" },
    { label: "Chiropractic", href: "/chiropractic-treatment-in-lahore/" },
    { label: "Conditions", href: "/conditions/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact-us/" },
  ],
  book: { label: "Book appointment", href: "/contact-us/#appointment" },
  call: { label: "Call", longLabel: `Call ${site.phone.display}`, href: site.phone.href },
  menuLabel: "Menu",
  closeLabel: "Close",
  skipLink: "Skip to content",
} as const;

/** Hours shown publicly. Both published sources agree on Mon–Sat 3:00–9:30 pm; Sunday is unclear. */
export const hoursDisplay = {
  lines: [{ days: "Monday – Saturday", time: "3:00 – 9:30 pm" }],
  note: "Sunday: please call ahead.",
  short: "Mon–Sat · 3:00–9:30 pm",
  status: "draft-pending-TODO_CLIENT-hours",
} as const;

export const addressDisplay = {
  lines: ["94-D, Nishter Colony", "Lahore–Kasur Road", "Lahore, Punjab"],
  oneLine: "94-D, Nishter Colony, Lahore–Kasur Road, Lahore",
  directionsLabel: "Get directions",
  /** Uses the published map query until the clinic sends the Maps listing URL. */
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.mapQuery)}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&t=m&z=15&output=embed`,
} as const;

export const home = {
  meta: {
    title: "Physiotherapy & Chiropractic Clinic in Lahore | Urban Physio",
    description:
      "Physiotherapy, chiropractic care and rehabilitation in Lahore. Assessment, hands-on treatment and exercise plans at Urban Physiotherapy Clinic, Nishter Colony. Call 0300-3460900.",
  },
  hero: {
    kicker: "Physiotherapy & chiropractic clinic in Lahore",
    title: "Back in line.",
    lead: "We find what is pulling your body out of line, treat it with hands-on care and exercise, and show you how to keep moving well.",
    instrumentLabel: "Illustration: a spine coming into alignment as you scroll",
  },
  proof: {
    label: "At a glance",
    reviews: { value: "266", label: "reviews on Google", note: "Count as of Dec 2026", cta: "Read them on Google" },
    items: [
      { label: "Disciplines", value: "Physiotherapy · Chiropractic · Rehabilitation" },
      { label: "Location", value: "Nishter Colony, Lahore–Kasur Road" },
      { label: "Hours", value: hoursDisplay.short },
    ],
  },
  services: {
    title: "Our services",
    lead: "Every treatment starts with an assessment, so your plan fits your body and your goals.",
    allLink: "All services",
  },
  firstVisit: {
    title: "Your first visit",
    lead: "What happens when you come to the clinic, step by step.",
    steps: [
      { title: "Book", body: "Call us or send the form. We will contact you to confirm a time." },
      { title: "Examination", body: "Your therapist asks about your pain and history, then examines how you move." },
      { title: "Diagnosis and plan", body: "We explain what we found and agree a plan of care with you." },
      { title: "Treatment", body: "Hands-on treatment, exercise and, where useful, electrotherapy." },
      { title: "Education", body: "You leave with exercises and advice to continue at home." },
    ],
    bring: "Please bring any reports, X-rays or MRI scans you have.",
    source: "Steps follow the clinic's published process: “Examination, Evaluation, Diagnosis, plan of care and treatment strategies”, plus patient education.",
  },
  principles: {
    title: "How we work",
    aboutLink: "About the clinic",
    items: [
      "We assess you properly before any treatment.",
      "Your plan is written for your body and your goals.",
      "Hands-on care is combined with exercise.",
      "We teach you how to manage your condition at home.",
      "Physiotherapy and chiropractic care under one roof.",
      "Treatment follows evidence-based practice.",
    ],
  },
  reviews: {
    title: "What our patients say",
    note: "From Google, shown unedited.",
    cta: "Read all reviews on Google",
  },
  appointment: {
    title: "Book an appointment",
    lead: "Send a request and we will call you to confirm a time.",
    urgent: "Prefer to talk? Call",
  },
} as const;

export const physiotherapyPage = {
  meta: {
    title: "Physiotherapy in Lahore | Urban Physio",
    description:
      "Physiotherapy in Lahore for neck, back, shoulder, knee and joint pain. Examination, a personal plan of care, hands-on treatment and exercise at Urban Physiotherapy Clinic.",
  },
  kicker: "Physiotherapy & pain management",
  title: "Physiotherapy in Lahore",
  lead: "Physiotherapy helps restore movement and function after injury, illness or disability. We find the source of your pain, treat it, and give you the tools to keep moving well.",
  sections: {
    what: {
      title: "What physiotherapy is",
      body: [
        "Physiotherapy is a healthcare profession that helps people return to their work, family life and daily activities after injury, illness or disability.",
        "At Urban Physiotherapy Clinic, care follows a clear order: a proper examination and evaluation, a diagnosis, a plan of care and a treatment strategy that aims for pain-free, independent movement.",
      ],
    },
    can: {
      title: "What a physiotherapist can do for you",
      items: [
        { title: "Assess your injury risk", body: "Your therapist checks your posture and movement to find weak points and where a problem is coming from, then chooses the right exercise for them." },
        { title: "Support your recovery", body: "Your plan changes as you improve. Exercise is progressed, and techniques such as myofascial release can be added to help recovery." },
        { title: "Correct alignment and posture", body: "Stiffness in the neck or back, weakness and fatigue can be linked to posture and repetitive movement. A simple assessment pinpoints the issue and the exercises to correct it." },
        { title: "Find the right exercise for you", body: "Not every exercise suits every body. Your therapist selects and adjusts exercises for your injury and your goals." },
      ],
    },
    methods: {
      title: "Treatments we use",
      items: [
        "Manual therapy and soft-tissue mobilisation",
        "Myofascial release",
        "Therapeutic exercise",
        "Electrotherapy, including short-wave diathermy",
        "Posture correction training",
        "Advice and education for home",
      ],
    },
    conditions: { title: "Problems we commonly treat", link: "All conditions" },
    why: {
      title: "Why patients choose Urban Physio",
      items: [
        "Experienced, qualified therapists",
        "Detailed assessment before treatment",
        "A personal plan of care",
        "Latest techniques alongside therapeutic exercise",
        "Physiotherapy and chiropractic in one clinic",
      ],
    },
    related: { title: "Related services" },
  },
  photo: { shot: 3, label: "Guided exercise in the treatment room" },
  cta: { title: "Book a physiotherapy assessment.", body: "Tell us where it hurts. We will call you to confirm a time." },
} as const;

export const chiropracticPage = {
  meta: {
    title: "Chiropractic Treatment in Lahore | Urban Physio",
    description:
      "Chiropractic treatment in Lahore for back pain, neck pain, sciatica, stiffness and headache. Hands-on spinal care, exercise and posture advice at Urban Physiotherapy Clinic.",
  },
  kicker: "Chiropractic treatments",
  title: "Chiropractic treatment in Lahore",
  lead: "Chiropractic care is hands-on and non-invasive. It uses precise techniques on the spine and joints to ease pain and stiffness, alongside exercise and posture advice.",
  sections: {
    what: {
      title: "What chiropractic care is",
      body: [
        "Chiropractic treatment is a hands-on approach that uses manipulation and mobilisation of the spine and other joints to improve how the musculoskeletal system moves and functions.",
        "It looks at how stiffness or poor movement in the spine and joints can contribute to pain, including pain linked to irritated nerves, such as sciatica.",
      ],
    },
    goals: {
      title: "What we aim for",
      items: [
        { title: "Reduce pain", body: "Ease pain and muscle spasm so you can move more comfortably." },
        { title: "Restore function", body: "Help you return to everyday activities and work." },
        { title: "Teach you", body: "Show you how exercise and posture can help you stay active." },
      ],
    },
    issues: {
      title: "Common problems we treat",
      intro: "Including pain linked to a pulled muscle, a herniated disc or a degenerative disc.",
    },
    methods: {
      title: "Treatments we use",
      items: [
        "Spinal and joint manipulation (adjustment)",
        "Mobilisation of the spine and joints",
        "Soft-tissue mobilisation",
        "Exercise and rehabilitation",
        "Posture and activity advice",
      ],
    },
    safety: {
      title: "Is it right for me?",
      body: "Manipulation is not suitable for everyone. Your clinician assesses you first, explains each technique, and uses gentler methods where needed. Tell us about any medical conditions, recent injuries or medicines.",
    },
    clinician: {
      title: "Who treats you",
      /** Published on the old chiropractic page. Qualifications: TODO_CLIENT. */
      body: "Dr. Muhammad Abbas has worked as a physical therapist and chiropractor in Lahore for more than 15 years.",
    },
    related: { title: "Related services" },
  },
  photo: { shot: 4, label: "Spinal mobilisation, close-up on hands" },
  cta: { title: "Book a chiropractic assessment.", body: "We assess first, then explain every technique before we use it." },
} as const;

export const servicesPage = {
  meta: {
    title: "Physiotherapy Services in Lahore | Urban Physio",
    description:
      "All services at Urban Physiotherapy Clinic, Lahore: physiotherapy, chiropractic, acupuncture, pediatric, geriatric, neurological, sports and joint replacement rehabilitation, and home care.",
  },
  kicker: "Services",
  title: "Physiotherapy and rehabilitation services",
  lead: "Every service begins with an assessment, so your plan fits your body, your problem and your goals.",
  cta: "Not sure which service you need? Call us and we will help you choose.",
} as const;

export const servicePageLabels = {
  about: "About this service",
  helps: "Who it can help",
  includes: "A session may include",
  conditions: "Related problems",
  other: "Other services",
  breadcrumb: "Services",
} as const;

export const conditionsPage = {
  meta: {
    title: "Conditions We Treat | Urban Physio Lahore",
    description:
      "Neck pain, back pain, sciatica, shoulder, hip, knee and ankle pain, stroke and neurological problems: conditions treated at Urban Physiotherapy Clinic, Lahore.",
  },
  kicker: "Conditions",
  title: "Conditions we treat",
  lead: "Find the area that troubles you and the services that may help. This list is a guide, not a diagnosis.",
  regionNames: {
    head: "Head",
    neck: "Neck",
    shoulder: "Shoulder",
    elbow: "Elbow",
    wrist: "Wrist & hand",
    back: "Back",
    hip: "Hip",
    knee: "Knee",
    ankle: "Ankle & foot",
    "nervous-system": "Brain & nerves",
  },
  servicesLabel: "Services that may help",
  jumpLabel: "Jump to an area",
  otherTitle: "Other conditions we treat",
  otherShort: "Other conditions",
  problemsLabel: "Common problems",
  disclaimer: "This page is a guide to our services, not a diagnosis. Your therapist will assess you properly at your first visit.",
  /** DRAFT one-line descriptions of each area, for the clinic to approve. */
  regionIntro: {
    neck: "Pain and stiffness in the neck, sometimes spreading to the shoulder or arm.",
    shoulder: "Pain when lifting, reaching or lying on the shoulder.",
    back: "Low and upper back pain, stiffness, and pain that travels down the leg.",
    hip: "Pain in the hip or groin, and stiffness when walking or climbing stairs.",
    knee: "Knee pain after an injury, from wear over time, or after surgery.",
    ankle: "Sprains, and pain in the ankle and foot.",
  } as Record<string, string>,
} as const;

export const aboutPage = {
  meta: {
    title: "About Urban Physiotherapy Clinic, Lahore | Urban Physio",
    description:
      "Urban Physiotherapy Clinic in Nishter Colony, Lahore: physiotherapy, chiropractic and rehabilitation with evidence-based practice, detailed assessment and personal plans of care.",
  },
  kicker: "About",
  title: "About Urban Physiotherapy Clinic",
  lead: "We help people in Lahore restore their health, mobility and quality of life through physiotherapy, chiropractic care and rehabilitation.",
  intro: [
    "Urban Physiotherapy Clinic combines evidence-based practice with clinic equipment for effective recovery. Our work is non-invasive: we treat injury, pain and movement problems with hands-on care, exercise and education.",
    "Physiotherapy and chiropractic care happen under one roof, so your plan can draw on both.",
  ],
  approach: {
    title: "Our approach",
    items: [
      { title: "Examine", body: "A proper examination and evaluation before any treatment." },
      { title: "Plan", body: "A diagnosis and a plan of care built around you." },
      { title: "Treat", body: "Hands-on treatment, therapeutic exercise and electrotherapy where useful." },
      { title: "Teach", body: "Education so you can manage your condition and stay active." },
    ],
  },
  team: {
    title: "Clinicians",
    placeholder: "Team profile to be added",
    placeholderNote: "Name, role and qualifications — awaiting the clinic",
    /** Published on the old chiropractic page. Qualifications: TODO_CLIENT. */
    roles: { "Dr. Muhammad Abbas": "Physical therapist and chiropractor · more than 15 years in practice" } as Record<string, string>,
    portraitLabel: "Portrait",
  },
  visit: { title: "Visit us" },
  photo: { shot: 11, label: "Team group portrait" },
} as const;

export const contactPage = {
  meta: {
    title: "Contact & Book an Appointment | Urban Physio Lahore",
    description:
      "Book an appointment at Urban Physiotherapy Clinic, 94-D Nishter Colony, Lahore–Kasur Road, Lahore. Call 0300-3460900 or email info@urbanphysio.pk.",
  },
  kicker: "Contact",
  title: "Contact us",
  lead: "Whether you are recovering from surgery, injury or long-term pain, we are here to help you rebuild strength and confidence.",
  detailsLabel: "Contact details",
  labels: { phone: "Phone", email: "Email", address: "Address", hours: "Opening hours" },
  photo: { shot: 12, label: "Clinic entrance from the road" },
} as const;

export const privacyPage = {
  meta: {
    title: "Privacy Notice | Urban Physio",
    description: "How Urban Physiotherapy Clinic handles the information you send through the appointment form.",
  },
  title: "Privacy notice",
  updated: "Draft — December 2026",
  sections: [
    { title: "What we collect", body: "When you send the appointment form we receive your name, phone number, email address, the service you chose, your gender and any message you write." },
    { title: "Why we collect it", body: "Only to contact you about your appointment request. Please do not include detailed medical information in the message; you can share it with your therapist in person." },
    { title: "How it is sent and stored", body: "The form is sent to the clinic by email through our email provider, Resend. The website does not keep a copy of your request and does not record it in logs." },
    { title: "Who sees it", body: "Clinic staff who arrange appointments. We do not sell or share your details for marketing." },
    { title: "How long we keep it", body: "TODO_CLIENT: the clinic will confirm how long appointment emails are kept." },
    { title: "Your choices", body: `To ask what we hold about you or to have it deleted, email ${site.email} or call ${site.phone.display}.` },
    { title: "Maps", body: "Google Maps loads only if you choose “Show map”. Google may then set cookies under its own privacy policy." },
  ],
} as const;

export const notFoundPage = {
  meta: { title: "Page not found | Urban Physio" },
  kicker: "404",
  title: "This page is out of line.",
  lead: "The page you were looking for has moved or no longer exists.",
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: "Contact", href: "/contact-us/" },
  ],
} as const;

export const footerCopy = {
  blurb: "Physiotherapy, chiropractic care and rehabilitation in Lahore.",
  columns: { visit: "Visit", contact: "Contact", explore: "Explore", follow: "Follow" },
  privacy: { label: "Privacy notice", href: "/privacy-policy/" },
  legal: "Urban Physiotherapy Clinic, Lahore.",
  social: [
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
    { label: "LinkedIn", href: site.social.linkedin },
  ],
} as const;

export const formCopy = {
  required: "Required",
  optional: "Optional",
  servicePlaceholder: "Choose a service",
  submit: "Send request",
  submitting: "Sending…",
  privacy: "We use these details only to arrange your appointment.",
  privacyLink: "Privacy notice",
  success: {
    title: "Request sent.",
    body: "Thank you. We will call you on the number you gave to confirm a time.",
    again: "Send another request",
  },
  errors: {
    summary: "Please check the highlighted fields.",
    firstName: "Please enter your first name.",
    lastName: "Please enter your last name.",
    phone: "Please enter a phone number we can call, e.g. 0300 1234567.",
    email: "Please enter a valid email address.",
    service: "Please choose a service.",
    gender: "Please choose an option.",
    message: "Please keep your message under 1,000 characters.",
    rateLimited: "Too many requests from this connection. Please call us instead.",
    notConfigured: "Online booking is not available right now. Please call us to book.",
    sendFailed: "Sorry, your request could not be sent. Please try again or call us.",
  },
} as const;
