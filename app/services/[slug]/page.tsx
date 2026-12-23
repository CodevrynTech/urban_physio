import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ConditionList, RelatedServices } from "@/components/ConditionList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { servicePageLabels as L, servicesPage } from "@/content/copy/pages";
import { slugOf, subServices } from "@/content/copy/services";
import { servicePhoto } from "@/content/photos";
import { pageMetadata } from "@/lib/metadata";
import { servicePageJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return subServices.map((s) => ({ slug: slugOf(s) }));
}

const find = (slug: string) => subServices.find((s) => slugOf(s) === slug);

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: `${s.metaTitle} | Urban Physio`, description: s.metaDescription, path: s.path });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = find((await params).slug);
  if (!s) notFound();
  const photo = servicePhoto[s.id];

  return (
    <>
      <JsonLd data={servicePageJsonLd({ name: s.name, path: s.path, description: s.metaDescription })} />
      <PageHeader
        crumbs={[{ name: L.breadcrumb, path: "/services/" }, { name: s.name, path: s.path }]}
        title={s.metaTitle}
        lead={s.lead}
        aside={photo ? <Photo id={photo} ratio="4/3" sizes="(min-width: 64rem) 40vw, 100vw" preload /> : undefined}
      />

      <section aria-labelledby="about-svc" className="border-t border-ink/15">
        <div className="shell section-y grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <h2 id="about-svc" className="t-h3 text-navy">{L.about}</h2>
            <div className="prose-body mt-5">
              {s.about.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <h2 className="t-h3 text-navy">{L.helps}</h2>
            <ul className="mt-5 border-t border-ink/20">
              {s.helps.map((h) => (
                <li key={h} className="border-b border-ink/20 py-3.5">{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="includes" className="bg-paper">
        <div className="shell section-y">
          <h2 id="includes" className="t-h3 text-navy">{L.includes}</h2>
          <ol className="mt-8 grid gap-x-[var(--col-gap)] border-t border-ink/20 md:grid-cols-3">
            {s.includes.map((it) => (
              <li key={it} className="border-b border-ink/15 py-6 md:border-b-0">
                <span aria-hidden className="block h-1 w-8 rounded-full bg-spine" />
                <p className="mt-4 text-[1.1875rem] font-bold">{it}</p>
              </li>
            ))}
          </ol>
          {s.conditions.length > 0 && (
            <div className="mt-14">
              <h2 className="t-h3 text-navy">{L.conditions}</h2>
              <div className="mt-5"><ConditionList ids={s.conditions} /></div>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="other" className="border-t border-ink/15">
        <div className="shell section-y grid-12 gap-y-8">
          <h2 id="other" className="t-h3 col-span-4 text-navy md:col-span-8 lg:col-span-4">{L.other}</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <RelatedServices exclude={s.id} />
          </div>
        </div>
      </section>

      <CtaBand title={servicesPage.cta} />
    </>
  );
}
