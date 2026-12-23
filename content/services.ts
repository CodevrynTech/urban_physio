import { TODO_CLIENT, type Maybe, type ServiceOption } from "./types";

/**
 * Every service and condition the old site names, with where it was found.
 * Nothing is added here that the clinic has not published.
 */

/**
 * The 11 options of the old appointment form ("Service Require"), in their original order.
 * This is the most complete published service list and is the backbone of the new services index.
 * Source: https://urbanphysio.pk/ and https://urbanphysio.pk/contact-us/
 */
export const serviceOptions = [
  { id: "physiotherapy-pain-management", label: "Physiotherapy & Pain Management" },
  { id: "chiropractic", label: "Chiropractic Treatments" },
  { id: "acupuncture", label: "Acupuncture" },
  { id: "pediatric-rehabilitation", label: "Pediatric Rehabilitation" },
  { id: "geriatric-rehabilitation", label: "Geriatric Rehabilitation" },
  { id: "electrotherapy", label: "Electrotherapy" },
  { id: "posture-correction", label: "Posture Correction Training" },
  { id: "neurological-rehabilitation", label: "Neurological Rehabilitation" },
  { id: "joint-replacement-rehabilitation", label: "Joint Replacement Rehabilitation" },
  { id: "sports-injury-rehabilitation", label: "Sports Injury Rehabilitation" },
  { id: "home-care-physiotherapy", label: "Home Care Physiotherapy Services" },
] as const satisfies readonly ServiceOption[];

export type ServiceId = (typeof serviceOptions)[number]["id"];

/**
 * Service groups from the old home page "Best Say For Urban Physio" block (also its share-tweet text).
 * Verbatim: "Urban Physiotherapy Clinic specializes in non-invasive treatments for injury recovery,
 * pain relief, and movement enhancement. Our comprehensive services cover:"
 */
export const serviceSummary = {
  intro:
    "Urban Physiotherapy Clinic specializes in non-invasive treatments for injury recovery, pain relief, and movement enhancement. Our comprehensive services cover:",
  groups: [
    "Post-Surgical Rehabilitation",
    "Musculoskeletal Therapy",
    "Neurological Physiotherapy",
    "Pediatric & Geriatric Physiotherapy",
  ],
  source: "https://urbanphysio.pk/",
} as const;

/** Hero rotating words, old home page: "The Best [Pain Management | Physiotherapy | Chiropractic | Rehabilitation] Center In Lahore". */
export const heroDisciplines = ["Pain Management", "Physiotherapy", "Chiropractic", "Rehabilitation"] as const;

/**
 * Conditions the clinic advertises. Collected from the text baked into the old service images
 * (Picture1–12.jpg) and the chiropractic page list. Used for the "Where does it hurt?" body map.
 * Body-map regions follow the brief: neck, shoulder, back, hip, knee, ankle.
 */
export type BodyRegion = "neck" | "shoulder" | "elbow" | "wrist" | "back" | "hip" | "knee" | "ankle" | "head" | "nervous-system";

export interface Condition {
  id: string;
  /** Label as published (image text or page copy), spelling normalised only where noted. */
  label: string;
  region: BodyRegion;
  source: string;
  /** Services that plausibly apply. A DRAFT mapping for the clinic to confirm. */
  relatedServices: ServiceId[];
  mappingStatus: "draft";
}

const img = (n: number) => `https://urbanphysio.pk/wp-content/uploads/2025/04/Picture${n}.jpg`;
const chiro = "https://urbanphysio.pk/chiropractic-treatment-in-lahore/";

export const conditions: Condition[] = [
  { id: "neck-pain", label: "Neck Pain", region: "neck", source: img(3), relatedServices: ["physiotherapy-pain-management", "chiropractic", "posture-correction"], mappingStatus: "draft" },
  { id: "cervical-radiculopathy", label: "Cervical Radiculopathy", region: "neck", source: img(7), relatedServices: ["physiotherapy-pain-management", "chiropractic"], mappingStatus: "draft" },
  { id: "shoulder-pain", label: "Shoulder Pain", region: "shoulder", source: img(2), relatedServices: ["physiotherapy-pain-management", "sports-injury-rehabilitation"], mappingStatus: "draft" },
  { id: "elbow-pain", label: "Elbow Pain", region: "elbow", source: img(11), relatedServices: ["physiotherapy-pain-management", "sports-injury-rehabilitation"], mappingStatus: "draft" },
  { id: "wrist-pain", label: "Wrist Pain", region: "wrist", source: img(5), relatedServices: ["physiotherapy-pain-management"], mappingStatus: "draft" },
  { id: "back-pain", label: "Back Pain", region: "back", source: img(1), relatedServices: ["physiotherapy-pain-management", "chiropractic", "posture-correction"], mappingStatus: "draft" },
  { id: "sciatica", label: "Sciatica", region: "back", source: img(4), relatedServices: ["physiotherapy-pain-management", "chiropractic"], mappingStatus: "draft" },
  { id: "stiffness", label: "Stiffness", region: "back", source: chiro, relatedServices: ["chiropractic", "physiotherapy-pain-management"], mappingStatus: "draft" },
  { id: "hip-pain", label: "Hip Pain", region: "hip", source: img(10), relatedServices: ["physiotherapy-pain-management", "joint-replacement-rehabilitation"], mappingStatus: "draft" },
  { id: "knee-pain", label: "Knee Pain", region: "knee", source: img(8), relatedServices: ["physiotherapy-pain-management", "sports-injury-rehabilitation", "joint-replacement-rehabilitation"], mappingStatus: "draft" },
  { id: "ankle-pain", label: "Ankle Pain", region: "ankle", source: img(9), relatedServices: ["physiotherapy-pain-management", "sports-injury-rehabilitation"], mappingStatus: "draft" },
  { id: "headache", label: "Headache", region: "head", source: chiro, relatedServices: ["chiropractic", "physiotherapy-pain-management"], mappingStatus: "draft" },
  { id: "stroke", label: "Stroke", region: "nervous-system", source: img(12), relatedServices: ["neurological-rehabilitation"], mappingStatus: "draft" },
  /** Published as "Neurological Problem's"; apostrophe removed. */
  { id: "neurological-problems", label: "Neurological Problems", region: "nervous-system", source: img(6), relatedServices: ["neurological-rehabilitation"], mappingStatus: "draft" },
];

/** Equipment shown in real clinic photos (slider.jpg). Only list what is visible. */
export const equipmentSeen = [
  { label: "Short Wave Diathermy (CDB-1 SWD)", source: "https://urbanphysio.pk/wp-content/uploads/2025/04/slider.jpg" },
] as const;

/** Per-service facts the clinic must supply before each service page can go beyond a draft. */
export const serviceTodo: Record<ServiceId, { sessionLength: Maybe<string>; price: Maybe<string>; offeredAtHome: Maybe<boolean> }> =
  Object.fromEntries(
    serviceOptions.map((s) => [s.id, { sessionLength: TODO_CLIENT, price: TODO_CLIENT, offeredAtHome: TODO_CLIENT }]),
  ) as Record<ServiceId, { sessionLength: Maybe<string>; price: Maybe<string>; offeredAtHome: Maybe<boolean> }>;
