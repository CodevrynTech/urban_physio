import { TODO_CLIENT, type Maybe } from "./types";

/**
 * Team. The old site has no team page. Only one clinician is named in published copy.
 * Nothing here may be shown until the clinic confirms it.
 */
export interface TeamMember {
  name: string;
  role: Maybe<string>;
  qualifications: Maybe<string>;
  /** Pakistan Physiotherapy registration / council number, if the clinic wants it shown. */
  registration: Maybe<string>;
  yearsOfPractice: Maybe<string>;
  photo: Maybe<string>;
  evidence: string;
  confirmed: boolean;
}

export const team: TeamMember[] = [
  {
    name: "Dr. Muhammad Abbas",
    role: "Physical therapist and chiropractor (as published)",
    qualifications: TODO_CLIENT,
    registration: TODO_CLIENT,
    /** Published: "Working more than 15 years as a Best Physical therapist and Chiropractor in Lahore." */
    yearsOfPractice: "more than 15 years (as published, unverified)",
    photo: TODO_CLIENT,
    evidence: "https://urbanphysio.pk/chiropractic-treatment-in-lahore/",
    confirmed: false,
  },
  {
    /** Spelling unconfirmed: a Google review says "Dr gulzar"; the clinic sign in slider2.jpg appears to say "Dr. Gulzar Ahmad". */
    name: "Dr. Gulzar (full name to confirm)",
    role: TODO_CLIENT,
    qualifications: TODO_CLIENT,
    registration: TODO_CLIENT,
    yearsOfPractice: TODO_CLIENT,
    photo: TODO_CLIENT,
    evidence: "Google review by 'Islamabad Working'; clinic sign visible in slider2.jpg (low resolution)",
    confirmed: false,
  },
];

/** Two unnamed portraits exist in the media library (Picture15.jpg flyer, ubran.jpg). Ask who they are. */
export const unidentifiedPortraits = [
  "https://urbanphysio.pk/wp-content/uploads/2025/04/Picture15.jpg",
  "https://urbanphysio.pk/wp-content/uploads/2025/04/ubran.jpg",
] as const;
