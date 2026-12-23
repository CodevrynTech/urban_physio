import { serviceOptions } from "./services";

/**
 * Appointment form: the same fields as the old Elementor form on / and /contact-us/.
 * Old field names: form_fields[fname|lname|tel|email|service|field_832566d|message].
 * Old submissions went to info@urbanphysio.pk (mailto subject "New Inquiry From Web Form").
 *
 * Old labels kept as `oldLabel` for the record (including the "Firt Name" typo); new labels are drafts.
 */
export const appointmentForm = {
  fields: [
    { name: "firstName", oldLabel: "Firt Name", label: "First name", type: "text", required: true, autoComplete: "given-name", inputMode: "text" },
    { name: "lastName", oldLabel: "Last Name", label: "Last name", type: "text", required: true, autoComplete: "family-name", inputMode: "text" },
    { name: "phone", oldLabel: "Phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", inputMode: "tel" },
    /** Required on the old form. Many patients in Pakistan book by phone only; ask the client whether email may become optional. */
    { name: "email", oldLabel: "Email", label: "Email", type: "email", required: true, autoComplete: "email", inputMode: "email" },
    { name: "service", oldLabel: "Service Require", label: "Service", type: "select", required: true, options: serviceOptions },
    /**
     * Required radio on the old form (Male / Female). Likely used to assign a same-gender therapist.
     * Ask the client why it is collected; if kept, label it for that purpose.
     */
    { name: "gender", oldLabel: "Gender", label: "Gender", type: "radio", required: true, options: [{ id: "male", label: "Male" }, { id: "female", label: "Female" }] },
    { name: "message", oldLabel: "Message", label: "Message", type: "textarea", required: false },
  ],
  oldHeading: "Book An Appointment to relief yourself",
  oldSubmit: "Submit Appointment",
  /** Where notifications are sent. Confirm the inbox is monitored. */
  recipient: "info@urbanphysio.pk",
} as const;
