import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ConditionList, RelatedServices } from "@/components/ConditionList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { physiotherapyPage as p } from "@/content/copy/pages";
import { serviceById } from "@/content/copy/services";
import { pageMetadata } from "@/lib/metadata";
import { servicePageJsonLd } from "@/lib/jsonld";

const PATH = "/physiotherapy-best-physical-therapist-in-lahore/";
const svc = serviceById("physiotherapy-pain-management");

export const metadata: Metadata = pageMetadata({ ...p.meta, path: PATH });

export default function PhysiotherapyPage() {
  return (
    <>
      <JsonLd data={servicePageJsonLd({ name: "Physiotherapy", path: PATH, description: p.meta.description })} />
      <PageHeader
        crumbs={[{ name: "Services", path: "/services/" }, { name: "Physiotherapy", path: PATH }]}
        title={p.title}
        lead={p.lead}
        aside={<Photo id="physioShoulder" ratio="4/3" sizes="(min-width: 64rem) 40vw, 100vw" preload />}
      />

      <section aria-labelledby="what" className="border-t border-ink/15">
        <div className="shell section-y grid-12 gap-y-8">
          <h2 id="what" className="t-h2 col-span-4 text-navy md:col-span-8 lg:col-span-4">{p.sections.what.title}</h2>
          <div className="prose-body col-span-4 md:col-span-7 lg:col-span-6 lg:col-start-7">
            {p.sections.what.body.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="can" className="bg-paper">
        <div className="shell section-y">
          <h2 id="can" className="t-h2 max-w-[18ch] text-navy">{p.sections.can.title}</h2>
          <ol className="mt-12 grid gap-x-[var(--col-gap)] md:grid-cols-2 lg:mt-16">
            {p.sections.can.items.map((it) => (
              <li key={it.title} className="border-t border-ink/20 py-8">
                <h3 className="t-h3 text-navy">{it.title}</h3>
                <p className="mt-3 max-w-[46ch] text-ink-soft">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="methods">
        <div className="shell section-y grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <h2 id="methods" className="t-h2 text-navy">{p.sections.methods.title}</h2>
            <ul className="mt-8 border-t border-ink/20">
              {p.sections.methods.items.map((m) => (
                <li key={m} className="border-b border-ink/20 py-4 text-[1.125rem] font-normal">{m}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <h2 className="t-h2 text-navy">{p.sections.conditions.title}</h2>
            <div className="mt-8"><ConditionList ids={svc.conditions} /></div>
            <Link href="/conditions/" className="link-u mt-6 inline-flex min-h-11 items-center font-bold text-navy">{p.sections.conditions.link}</Link>

            <h2 className="t-h3 mt-14 text-navy">{p.sections.why.title}</h2>
            <ul className="mt-5 space-y-3">
              {p.sections.why.items.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-blue" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="related" className="border-t border-ink/15">
        <div className="shell section-y grid-12 gap-y-8">
          <h2 id="related" className="t-h3 col-span-4 text-navy md:col-span-8 lg:col-span-4">{p.sections.related.title}</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <RelatedServices exclude={svc.id} />
          </div>
        </div>
      </section>

      <CtaBand title={p.cta.title} body={p.cta.body} />
    </>
  );
}
