import type { StaticImageData } from "next/image";
import type { BodyRegion, ServiceId } from "./services";

import heroLeg from "@/assets/photos/hero-leg-assessment.jpg";
import physioLeg from "@/assets/photos/physio-leg-treatment.jpg";
import physioShoulder from "@/assets/photos/physio-shoulder-mobilisation.jpg";
import chiroBack from "@/assets/photos/chiro-back-hands-on.jpg";
import acupuncture from "@/assets/photos/acupuncture-back.jpg";
import electro from "@/assets/photos/electrotherapy-knee.jpg";
import posture from "@/assets/photos/posture-assessment.jpg";
import neuro from "@/assets/photos/neuro-assisted-movement.jpg";
import jointRehab from "@/assets/photos/joint-rehab-leg-lift.jpg";
import sportsAnkle from "@/assets/photos/sports-ankle-band.jpg";
import neck from "@/assets/photos/neck-treatment.jpg";
import shoulder from "@/assets/photos/shoulder-taping.jpg";
import backTaping from "@/assets/photos/back-taping.jpg";
import hip from "@/assets/photos/hip-mobilisation.jpg";
import knee from "@/assets/photos/knee-hands-on.jpg";
import ankle from "@/assets/photos/ankle-foot-treatment.jpg";
import room from "@/assets/photos/treatment-room.jpg";
import exercise from "@/assets/photos/exercise-dumbbell.jpg";

/**
 * Licensed stock photography (Pexels License: free for commercial use, no attribution required).
 * These are ILLUSTRATIVE: they do not show Urban Physio's own clinic, staff or patients, and the
 * site never captions them as such. Replace each with the clinic's own photo when the shoot is done
 * (shot list: docs/phase-1-audit.md § 6). `source` is kept for the licence record.
 */
export interface Photo {
  src: StaticImageData;
  alt: string;
  source: string;
  /** CSS object-position for the crop, e.g. "50% 30%". */
  focus?: string;
}

const pexels = (id: number) => `https://www.pexels.com/photo/${id}/`;

export const photos = {
  heroLeg: { src: heroLeg, alt: "A physiotherapist guides a patient's leg raise on a treatment table in a bright room", source: pexels(5793904), focus: "55% 50%" },
  physioLeg: { src: physioLeg, alt: "A physiotherapist moves a patient's leg to test hip and knee movement", source: pexels(5793895), focus: "55% 50%" },
  physioShoulder: { src: physioShoulder, alt: "A physiotherapist positions a seated patient's arm across her chest to stretch the shoulder", source: pexels(5793889), focus: "60% 40%" },
  chiroBack: { src: chiroBack, alt: "A therapist works on the upper back and shoulder blade of a patient lying face down", source: pexels(5794021), focus: "55% 45%" },
  acupuncture: { src: acupuncture, alt: "Fine acupuncture needles placed in the upper back of a patient lying face down", source: pexels(4353249), focus: "60% 50%" },
  electro: { src: electro, alt: "Electrotherapy pads being placed above a patient's knee", source: pexels(30483052), focus: "50% 35%" },
  posture: { src: posture, alt: "A therapist checks a standing patient's posture, one hand on her head and one on her back", source: pexels(5793950), focus: "62% 40%" },
  neuro: { src: neuro, alt: "A therapist supports a seated patient through a guided arm movement", source: pexels(5793901), focus: "50% 45%" },
  jointRehab: { src: jointRehab, alt: "A physiotherapist supports a patient's straight-leg raise on a treatment table", source: pexels(5793977), focus: "50% 50%" },
  sportsAnkle: { src: sportsAnkle, alt: "A patient strengthens the ankle against a green resistance band", source: pexels(30483060), focus: "50% 40%" },
  neck: { src: neck, alt: "A therapist cradles the back of a patient's head to treat the neck", source: pexels(5794031), focus: "50% 45%" },
  shoulder: { src: shoulder, alt: "A therapist applies supportive tape to a patient's shoulder", source: pexels(5794057), focus: "50% 35%" },
  backTaping: { src: backTaping, alt: "A therapist applies supportive tape along a patient's lower back", source: pexels(5794054), focus: "50% 45%" },
  hip: { src: hip, alt: "A therapist lifts and bends a patient's leg to move the hip", source: pexels(5794025), focus: "50% 40%" },
  knee: { src: knee, alt: "A physiotherapist's hands treat the thigh and knee of a patient lying on a table", source: pexels(5793893), focus: "45% 50%" },
  ankle: { src: ankle, alt: "A physiotherapist holds and moves a patient's foot and ankle", source: pexels(5793887), focus: "40% 60%" },
  room: { src: room, alt: "A physiotherapist treats a patient on a table in a calm, sunlit treatment room", source: pexels(5793972), focus: "60% 55%" },
  exercise: { src: exercise, alt: "A physiotherapist guides a patient through a light dumbbell exercise", source: pexels(4506112), focus: "55% 45%" },
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;

/** Photo for each service. Services without a fitting photo show none rather than a misleading one. */
export const servicePhoto: Partial<Record<ServiceId, PhotoId>> = {
  "physiotherapy-pain-management": "physioLeg",
  chiropractic: "chiroBack",
  acupuncture: "acupuncture",
  electrotherapy: "electro",
  "posture-correction": "posture",
  "neurological-rehabilitation": "neuro",
  "joint-replacement-rehabilitation": "jointRehab",
  "sports-injury-rehabilitation": "sportsAnkle",
};

/** Photo for each body area on the conditions page. */
export const regionPhoto: Partial<Record<BodyRegion, PhotoId>> = {
  neck: "neck",
  shoulder: "shoulder",
  back: "backTaping",
  hip: "hip",
  knee: "knee",
  ankle: "ankle",
};
