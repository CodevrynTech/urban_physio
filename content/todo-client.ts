/**
 * Everything the clinic must supply or confirm. Grouped by what blocks what.
 * `blocks` names the part of the site that can't be finished (or must show a placeholder) without it.
 */
export interface ClientTodo {
  id: string;
  question: string;
  why: string;
  blocks: string;
  priority: "launch-blocker" | "important" | "nice-to-have";
}

export const clientTodos: ClientTodo[] = [
  // ── Conflicts in published facts ─────────────────────────────────────────
  { id: "hours", priority: "launch-blocker", blocks: "Footer, contact page, JSON-LD openingHours",
    question: "What are the real opening hours? Contact page: 7 days, 3:00–9:30 pm. Flyer: Mon–Sat, 3:00–9:30 pm. Home page: '24/7 Availability – Just Call Us'. Any morning hours, holiday or Ramadan hours?",
    why: "Three published versions disagree; wrong hours in search results send patients to a closed door." },
  { id: "address", priority: "launch-blocker", blocks: "NAP, map, JSON-LD address",
    question: "Exact postal address and postcode. Is it '94-D, Urban Homes, Nishter Colony, 18 km Lahore–Kasur Road, Lahore'? A nearby landmark for directions?",
    why: "Three versions are published; NAP must match the Google listing exactly." },
  { id: "247", priority: "launch-blocker", blocks: "Why-choose-us section",
    question: "Is the phone answered 24/7? If not, we remove the claim.", why: "Conflicts with opening hours." },

  // ── Google & contact ───────────────────────────────────────────────────
  { id: "google-place", priority: "launch-blocker", blocks: "Proof strip, map embed, review link",
    question: "Google Maps link to the clinic's listing (or Place ID), and confirm current star rating and review count (old widget: 266 reviews, rating not shown).",
    why: "The old link goes to a Google Search panel, not Maps. We show only figures we can link to." },
  { id: "whatsapp", priority: "important", blocks: "WhatsApp button",
    question: "Is 0300-3460900 on WhatsApp, and is it monitored? Should WhatsApp bookings be encouraged?", why: "Old copy says 'Call Now\\ WhatsApp' but there is no WhatsApp link." },
  { id: "form-inbox", priority: "launch-blocker", blocks: "Appointment form",
    question: "Which inbox receives appointment requests (info@urbanphysio.pk?), who replies, and how fast? Can we say 'we'll call you back within X hours'?",
    why: "Needed for the success message and the Resend setup." },
  { id: "form-email-required", priority: "important", blocks: "Appointment form",
    question: "Can email become optional (phone required only)?", why: "Many patients book by phone; a required email loses bookings." },
  { id: "form-gender", priority: "important", blocks: "Appointment form",
    question: "Why does the form ask for gender? Is it to offer a female/male therapist? If so we'll word it that way ('Preferred therapist: female / male / no preference').",
    why: "Asking for health-adjacent personal data needs a clear purpose." },
  { id: "domain-dns", priority: "launch-blocker", blocks: "Email sending",
    question: "Who manages the urbanphysio.pk DNS? We need to add Resend's SPF/DKIM records.", why: "So form emails don't land in spam." },

  // ── People ─────────────────────────────────────────────────────────────
  { id: "team", priority: "important", blocks: "About section, service pages, E-E-A-T",
    question: "Full team list: names, roles, qualifications (DPT, MSPT…), registration numbers, years of practice, languages spoken, female therapist available? Who are 'Dr. Gulzar (Ahmad?)', the man in the pediatric flyer and the young man in ubran.jpg?",
    why: "Only Dr. Muhammad Abbas is named on the site, without qualifications. Medical sites need verifiable credentials." },
  { id: "abbas", priority: "important", blocks: "Chiropractic page",
    question: "Dr. Muhammad Abbas: exact qualifications and chiropractic training, and confirm '15+ years'.", why: "Published claim; we keep it only if confirmed." },

  // ── Services ───────────────────────────────────────────────────────────
  { id: "services-confirm", priority: "launch-blocker", blocks: "Services index and service pages",
    question: "Confirm all 11 services from the form are offered today, especially Acupuncture (dry needling?) and Home Care (which areas of Lahore?).", why: "We only publish services you confirm." },
  { id: "conditions-map", priority: "important", blocks: "Body map",
    question: "Approve our draft mapping of conditions (neck, shoulder, back, hip, knee, ankle…) to services.", why: "The body map links pain areas to services; it must reflect your practice." },
  { id: "first-visit", priority: "launch-blocker", blocks: "'First visit' section",
    question: "Describe a first visit step by step: booking, arrival, paperwork, assessment length, what to wear, what to bring (reports, X-rays/MRI), treatment on day one?",
    why: "The brief allows only steps the clinic confirms; the old site has none." },
  { id: "prices", priority: "nice-to-have", blocks: "Service pages, FAQ",
    question: "Do you want to publish consultation and session fees, or 'fees discussed at assessment'? Packages? Panel/insurance?", why: "Price is a top question for new patients." },
  { id: "session-length", priority: "nice-to-have", blocks: "Service pages", question: "Typical session length and number of sessions per condition.", why: "Sets expectations honestly." },
  { id: "free-quote", priority: "important", blocks: "Contact page", question: "The old contact form said 'Get a free quote'. Is the first consultation or phone advice free?", why: "We won't imply free care unless it is." },
  { id: "parking", priority: "nice-to-have", blocks: "Contact page", question: "Is there parking? Wheelchair access, ground floor, lift?", why: "Old copy mentions parking once; access matters for rehab patients." },
  { id: "equipment", priority: "nice-to-have", blocks: "Why-us section", question: "Which equipment do you have (SWD seen in photos; TENS, ultrasound, traction, shockwave, laser?)", why: "To replace vague 'state-of-the-art' with specifics." },
  { id: "faq", priority: "nice-to-have", blocks: "FAQ + FAQPage schema", question: "The 5–10 questions patients ask most on the phone, with your answers.", why: "FAQ schema is allowed only for questions shown on the page." },

  // ── Copy & claims ──────────────────────────────────────────────────────
  { id: "copy-approval", priority: "launch-blocker", blocks: "All pages",
    question: "Approve the new draft copy (Phase 4). Old copy has grammar errors and some unsupported chiropractic claims (immune system, digestion, oxygenation) that we will not repeat.", why: "Medical copy must be accurate and approved by a clinician." },
  { id: "review-consent", priority: "important", blocks: "Reviews section",
    question: "OK to show reviewers' Google display names? Can you send the full text of Waqas Khadim's review (cut off)?", why: "We use only real Google reviews, verbatim." },

  // ── Brand & photos ─────────────────────────────────────────────────────
  { id: "logo-vector", priority: "important", blocks: "Header, favicon, OG images", question: "Original logo files (AI, SVG, EPS or PDF).", why: "Only a 624 px PNG exists." },
  { id: "photos", priority: "important", blocks: "Hero, about, services", question: "Book the photo shoot (shot list in docs/phase-1-audit.md), with signed patient consent forms.", why: "Only 3 genuine clinic photos exist, all phone-quality." },
  { id: "photo-consent", priority: "launch-blocker", blocks: "Any existing photo with a patient", question: "Do you hold written consent (guardian consent for minors) for patients in slider1.jpg and slider2.jpg?", why: "Health photos of identifiable people need consent." },
  { id: "socials", priority: "nice-to-have", blocks: "Footer", question: "Confirm Facebook, Instagram, LinkedIn links are yours and active; any YouTube/TikTok?", why: "Footer links." },
  { id: "newsletter", priority: "nice-to-have", blocks: "Footer", question: "Old footer had 'Subscribe for latest news'. Do you send a newsletter? If not we drop it.", why: "No evidence it was used." },
  { id: "blog", priority: "nice-to-have", blocks: "Sitemap", question: "Do you want a blog/articles section? The old /blog/ page was empty.", why: "Only worth building if someone will write for it." },

  // ── Security (urgent, independent of the redesign) ─────────────────────
  { id: "security", priority: "launch-blocker", blocks: "Domain reputation, SEO",
    question: "The current WordPress site is compromised: 320 casino posts and a casino link on the home page. Until launch, please have your host/developer clean it, remove unknown admin users, change all passwords, and update WordPress and plugins. Do you have Google Search Console access?",
    why: "Google may flag the domain as spam or hacked, hurting the new site's rankings at launch." },
];
