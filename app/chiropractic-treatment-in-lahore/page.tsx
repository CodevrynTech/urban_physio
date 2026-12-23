import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ConditionList, RelatedServices } from "@/components/ConditionList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { chiropracticPage as p } from "@/content/copy/pages";
import { serviceById } from "@/content/copy/services";
import { pageMetadata } from "@/lib/metadata";
import { servicePageJsonLd } from "@/lib/jsonld";

const PATH = "/chiropractic-treatment-in-lahore/";
const svc = serviceById("chiropractic");

export const metadata: Metadata = pageMetadata({ ...p.meta, path: PATH });

export default function ChiropracticPage() {
  return (
    <>
      <JsonLd data={servicePageJsonLd({ name: "Chiropractic treatment", path: PATH, description: p.meta.description })} />
      <PageHeader
        crumbs={[{ name: "Services", path: "/services/" }, { name: "Chiropractic", path: PATH }]}
        title={p.title}
        lead={p.lead}
        aside={<Photo id="chiroBack" ratio="4/3" sizes="(min-width: 64rem) 40vw, 100vw" preload />}
      />

      <section aria-labelledby="what" className="border-t border-ink/15">
        <div className="shell section-y grid-12 gap-y-8">
          <h2 id="what" className="t-h2 col-span-4 text-navy md:col-span-8 lg:col-span-4">{p.sections.what.title}</h2>
          <div className="prose-body col-span-4 md:col-span-7 lg:col-span-6 lg:col-start-7">
            {p.sections.what.body.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      {/* Goals: three columns on a single measurement rule */}
      <section aria-labelledby="goals" className="on-dark bg-navy text-porcelain">
        <div className="shell section-y">
          <h2 id="goals" className="t-h2">{p.sections.goals.title}</h2>
          <ol className="mt-12 grid gap-x-[var(--col-gap)] border-t border-porcelain/25 md:grid-cols-3 lg:mt-16">
            {p.sections.goals.items.map((g) => (
              <li key={g.title} className="border-b border-porcelain/15 py-8 md:border-b-0">
                <h3 className="t-h3">{g.title}</h3>
                <p className="mt-3 text-fog">{g.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="issues">
        <div className="shell section-y grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <h2 id="issues" className="t-h2 text-navy">{p.sections.issues.title}</h2>
            <div className="mt-8"><ConditionList ids={svc.conditions} /></div>
            <p className="mt-6 max-w-[40ch] text-ink-soft">{p.sections.issues.intro}</p>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <h2 className="t-h2 text-navy">{p.sections.methods.title}</h2>
            <ul className="mt-8 border-t border-ink/20">
              {p.sections.methods.items.map((m) => (
                <li key={m} className="border-b border-ink/20 py-4 text-[1.125rem] font-normal">{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="safety" className="bg-paper">
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <h2 id="safety" className="t-h3 text-navy">{p.sections.safety.title}</h2>
            <p className="mt-4 max-w-[48ch] text-ink-soft">{p.sections.safety.body}</p>
          </div>
          <div className="col-span-4 border-t border-ink/20 pt-6 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <h2 className="t-h3 text-navy">{p.sections.clinician.title}</h2>
            <p className="mt-4 max-w-[44ch] text-ink-soft">{p.sections.clinician.body}</p>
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
