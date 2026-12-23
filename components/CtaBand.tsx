import Link from "next/link";
import { nav } from "@/content/copy/pages";
import { site } from "@/content/site";

/** Closing call to action used on inner pages. */
export function CtaBand({ title, body }: { title: string; body?: string }) {
  return (
    <section className="on-dark bg-navy text-porcelain">
      <div className="shell section-y grid-12 gap-y-8">
        <h2 className="t-h2 col-span-4 md:col-span-8 lg:col-span-7">{title}</h2>
        <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-end">
          {body && <p className="text-fog">{body}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={nav.book.href} className="btn btn-light">{nav.book.label}</Link>
            <a href={site.phone.href} className="btn btn-ghost">{nav.call.longLabel}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
