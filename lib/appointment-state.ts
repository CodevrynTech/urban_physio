/** Client-safe form state (no zod import, so the validator never ships to the browser). */
export type FieldName = "firstName" | "lastName" | "phone" | "email" | "service" | "gender" | "message";

export type AppointmentState =
  | { status: "idle"; n: number }
  | { status: "success"; n: number }
  | {
      status: "error";
      n: number;
      message: string;
      fieldErrors?: Partial<Record<FieldName, string>>;
      values?: Partial<Record<FieldName, string>>;
    };

export const initialAppointmentState: AppointmentState = { status: "idle", n: 0 };
