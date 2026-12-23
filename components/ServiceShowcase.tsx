import Link from "next/link";
import { Photo } from "./Photo";
import { serviceById, serviceLayout } from "@/content/copy/services";
import { servicePhoto, type PhotoId } from "@/content/photos";

/**
 * Services, photo-led: the two main disciplines as large features, then the other nine
 * in three plainly titled groups. Every name is a real link with a readable description.
 */
export function ServiceShowcase({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const G = headingLevel;
  const S = headingLevel === "h2" ? "h3" : "h4";

  return (
    <div>
      {/* The two main disciplines */}
      <ul className="grid gap-x-[var(--col-gap)] gap-y-14 md:grid-cols-2">
        {serviceLayout.featured.map((id) => {
          const s = serviceById(id);
          const photo = servicePhoto[id];
          return (
            <li key={id}>
              <Link href={s.path} className="group block">
                {photo && (
                  <Photo
                    id={photo}
                    ratio="3/2"
                    sizes="(min-width: 110rem) 52rem, (min-width: 48rem) 48vw, 100vw"
                    className="transition-opacity duration-300 group-hover:opacity-90"
                  />
                )}
                <H className="t-h2 mt-6 text-navy group-hover:underline group-hover:decoration-2 group-hover:underline-offset-[6px]">{s.name}</H>
                <p className="mt-3 max-w-[48ch] text-[1.1875rem] text-ink-soft">{s.line}</p>
                <span className="mt-4 inline-flex min-h-11 items-center font-bold text-blue">
                  {serviceLayout.featuredLink}
                  <span className="sr-only">: {s.name}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* The other services, grouped */}
      <div className="mt-20 grid gap-x-[var(--col-gap)] gap-y-16 border-t border-ink/15 pt-14 md:grid-cols-2 lg:mt-28 lg:grid-cols-3 lg:pt-16">
        {serviceLayout.groups.map((g) => (
          <section key={g.id} aria-labelledby={`group-${g.id}`} className="flex flex-col">
            <Photo id={g.photo as PhotoId} ratio="4/3" sizes="(min-width: 64rem) 32vw, (min-width: 48rem) 48vw, 100vw" />
            <G id={`group-${g.id}`} className="t-h3 mt-6 text-navy">{g.title}</G>
            <p className="mt-2 text-ink-soft">{g.body}</p>
            <ul className="mt-6 border-t border-ink/15">
              {g.services.map((id) => {
                const s = serviceById(id);
                return (
                  <li key={id} className="border-b border-ink/15">
                    <Link href={s.path} className="group block py-4">
                      <S className="text-[1.1875rem] font-bold text-navy group-hover:underline group-hover:underline-offset-4">{s.name}</S>
                      <p className="mt-1 text-[1rem] leading-snug text-ink-soft">{s.line}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
