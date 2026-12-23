import Link from "next/link";
import type { Metadata } from "next";
import { SpineInstrument } from "@/components/SpineInstrument";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { Photo } from "@/components/Photo";
import { Reviews } from "@/components/Reviews";
import { AppointmentForm } from "@/components/AppointmentForm";
import { home, nav } from "@/content/copy/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ ...home.meta, path: "/" });

export default function HomePage() {
  const h = home;
  return (
    <>
      {/* 1 ─ Hero */}
      {/* Desktop + motion-safe only: the hero stays (CSS sticky) for 55svh while the spine aligns. */}
      <section id="hero" aria-labelledby="hero-title" className="relative">
        <div className="shell grid-12 gap-y-8 pt-8 pb-10 sm:pt-12 lg:top-[var(--header-h)] lg:min-h-[calc(100svh-var(--header-h))] lg:pt-10 lg:pb-12 motion-safe:lg:sticky">
          <div className="col-span-4 flex flex-col md:col-span-8 lg:col-span-7 lg:justify-end lg:pb-[6svh]">
            <h1 id="hero-title">
              <span className="t-label block text-blue">{h.hero.kicker}</span>
              <span className="t-display mt-5 block text-navy sm:mt-7">{h.hero.title}</span>
            </h1>
            <p className="t-lead mt-5 max-w-[34ch] text-ink-soft sm:mt-8">{h.hero.lead}</p>
            <div className="mt-6 grid grid-cols-[1fr_auto] gap-3 sm:mt-9 sm:flex">
              <Link href={nav.book.href} className="btn btn-primary">{nav.book.label}</Link>
              <a href={site.phone.href} className="btn btn-ghost text-navy">
                <span className="sm:hidden">{nav.call.label}</span>
                <span className="hidden sm:inline">{nav.call.longLabel}</span>
              </a>
            </div>
          </div>

          {/* Phone & tablet: purpose-built compact instrument, no pinning */}
          <div className="col-span-4 md:col-span-6 lg:hidden">
            <div className="rule-ticks pt-4 text-ink-soft">
              <SpineInstrument variant="compact" triggerId="hero" label={h.hero.instrumentLabel} />
            </div>
          </div>

          {/* Desktop: full instrument */}
          <div className="hidden lg:col-span-5 lg:col-start-8 lg:flex lg:items-center lg:justify-end">
            <SpineInstrument variant="full" triggerId="hero" label={h.hero.instrumentLabel} />
          </div>
        </div>
        {/* Room for the sticky hero to stay put (sticky moves within its parent's content box, so padding would not work). */}
        <div aria-hidden className="hidden h-[55svh] motion-safe:lg:block" />
      </section>

      {/* 2 ─ Proof strip */}
      <section aria-label={h.proof.label} className="border-y border-ink/15">
        <div className="shell grid-12 gap-y-6 py-8 lg:py-10">
          <a
            href={site.google.shortLink}
            target="_blank"
            rel="noopener"
            className="group col-span-4 flex items-baseline gap-4 md:col-span-3 lg:col-span-3"
          >
            <span className="text-[clamp(2.75rem,2rem+2.4vw,4.25rem)] leading-none font-bold tracking-[-0.04em] text-navy">
              {h.proof.reviews.value}
            </span>
            <span className="leading-tight">
              <span className="block font-bold">{h.proof.reviews.label}</span>
              <span className="link-u t-label mt-1 inline-block text-blue">
                {h.proof.reviews.cta}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </span>
          </a>
          <dl className="col-span-4 grid gap-x-[var(--col-gap)] gap-y-5 sm:grid-cols-3 md:col-span-5 lg:col-span-8 lg:col-start-5">
            {h.proof.items.map((it) => (
              <div key={it.label} className="border-t border-ink/15 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <dt className="t-label text-ink-soft">{it.label}</dt>
                <dd className="mt-1.5 font-normal">{it.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="sr-only">{h.proof.reviews.note}</p>
      </section>

      {/* 3 ─ Services: photo-led, two main disciplines then three groups */}
      <section id="services" aria-labelledby="services-title">
        <span id="Services" aria-hidden />
        <div className="shell section-y">
          <div className="grid-12 mb-12 gap-y-4 lg:mb-16">
            <h2 id="services-title" className="t-h2 col-span-4 text-navy md:col-span-6 lg:col-span-6">{h.services.title}</h2>
            <p className="t-lead col-span-4 text-ink-soft md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end">{h.services.lead}</p>
          </div>
          <ServiceShowcase />
        </div>
      </section>

      {/* 4 ─ First visit: photo + plain numbered steps */}
      <section id="first-visit" aria-labelledby="visit-title" className="on-dark bg-navy text-porcelain">
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 id="visit-title" className="t-h2">{h.firstVisit.title}</h2>
            <p className="t-lead mt-5 max-w-[34ch] text-fog">{h.firstVisit.lead}</p>
            <Photo id="posture" ratio="4/3" sizes="(min-width: 64rem) 38vw, 100vw" className="mt-10 lg:mt-12" />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-porcelain/20">
              {h.firstVisit.steps.map((st, i) => (
                <li key={st.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-porcelain/20 py-7 sm:grid-cols-[4rem_1fr]">
                  <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-spine text-[1.125rem] font-bold text-spine">{i + 1}</span>
                  <div>
                    <h3 className="t-h3"><span className="sr-only">Step {i + 1}: </span>{st.title}</h3>
                    <p className="mt-2 max-w-[44ch] text-fog">{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 font-bold">{h.firstVisit.bring}</p>
          </div>
        </div>
      </section>

      {/* 5 ─ How we work: photo + plain list */}
      <section id="about" aria-labelledby="principles-title">
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:order-2 lg:col-start-7">
            <Photo id="backTaping" ratio="4/3" sizes="(min-width: 64rem) 46vw, 100vw" />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:order-1 lg:col-start-1">
            <h2 id="principles-title" className="t-h2 text-navy">{h.principles.title}</h2>
            <ul className="mt-8 space-y-5">
              {h.principles.items.map((it) => (
                <li key={it} className="flex gap-4 text-[1.1875rem] leading-snug">
                  <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-spine-deep">
                    <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.14" />
                    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <Link href="/about/" className="link-u mt-10 inline-flex min-h-11 items-center font-bold text-navy">{h.principles.aboutLink}</Link>
          </div>
        </div>
      </section>

      {/* 6 ─ Reviews */}
      <section id="reviews" aria-labelledby="reviews-title" className="bg-paper">
        <div className="shell section-y">
          <h2 id="reviews-title" className="t-h2 mb-12 max-w-[16ch] text-navy lg:mb-16">{h.reviews.title}</h2>
          <Reviews />
        </div>
      </section>

      {/* 7 ─ Appointment */}
      <section id="appointment" aria-labelledby="appointment-title" data-hide-mobile-bar>
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="appointment-title" className="t-h2 text-navy">{h.appointment.title}</h2>
            <p className="t-lead mt-6 max-w-[30ch] text-ink-soft">{h.appointment.lead}</p>
            <p className="mt-8 border-t border-ink/15 pt-6">
              {h.appointment.urgent}{" "}
              <a href={site.phone.href} className="link-u font-bold text-navy">{site.phone.display}</a>
            </p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <AppointmentForm idPrefix="home" />
          </div>
        </div>
      </section>
    </>
  );
}
