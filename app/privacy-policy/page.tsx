import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { privacyPage as p } from "@/content/copy/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ ...p.meta, path: "/privacy-policy/" });

export default function PrivacyPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: p.title, path: "/privacy-policy/" }]} title={p.title} lead={p.updated} />
      <section aria-label={p.title} className="shell border-t border-ink/15 pb-[var(--section-y)]">
        <div className="grid-12">
          <div className="col-span-4 md:col-span-7 lg:col-span-7 lg:col-start-4">
            {p.sections.map((s) => (
              <div key={s.title} className="border-b border-ink/15 py-8">
                <h2 className="t-h3 text-navy">{s.title}</h2>
                <p className="mt-3 max-w-[60ch] text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
