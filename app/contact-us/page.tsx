import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AppointmentForm } from "@/components/AppointmentForm";
import { MapFacade } from "@/components/MapFacade";
import { addressDisplay, contactPage as p, home, hoursDisplay } from "@/content/copy/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ ...p.meta, path: "/contact-us/" });

export default function ContactPage() {
  const rows = [
    { label: p.labels.phone, body: <a href={site.phone.href} className="link-u inline-flex min-h-11 items-center text-[1.375rem] font-bold text-navy">{site.phone.display}</a> },
    { label: p.labels.email, body: <a href={`mailto:${site.email}`} className="link-u inline-flex min-h-11 items-center break-all text-navy">{site.email}</a> },
    {
      label: p.labels.address,
      body: (
        <>
          <address className="not-italic">{addressDisplay.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <a href={addressDisplay.directionsHref} target="_blank" rel="noopener" className="link-u mt-2 inline-flex min-h-11 items-center font-bold text-navy">
            {addressDisplay.directionsLabel}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </>
      ),
    },
    {
      label: p.labels.hours,
      body: (
        <p>
          {hoursDisplay.lines.map((h) => <span key={h.days} className="block">{h.days}<br />{h.time}</span>)}
          <span className="mt-1 block text-ink-soft">{hoursDisplay.note}</span>
        </p>
      ),
    },
  ];

  return (
    <>
      <PageHeader crumbs={[{ name: "Contact", path: "/contact-us/" }]} title={p.title} lead={p.lead} />

      <section aria-label={p.detailsLabel} className="border-t border-ink/15">
        <div className="shell section-y grid-12 gap-y-12">
          <dl className="col-span-4 md:col-span-8 lg:col-span-5">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="t-label pt-1 text-ink-soft">{r.label}</dt>
                <dd>{r.body}</dd>
              </div>
            ))}
          </dl>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <MapFacade tone="light" />
          </div>
        </div>
      </section>

      <section id="appointment" aria-labelledby="appointment-title" className="bg-paper" data-hide-mobile-bar>
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="appointment-title" className="t-h2 text-navy">{home.appointment.title}</h2>
            <p className="t-lead mt-6 max-w-[30ch] text-ink-soft">{home.appointment.lead}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <AppointmentForm idPrefix="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
