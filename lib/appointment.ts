import { z } from "zod";
import { serviceOptions } from "@/content/services";
import { formCopy } from "@/content/copy/pages";

const e = formCopy.errors;
const serviceIds = serviceOptions.map((s) => s.id) as [string, ...string[]];

/** Same fields as the old site's form (content/appointment-form.ts). */
export const appointmentSchema = z.object({
  firstName: z.string().trim().min(1, { error: e.firstName }).max(60, { error: e.firstName }),
  lastName: z.string().trim().min(1, { error: e.lastName }).max(60, { error: e.lastName }),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{8,17}$/, { error: e.phone })
    .refine((v) => v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 15, { error: e.phone }),
  email: z.string().trim().pipe(z.email({ error: e.email })),
  service: z.enum(serviceIds, { error: e.service }),
  gender: z.enum(["male", "female"], { error: e.gender }),
  message: z.string().trim().max(1000, { error: e.message }).optional().default(""),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type { AppointmentState, FieldName } from "./appointment-state";

/** Compile-time check that the client-side field list matches the schema. */
type _SameFields = [keyof AppointmentInput] extends [import("./appointment-state").FieldName]
  ? [import("./appointment-state").FieldName] extends [keyof AppointmentInput] ? true : never
  : never;
export const _fieldsMatch: _SameFields = true;
