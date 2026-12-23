"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { appointmentSchema, type AppointmentState, type FieldName } from "@/lib/appointment";
import { rateLimit } from "@/lib/rate-limit";
import { formCopy } from "@/content/copy/pages";
import { serviceOptions } from "@/content/services";
import { site } from "@/content/site";

const FIELDS: FieldName[] = ["firstName", "lastName", "phone", "email", "service", "gender", "message"];
const MIN_FILL_MS = 2500;

/**
 * Appointment request → email to the clinic via Resend.
 * - Never reports success unless Resend accepted the email.
 * - Never logs patient details (only error names/codes).
 * - Honeypot + minimum fill time + per-IP rate limit.
 */
export async function requestAppointment(prev: AppointmentState, formData: FormData): Promise<AppointmentState> {
  const n = prev.n + 1;
  const e = formCopy.errors;
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")])) as Record<FieldName, string>;

  // Bots: honeypot filled or form sent impossibly fast. Treated as a failed send (never a fake success).
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("startedAt") ?? 0);
  const now = Date.now();
  if (honeypot || (startedAt > 0 && now - startedAt < MIN_FILL_MS)) {
    return { status: "error", n, message: e.sendFailed, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(ip, now).ok) {
    return { status: "error", n, message: e.rateLimited, values };
  }

  const parsed = appointmentSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<FieldName, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as FieldName;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", n, message: e.summary, fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.APPOINTMENT_TO_EMAIL;
  const from = process.env.APPOINTMENT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("appointment: email is not configured (RESEND_API_KEY / APPOINTMENT_TO_EMAIL / APPOINTMENT_FROM_EMAIL)");
    return { status: "error", n, message: e.notConfigured, values };
  }

  const d = parsed.data;
  const serviceLabel = serviceOptions.find((s) => s.id === d.service)?.label ?? d.service;
  const text = [
    `New appointment request from ${site.url}`,
    "",
    `Name:    ${d.firstName} ${d.lastName}`,
    `Phone:   ${d.phone}`,
    `Email:   ${d.email}`,
    `Service: ${serviceLabel}`,
    `Gender:  ${d.gender === "male" ? "Male" : "Female"}`,
    "",
    "Message:",
    d.message || "(none)",
    "",
    "Please call the patient to confirm a time.",
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      replyTo: d.email,
      subject: `Appointment request: ${serviceLabel}`,
      text,
    });
    if (error) {
      console.error("appointment: Resend rejected the email", error.name);
      return { status: "error", n, message: e.sendFailed, values };
    }
  } catch (err) {
    console.error("appointment: send threw", err instanceof Error ? err.name : "unknown");
    return { status: "error", n, message: e.sendFailed, values };
  }

  return { status: "success", n };
}
