import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { CtaBand } from "@/components/CtaBand";
import { servicesPage as p } from "@/content/copy/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ ...p.meta, path: "/services/" });

export default function ServicesPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Services", path: "/services/" }]} title={p.title} lead={p.lead} />
      <section aria-label={p.title} className="shell pb-[var(--section-y)]">
        <ServiceShowcase headingLevel="h2" />
      </section>
      <CtaBand title={p.cta} />
    </>
  );
}
