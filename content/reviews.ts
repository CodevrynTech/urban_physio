import { TODO_CLIENT, type Review } from "./types";

/**
 * The 10 Google reviews shown in the old home page's Trustindex widget, VERBATIM.
 * Captured 2026-12-22 from https://urbanphysio.pk/.
 *
 * Rules for the new site:
 * - Never edit wording, spelling or names. Never add reviews that are not on Google.
 * - Link the section to the Google listing. Do not mark these up as Review/AggregateRating schema
 *   (Google treats a business's own reviews of itself as self-serving).
 * - Before launch, re-check each review still exists on Google and get consent if the clinic
 *   wants to show full names (Google display names are public, but the clinic should decide).
 * - Profile photos are not reused.
 */
const from = "https://urbanphysio.pk/ (Trustindex widget, Google source)";

export const reviews: Review[] = [
  { author: "Ali Ahmad", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Have a good physiotherapy clinic. Good Treatment." },
  { author: "Muhammad Abdullah", stars: 4, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "The experience is very good and the staff is so cooperative also doing their work with satisfaction and responsible. Very kind and humbly treated, they engaged my every concern with politely and answer to my every concern with logically and practically." },
  { author: "Yaseen Asim", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Excellent.Good behaviour.Patient friendly environment." },
  { author: "Qazi Usman", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Satisfied good care" },
  /** Google display name looks like an account label, not a person. Consider omitting. */
  { author: "Islamabad Working", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Dr treated very well thanks Dr gulzar." },
  /** Text appears cut off in the widget ("thanks for"). Fetch the full text from Google. */
  { author: "Waqas Khadim", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Pain free , ACL PCL INJURY RECOVERED by urban physio thanks for" },
  { author: "Mah Noor", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Very good feel after physio" },
  { author: "Rana Ali Nisar", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "Excellent experience, satisfied with the doctors and the overall environment is very comfortable. Highly recommended." },
  { author: "Jahanzaib Bajwa", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "I here today for muscle pain and it such an amazing experience and coustmer service is very good" },
  { author: "Nasia Zulfiqar", stars: 5, platform: "Google", capturedFrom: from, date: TODO_CLIENT, text: "I got treatment for my knee osteoarthritis really effective and much helped me a lot. Initial problem was unable to stair lifting but after a week of rehab much improvement in my muscles tone and walking habits.\nThanks cooperative" },
];

/** Widget summary as displayed. Re-verify on Google before showing. */
export const reviewSummaryOld = {
  label: "EXCELLENT",
  text: "Based on 266 reviews",
  capturedOn: "2026-12-22",
} as const;
