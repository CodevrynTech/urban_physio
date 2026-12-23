import { addressDisplay } from "@/content/copy/pages";

/**
 * Live Google Map of the clinic, with the address and two clear actions underneath.
 * Server component: the iframe is lazy, so it loads only when it nears the screen and never
 * delays the first paint. Swap `mapEmbed` for the listing's place embed once the clinic sends it.
 */
export function MapFacade({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const dark = tone === "dark";

  return (
    <figure className={`overflow-hidden rounded-[3px] ${dark ? "bg-navy-deep text-porcelain" : "border border-ink/15 bg-paper text-ink"} ${className}`}>
      <div className={`relative aspect-[4/3] w-full sm:aspect-[16/10] ${dark ? "bg-navy" : "bg-mist"}`}>
        <iframe
          title={`Google Map showing ${addressDisplay.oneLine}`}
          src={addressDisplay.mapEmbed}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <figcaption className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="flex items-start gap-3 leading-snug">
          <svg aria-hidden viewBox="0 0 24 24" className={`mt-0.5 h-6 w-6 shrink-0 ${dark ? "text-spine" : "text-blue"}`}>
            <path d="M12 22s7-6.6 7-12.2A7 7 0 0 0 5 9.8C5 15.4 12 22 12 22Z" fill="currentColor" />
            <circle cx="12" cy="9.8" r="2.6" fill={dark ? "#1d2358" : "#fafbfa"} />
          </svg>
          <span>
            <span className="block font-bold">Urban Physiotherapy Clinic</span>
            <span className={dark ? "text-fog" : "text-ink-soft"}>{addressDisplay.oneLine}</span>
          </span>
        </p>
        <a
          href={addressDisplay.directionsHref}
          target="_blank"
          rel="noopener"
          className={`btn shrink-0 ${dark ? "btn-light" : "btn-primary"}`}
        >
          {addressDisplay.directionsLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
