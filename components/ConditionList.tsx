import Link from "next/link";
import { conditions } from "@/content/services";
import { serviceCopy } from "@/content/copy/services";

/** Conditions as a ruled list of chips. */
export function ConditionList({ ids }: { ids: string[] }) {
  const list = conditions.filter((c) => ids.includes(c.id));
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((c) => (
        <li key={c.id} className="border border-ink/20 px-3 py-1.5">{c.label}</li>
      ))}
    </ul>
  );
}

/** Ruled list of links to other services. */
export function RelatedServices({ exclude }: { exclude: string }) {
  return (
    <ul className="border-t border-ink/15">
      {serviceCopy
        .filter((s) => s.id !== exclude)
        .map((s) => (
          <li key={s.id} className="border-b border-ink/15">
            <Link href={s.path} className="group flex min-h-12 items-center justify-between gap-4 py-3 font-normal text-navy">
              {s.name}
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
