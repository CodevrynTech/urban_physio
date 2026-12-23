import Link from "next/link";
import type { Metadata } from "next";
import { notFoundPage as p } from "@/content/copy/pages";

export const metadata: Metadata = { title: { absolute: p.meta.title }, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="shell grid-12 gap-y-10 py-[var(--section-y)]">
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <p className="t-label text-blue">{p.kicker}</p>
        <h1 className="t-h1 mt-5 text-navy">{p.title}</h1>
        <p className="t-lead mt-6 max-w-[36ch] text-ink-soft">{p.lead}</p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {p.links.map((l, i) => (
            <li key={l.href}>
              <Link href={l.href} className={`btn ${i === 0 ? "btn-primary" : "btn-ghost text-navy"}`}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      {/* one vertebra left off the plumb line */}
      <svg aria-hidden viewBox="0 0 120 320" className="col-span-2 col-start-3 h-64 w-auto justify-self-end md:col-span-2 md:col-start-7 lg:col-span-3 lg:col-start-10 lg:h-80">
        <line x1="60" x2="60" y1="0" y2="300" stroke="var(--color-blue)" />
        <path d="M60 318 l-6 -12 q6 -5 12 0 z" fill="var(--color-blue)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={i === 4 ? 70 : 42} y={30 + i * 36} width="36" height="24" rx="5" fill={i === 4 ? "var(--color-navy)" : "var(--color-teal)"} transform={i === 4 ? "rotate(9 88 186)" : undefined} />
        ))}
      </svg>
    </section>
  );
}
