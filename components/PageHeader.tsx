import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export interface Crumb {
  name: string;
  path: string;
}

/** Inner-page header: breadcrumbs (+ BreadcrumbList JSON-LD), H1, lead and an optional photo. */
export function PageHeader({
  crumbs,
  title,
  lead,
  aside,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="shell pt-8 pb-14 sm:pt-10 lg:pt-14 lg:pb-20">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap text-[1rem] items-center gap-x-2 gap-y-1 text-ink-soft">
          <li>
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">Home</Link>
          </li>
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {i === crumbs.length - 1 ? (
                <span aria-current="page" className="font-bold text-ink">{c.name}</span>
              ) : (
                <Link href={c.path} className="inline-flex min-h-11 items-center hover:text-navy">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid-12 mt-6 gap-y-10 lg:mt-10 lg:items-end">
        <div className={aside ? "col-span-4 md:col-span-8 lg:col-span-7" : "col-span-4 md:col-span-8 lg:col-span-10"}>
          <h1 className="t-h1 text-navy">{title}</h1>
          {lead && <p className="t-lead mt-6 max-w-[42ch] text-ink-soft">{lead}</p>}
        </div>
        {aside && <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">{aside}</div>}
      </div>
    </header>
  );
}
