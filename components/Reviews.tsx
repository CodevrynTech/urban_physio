import { reviews } from "@/content/reviews";
import { home } from "@/content/copy/pages";
import { site } from "@/content/site";

/**
 * Real Google reviews, verbatim, as easy-to-scan cards: name and stars first, then the words.
 * Omitted: "Islamabad Working" (account label, not a person) and the review that is cut off in
 * the source (Waqas Khadim) until its full text is fetched.
 */
const OMIT = new Set(["Islamabad Working", "Waqas Khadim"]);
const ORDER = ["Nasia Zulfiqar", "Muhammad Abdullah", "Rana Ali Nisar", "Jahanzaib Bajwa", "Yaseen Asim", "Ali Ahmad", "Mah Noor", "Qazi Usman"];

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden viewBox="0 0 20 20" className={`h-5 w-5 ${i < n ? "text-star" : "text-ink/15"}`}>
          <path fill="currentColor" d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
        </svg>
      ))}
    </span>
  );
}

const MOBILE_FIRST = 4;

function ReviewCard({ r }: { r: (typeof reviews)[number] }) {
  return (
    <figure className="rounded-[3px] border border-ink/12 bg-paper p-6 sm:p-7">
      <figcaption className="flex items-center gap-3">
        <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-[0.9375rem] font-bold text-porcelain">
          {initials(r.author)}
        </span>
        <span className="min-w-0 leading-snug">
          <span className="block font-bold text-ink">{r.author}</span>
          <span className="text-[0.9375rem] text-ink-soft">Google review</span>
        </span>
      </figcaption>
      <div className="mt-4">
        <Stars n={r.stars} />
      </div>
      <blockquote className="mt-3 text-[1.125rem] leading-relaxed text-ink">
        {r.text.split("\n").map((para) => (
          <p key={para} className="mt-2 first:mt-0">{para}</p>
        ))}
      </blockquote>
    </figure>
  );
}

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export function Reviews() {
  const list = reviews
    .filter((r) => !OMIT.has(r.author))
    .sort((a, b) => ORDER.indexOf(a.author) - ORDER.indexOf(b.author));
  const copy = home.reviews;
  const count = site.google.reviewCountSnapshot.value;

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 rounded-[3px] border border-ink/15 bg-porcelain p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:mb-12">
        <div className="flex items-center gap-4">
          <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-[1.5rem] font-bold text-blue shadow-[inset_0_0_0_1px_rgb(14_20_36/0.12)]">G</span>
          <p className="leading-snug">
            <span className="block text-[1.25rem] font-bold text-navy">{count} reviews on Google</span>
            <span className="text-ink-soft">{copy.note}</span>
          </p>
        </div>
        <a href={site.google.shortLink} target="_blank" rel="noopener" className="btn btn-primary shrink-0">
          {copy.cta}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

      <ul className="gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
        {list.map((r, i) => (
          <li key={r.author} className={`mb-5 break-inside-avoid lg:mb-6 ${i >= MOBILE_FIRST ? "max-sm:hidden" : ""}`}>
            <ReviewCard r={r} />
          </li>
        ))}
      </ul>

      {/* Phones: the rest stay one tap away so the page does not become a long wall of cards. */}
      <details className="group sm:hidden">
        <summary className="btn btn-ghost w-full cursor-pointer list-none text-navy group-open:hidden [&::-webkit-details-marker]:hidden">
          Show {list.length - MOBILE_FIRST} more reviews
        </summary>
        <ul>
          {list.slice(MOBILE_FIRST).map((r) => (
            <li key={r.author} className="mb-5">
              <ReviewCard r={r} />
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
