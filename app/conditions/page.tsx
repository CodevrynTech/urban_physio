import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/CtaBand";
import { conditions, type BodyRegion, type ServiceId } from "@/content/services";
import { serviceById } from "@/content/copy/services";
import { regionPhoto } from "@/content/photos";
import { conditionsPage as p, servicesPage } from "@/content/copy/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ ...p.meta, path: "/conditions/" });

/** Body areas with their own photo chapter, head to foot. */
const CHAPTERS: BodyRegion[] = ["neck", "shoulder", "back", "hip", "knee", "ankle"];
/** Areas listed together at the end. */
const OTHER: BodyRegion[] = ["head", "elbow", "wrist", "nervous-system"];

const conditionsIn = (r: BodyRegion) => conditions.filter((c) => c.region === r);
/** Every service linked from any condition in the area, without repeats, in first-seen order. */
const servicesFor = (r: BodyRegion): ServiceId[] => [...new Set(conditionsIn(r).flatMap((c) => c.relatedServices))];

function ServiceLinks({ ids }: { ids: ServiceId[] }) {
  return (
    <ul className="border-t border-ink/15">
      {ids.map((id) => {
        const s = serviceById(id);
        return (
          <li key={id} className="border-b border-ink/15">
            <Link href={s.path} className="flex min-h-12 items-center py-2 font-bold text-navy hover:underline hover:underline-offset-4">
              {s.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function ConditionsPage() {
  const chapters = CHAPTERS.filter((r) => conditionsIn(r).length);
  const others = OTHER.filter((r) => conditionsIn(r).length);
  const jump = [
    ...chapters.map((r) => ({ id: r as string, label: p.regionNames[r] })),
    ...(others.length ? [{ id: "other", label: p.otherShort }] : []),
  ];

  return (
    <>
      <PageHeader crumbs={[{ name: "Conditions", path: "/conditions/" }]} title={p.title} lead={p.lead} />

      {/* Quick jump to an area */}
      <nav aria-labelledby="jump-label" className="shell pb-12 lg:pb-16">
        <p id="jump-label" className="t-label text-ink-soft">{p.jumpLabel}</p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {jump.map((j) => (
            <li key={j.id}>
              <a
                href={`#${j.id}`}
                className="inline-flex min-h-12 items-center rounded-full border border-navy/25 bg-paper px-5 font-bold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-porcelain"
              >
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* One chapter per area: photo, what it covers, common problems, services that may help */}
      {chapters.map((r, i) => {
        const flip = i % 2 === 1;
        const photo = regionPhoto[r];
        return (
          <section key={r} id={r} aria-labelledby={`${r}-title`} className={flip ? "bg-paper" : "border-t border-ink/10"}>
            <div className="shell grid-12 gap-y-8 py-16 sm:py-20 lg:items-center lg:py-24">
              {photo && (
                <div className={`col-span-4 md:col-span-8 lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <Photo id={photo} ratio="4/3" sizes="(min-width: 64rem) 46vw, 100vw" />
                </div>
              )}
              <div className={`col-span-4 md:col-span-8 lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                <h2 id={`${r}-title`} className="t-h2 text-navy">{p.regionNames[r]}</h2>
                {p.regionIntro[r] && <p className="t-lead mt-4 text-ink-soft">{p.regionIntro[r]}</p>}

                <h3 className="t-label mt-8 text-ink-soft">{p.problemsLabel}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {conditionsIn(r).map((c) => (
                    <li key={c.id} className="rounded-full bg-mist px-4 py-2 text-[1.0625rem] font-bold text-ink">{c.label}</li>
                  ))}
                </ul>

                <h3 className="t-label mt-8 mb-2 text-ink-soft">{p.servicesLabel}</h3>
                <ServiceLinks ids={servicesFor(r)} />
              </div>
            </div>
          </section>
        );
      })}

      {/* Areas without their own chapter */}
      {others.length > 0 && (
        <section id="other" aria-labelledby="other-title" className="border-t border-ink/10">
          <div className="shell section-y">
            <h2 id="other-title" className="t-h2 text-navy">{p.otherTitle}</h2>
            <div className="mt-12 grid gap-x-[var(--col-gap)] gap-y-12 md:grid-cols-2 lg:grid-cols-4">
              {others.map((r) => (
                <div key={r}>
                  <h3 className="t-h3 text-navy">{p.regionNames[r]}</h3>
                  <p className="mt-2 font-bold">{conditionsIn(r).map((c) => c.label).join(", ")}</p>
                  <div className="mt-4">
                    <ServiceLinks ids={servicesFor(r)} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-14 max-w-[62ch] border-l-4 border-spine pl-5 text-ink-soft">{p.disclaimer}</p>
          </div>
        </section>
      )}

      <CtaBand title={servicesPage.cta} />
    </>
  );
}
