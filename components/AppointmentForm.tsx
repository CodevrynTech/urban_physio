"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { requestAppointment } from "@/app/actions";
import { initialAppointmentState, type FieldName } from "@/lib/appointment-state";
import { appointmentForm } from "@/content/appointment-form";
import { formCopy } from "@/content/copy/pages";

const inputCls =
  "block w-full rounded-[2px] border border-ink/30 bg-paper px-4 py-3 text-[1rem] leading-6 text-ink placeholder:text-ink-soft/70 transition-colors hover:border-ink/60 focus:border-blue focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue aria-invalid:border-[#b42318]";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between gap-3 text-[0.9375rem] font-bold">
      {children}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.9375rem] font-normal text-[#b42318]">
      {message}
    </p>
  );
}

export function AppointmentForm({ idPrefix = "appt" }: { idPrefix?: string }) {
  const [state, action, pending] = useActionState(requestAppointment, initialAppointmentState);
  /** Render time for the minimum-fill-time bot check; written straight to the hidden input. */
  const startedRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, [state.n]);
  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="border-t-2 border-spine-deep pt-8" role="status">
        <h3 ref={successRef} tabIndex={-1} className="t-h2 outline-none">{formCopy.success.title}</h3>
        <p className="t-lead mt-4 max-w-[34ch] text-ink-soft">{formCopy.success.body}</p>
        <button type="button" className="btn btn-ghost mt-8 text-navy" onClick={() => window.location.reload()}>
          {formCopy.success.again}
        </button>
      </div>
    );
  }

  const fe = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};
  const id = (f: FieldName) => `${idPrefix}-${f}`;
  const err = (f: FieldName) => (fe[f] ? `${id(f)}-error` : undefined);
  const fields = appointmentForm.fields;
  const byName = <N extends (typeof fields)[number]["name"]>(n: N) => fields.find((f) => f.name === n)! as Extract<(typeof fields)[number], { name: N }>;

  const text = (f: "firstName" | "lastName" | "phone" | "email") => {
    const def = byName(f);
    return (
      <div>
        <FieldLabel htmlFor={id(f)}>{def.label}</FieldLabel>
        <input
          id={id(f)}
          name={f}
          type={def.type}
          inputMode={def.inputMode}
          autoComplete={def.autoComplete}
          required
          defaultValue={v[f]}
          aria-invalid={fe[f] ? true : undefined}
          aria-describedby={err(f)}
          className={inputCls}
          {...(f === "phone" ? { placeholder: "0300 1234567" } : {})}
        />
        <FieldError id={`${id(f)}-error`} message={fe[f]} />
      </div>
    );
  };

  const service = byName("service");
  const gender = byName("gender");
  const message = byName("message");

  return (
    <form key={state.n} action={action} noValidate className="space-y-6">
      {state.status === "error" && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border-l-2 border-[#b42318] bg-paper px-4 py-3 outline-none">
          <p className="font-bold text-[#b42318]">{state.message}</p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {text("firstName")}
        {text("lastName")}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {text("phone")}
        {text("email")}
      </div>

      <div>
        <FieldLabel htmlFor={id("service")}>{service.label}</FieldLabel>
        <div className="relative">
          <select
            id={id("service")}
            name="service"
            required
            defaultValue={v.service ?? ""}
            aria-invalid={fe.service ? true : undefined}
            aria-describedby={err("service")}
            className={`${inputCls} appearance-none pr-12`}
          >
            <option value="" disabled>{formCopy.servicePlaceholder}</option>
            {service.options.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          <svg aria-hidden viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 h-2 w-3 -translate-y-1/2 text-ink-soft">
            <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        <FieldError id={`${id("service")}-error`} message={fe.service} />
      </div>

      <fieldset aria-describedby={err("gender")}>
        <legend className="mb-2 text-[0.9375rem] font-bold">{gender.label}</legend>
        <div className="grid grid-cols-2 gap-3">
          {gender.options.map((o) => (
            <label key={o.id} className="flex min-h-12 cursor-pointer items-center gap-3 border border-ink/30 bg-paper px-4 has-checked:border-navy has-checked:bg-navy has-checked:text-porcelain has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue">
              <input type="radio" name="gender" value={o.id} required defaultChecked={v.gender === o.id} className="h-4 w-4 accent-spine" />
              {o.label}
            </label>
          ))}
        </div>
        <FieldError id={`${id("gender")}-error`} message={fe.gender} />
      </fieldset>

      <div>
        <FieldLabel htmlFor={id("message")}>
          {message.label}
          <span className="t-label font-normal text-ink-soft">{formCopy.optional}</span>
        </FieldLabel>
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          maxLength={1000}
          defaultValue={v.message}
          aria-invalid={fe.message ? true : undefined}
          aria-describedby={err("message")}
          className={`${inputCls} resize-y`}
        />
        <FieldError id={`${id("message")}-error`} message={fe.message} />
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-70 sm:w-auto sm:min-w-56">
          {pending ? formCopy.submitting : formCopy.submit}
        </button>
        <p className="text-[0.9375rem] text-ink-soft">
          {formCopy.privacy}{" "}
          <Link href="/privacy-policy/" className="link-u">{formCopy.privacyLink}</Link>
        </p>
      </div>
    </form>
  );
}
