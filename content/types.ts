/**
 * Shared types for all site content.
 *
 * Rules:
 * - Components never hardcode copy; they read from /content.
 * - `TODO_CLIENT` marks facts the clinic must supply or confirm. Never replace one with a guess.
 * - `verbatim` copy is exactly as published on the old site (typos included). Edited or new copy
 *   lives in separate fields with status "draft" until the clinic approves it.
 */

export const TODO_CLIENT = "TODO_CLIENT" as const;
export type TodoClient = typeof TODO_CLIENT;

/** A value that is either known or awaiting the client. */
export type Maybe<T> = T | TodoClient;

export type CopyStatus =
  /** Exactly as published on urbanphysio.pk (captured 2026-12-22). */
  | "verbatim"
  /** Written or edited by us; must be approved by the clinic before launch. */
  | "draft"
  /** Approved by the clinic. */
  | "approved";

export interface Sourced {
  /** Page on the old site the copy or fact was taken from. */
  source: string;
}

export interface ConflictNote {
  /** Two or more published sources disagree; the client must choose. */
  conflict: string;
}

export interface OpeningHours {
  days: string;
  opens: string;
  closes: string;
}

export interface ImageAsset extends Sourced {
  url: string;
  width: number;
  height: number;
  /** What the image actually shows, written by us during the audit. */
  description: string;
  verdict: "use" | "use-with-caution" | "do-not-use";
  reason: string;
}

export interface Review {
  author: string;
  /** Star rating shown in the old site's Trustindex widget (Google source). */
  stars: 1 | 2 | 3 | 4 | 5;
  /** Verbatim review text. Never edit; at most trim to a full sentence with an ellipsis. */
  text: string;
  platform: "Google";
  capturedFrom: string;
  /** Review dates were not exposed by the widget. */
  date: Maybe<string>;
}

export interface ServiceOption {
  /** Stable id used by the form, the body map and service pages. */
  id: string;
  /** Label exactly as on the old appointment form. */
  label: string;
}
