import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Photo } from "@/components/Photo";
import { MapFacade } from "@/components/MapFacade";
import { CtaBand } from "@/components/CtaBand";
import { aboutPage as p, addressDisplay, hoursDisplay, servicesPage } from "@/content/copy/pages";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ ...p.meta, path: "/about/" });

export default function AboutPage() {
  /** Only clinicians named in the clinic's own published copy. */
  const published = team.filter((m) => m.evidence.startsWith("https://urbanphysio.pk/"));
  return (
    <>
      <PageHeader crumbs={[{ name: "About", path: "/about/" }]} title={p.title} lead={p.lead} />

      <section className="border-t border-ink/15" aria-label={p.kicker}>
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Photo id="room" ratio="3/2" sizes="(min-width: 64rem) 46vw, 100vw" preload />
          </div>
          <div className="prose-body col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8 t-lead">
            {p.intro.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach" className="on-dark bg-navy text-porcelain">
        <div className="shell section-y">
          <h2 id="approach" className="t-h2">{p.approach.title}</h2>
          <ol className="mt-12 grid border-t border-porcelain/25 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {p.approach.items.map((it, i) => (
              <li key={it.title} className="border-b border-porcelain/15 py-8 sm:pr-6 lg:border-b-0">
                <span className="t-label text-spine">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-3">{it.title}</h3>
                <p className="mt-3 text-fog">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="team">
        <div className="shell section-y">
          <h2 id="team" className="t-h2 text-navy">{p.team.title}</h2>
          <ul className="mt-12 grid gap-x-[var(--col-gap)] gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {published.map((m) => (
              <li key={m.name}>
                <PhotoPlaceholder shot={10} label={`${p.team.portraitLabel}: ${m.name}`} ratio="4/5" />
                <h3 className="t-h3 mt-5 text-navy">{m.name}</h3>
                <p className="mt-2 text-ink-soft">{p.team.roles[m.name]}</p>
              </li>
            ))}
            {[0, 1].map((i) => (
              <li key={i}>
                <PhotoPlaceholder shot={10} label={p.team.placeholder} ratio="4/5" />
                <p className="t-label mt-5 text-ink-soft">{p.team.placeholderNote}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="visit" className="bg-paper">
        <div className="shell section-y grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="visit" className="t-h2 text-navy">{p.visit.title}</h2>
            <address className="mt-8 not-italic">
              {addressDisplay.lines.map((l) => <span key={l} className="block text-[1.125rem]">{l}</span>)}
            </address>
            <p className="mt-6">
              {hoursDisplay.lines.map((h) => <span key={h.days} className="block">{h.days}, {h.time}</span>)}
              <span className="block text-ink-soft">{hoursDisplay.note}</span>
            </p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <MapFacade tone="light" />
          </div>
        </div>
      </section>

      <CtaBand title={servicesPage.cta} />
    </>
  );
}
