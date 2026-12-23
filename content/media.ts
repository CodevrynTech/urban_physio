import type { ImageAsset } from "./types";

/**
 * Every image in the old WordPress media library (30 files), reviewed one by one on 2026-12-22.
 * Base: https://urbanphysio.pk/wp-content/uploads/2025/04/
 *
 * Summary: only 3 images are genuine clinic photography, all phone-quality. The 12 service banners are
 * stock 3D anatomy renders with text and the phone number baked in (not reusable: they break the
 * brief's "no anatomy imagery" rule, can't be translated or resized, and the text isn't accessible).
 */
const u = (f: string) => `https://urbanphysio.pk/wp-content/uploads/2025/04/${f}`;
const lib = "WordPress media library";

export const media: ImageAsset[] = [
  // ── Genuine clinic photography ─────────────────────────────────────────────
  { url: u("slider1.jpg"), width: 1438, height: 743, source: "https://urbanphysio.pk/ (hero)", verdict: "use-with-caution",
    description: "Real treatment room: an older male therapist supervises a young patient doing a quadruped leg-raise on a treatment couch. Lattice wall, clinic sign in background.",
    reason: "Genuine and on-message, but phone-quality, over-sharpened, uneven light. The patient looks like a minor: written guardian consent is needed before reuse. Usable small or as a placeholder until the new shoot." },
  { url: u("slider2.jpg"), width: 619, height: 611, source: "Open Graph image of the old home page", verdict: "do-not-use",
    description: "Collage: logo, a shelf of anatomical models and skeleton, plus 8 small real treatment photos (patients visible). A clinic sign seems to read 'Dr. Muhammad Abbas / Dr. Gulzar Ahmad – Physical Therapy and Chiropractic Services'.",
    reason: "Too small (619 px) and a collage. Patients identifiable without known consent. Useful only as evidence for the shot list and staff names." },
  { url: u("slider.jpg"), width: 1310, height: 1094, source: lib, verdict: "do-not-use",
    description: "Collage: a therapist operating a Short Wave Diathermy unit (CDB-1 SWD), a knee diagram and electrode pads.",
    reason: "Collage with a diagram and baked-in text. Confirms the equipment; reshoot the device alone." },
  { url: u("ubran.jpg"), width: 467, height: 464, source: lib, verdict: "do-not-use",
    description: "Head-and-shoulders portrait of a young man in a checked shirt on a white background. Not named anywhere.",
    reason: "Identity unknown, too small, cut-out background. Ask the client who this is (team member?)." },
  { url: u("Picture15.jpg"), width: 624, height: 624, source: lib, verdict: "do-not-use",
    description: "Social-media flyer 'Peadiatric Physiotherapy Services' with an unnamed clinician portrait (middle-aged man, glasses, moustache), hours Mon–Sat 3–9:30 pm, address '94-D, Urban Homes Nishter colony Lahore', QR code.",
    reason: "A flyer with baked-in text. Holds useful facts (hours, address variant), captured in content/site.ts. Ask who the clinician is." },

  // ── Brand ─────────────────────────────────────────────────────────────────
  { url: u("Picture1.png"), width: 624, height: 230, source: "Header and footer logo", verdict: "use-with-caution",
    description: "Logo: human silhouette with a coloured spine inside a diamond, 'URBAN PHYSIO' wordmark, script tagline 'We'll help you get healthy'.",
    reason: "Only a 624 px raster exists. Ask for the original vector (AI/SVG/PDF). The mark sits well with the spine concept." },
  { url: u("cropped-Picture1.webp"), width: 512, height: 512, source: "Site icon", verdict: "do-not-use", description: "Cropped logo mark used as favicon.", reason: "Rebuild the favicon from the vector logo." },
  { url: u("1696413826540-e1744699725668.jpeg"), width: 200, height: 90, source: "Organization schema logo", verdict: "do-not-use", description: "Tiny 200×90 logo.", reason: "Too small." },

  // ── Service banners (stock anatomy renders + baked-in text) ──────────────────
  ...[
    ["Picture1.jpg", "BACK PAIN"], ["Picture2.jpg", "SHOULDER PAIN"], ["Picture3.jpg", "NECK PAIN"], ["Picture4.jpg", "Sciatica"],
    ["Picture5.jpg", "WRIST PAIN"], ["Picture6.jpg", "Neurological Problem's"], ["Picture7.jpg", "Cervical Radiculopathy"],
    ["Picture8.jpg", "KNEE PAIN"], ["Picture9.jpg", "ANKLE PAIN"], ["Picture10.jpg", "HIP PAIN"], ["Picture11.jpg", "ELBOW PAIN"], ["Picture12.jpg", "STROKE"],
  ].map(([f, label]): ImageAsset => ({
    url: u(f), width: 1430, height: 804, source: "Home 'Our Services' gallery; physio and chiro sidebars", verdict: "do-not-use",
    description: `Stock 3D anatomy render (or stock photo) with logo, the words "${label}", "Contact Us" and the phone number baked in.`,
    reason: "Stock/3D anatomy imagery with baked-in text. The condition name is kept in content/services.ts.",
  })),
  { url: u("Picture13.jpg"), width: 1430, height: 721, source: lib, verdict: "do-not-use", description: "'Chiropractic Treatment' banner: stock photos of spinal manipulation and a spine model.", reason: "Stock collage with text." },
  { url: u("Picture13-1.webp"), width: 1430, height: 721, source: "Chiropractic page header", verdict: "do-not-use", description: "Same as Picture13.jpg.", reason: "Stock collage with text." },
  { url: u("Picture14.jpg"), width: 1430, height: 787, source: "Physiotherapy page header", verdict: "do-not-use", description: "'PHYSIO THERAPY' banner: stock 3D anatomy renders.", reason: "Stock anatomy with text." },
  { url: u("Picture14-1.webp"), width: 1430, height: 787, source: lib, verdict: "do-not-use", description: "Same as Picture14.jpg.", reason: "Stock anatomy with text." },
  { url: u("Physiotherapy.jpg"), width: 960, height: 360, source: lib, verdict: "do-not-use", description: "Stock blue X-ray render of neck and shoulders.", reason: "Stock anatomy." },

  // ── Unrelated stock / theme leftovers ───────────────────────────────────────
  { url: u("pexels-photo-63572-63572.jpg"), width: 2310, height: 1536, source: lib, verdict: "do-not-use", description: "Pexels stock: hand holding a smartphone at night.", reason: "Unrelated stock." },
  { url: u("Post-4.webp"), width: 900, height: 600, source: lib, verdict: "do-not-use", description: "Stock: woman with headphones studying at a laptop.", reason: "Unrelated theme demo image." },
  { url: u("bg-04-free-img.jpg"), width: 1920, height: 365, source: lib, verdict: "do-not-use", description: "Stock: hands over a printed chart.", reason: "Unrelated theme demo image." },
  { url: u("pic-7.webp"), width: 1800, height: 262, source: lib, verdict: "do-not-use", description: "Stock: 'E-LEARNING' laptop banner.", reason: "Unrelated theme demo image." },
  { url: "https://urbanphysio.pk/wp-content/uploads/elementor/screenshots/Elementor-post-screenshot_10_2025-04-27-05-57-30_5f74238d.png", width: 1200, height: 143, source: lib, verdict: "do-not-use", description: "Screenshot of the old site header.", reason: "Builder artefact." },
];
