import Link from "next/link";
import { Logo } from "./Logo";
import { MapFacade } from "./MapFacade";
import { addressDisplay, footerCopy, hoursDisplay, nav } from "@/content/copy/pages";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-porcelain">
      <div className="shell pt-16 pb-10 lg:pt-24">
        <div className="grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Link href="/" aria-label={`Urban Physio, ${site.name.display} home`} className="inline-block">
              <Logo tone="light" />
            </Link>
            <p className="t-h3 mt-8 max-w-[22ch] font-normal text-porcelain">{footerCopy.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={nav.book.href} className="btn btn-light">
                {nav.book.label}
              </Link>
              <a href={site.phone.href} className="btn btn-ghost">
                {nav.call.longLabel}
              </a>
            </div>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <MapFacade />
          </div>
        </div>

        <div className="rule-ticks mt-16 grid-12 gap-y-10 pt-10 text-porcelain">
          <section className="col-span-4 md:col-span-4 lg:col-span-3" aria-labelledby="f-visit">
            <h2 id="f-visit" className="t-label text-fog">{footerCopy.columns.visit}</h2>
            <address className="mt-4 not-italic leading-relaxed">
              <span className="font-bold">{site.name.display}</span>
              {addressDisplay.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a href={addressDisplay.directionsHref} className="link-u mt-1 inline-flex min-h-11 items-center text-fog" rel="noopener" target="_blank">
              {addressDisplay.directionsLabel}
            </a>
          </section>

          <section className="col-span-4 md:col-span-4 lg:col-span-3" aria-labelledby="f-contact">
            <h2 id="f-contact" className="t-label text-fog">{footerCopy.columns.contact}</h2>
            <ul className="mt-4 space-y-1">
              <li><a className="link-u inline-flex min-h-11 items-center" href={site.phone.href}>{site.phone.display}</a></li>
              <li><a className="link-u inline-flex min-h-11 items-center break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
            <p className="mt-4">
              {hoursDisplay.lines.map((h) => (
                <span key={h.days} className="block">{h.days}<br />{h.time}</span>
              ))}
              <span className="mt-1 block text-fog">{hoursDisplay.note}</span>
            </p>
          </section>

          <nav className="col-span-2 md:col-span-4 lg:col-span-3" aria-labelledby="f-explore">
            <h2 id="f-explore" className="t-label text-fog">{footerCopy.columns.explore}</h2>
            <ul className="mt-4">
              {nav.primary.map((l) => (
                <li key={l.href}><Link className="inline-flex min-h-11 items-center hover:text-spine" href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <section className="col-span-2 md:col-span-4 lg:col-span-3" aria-labelledby="f-follow">
            <h2 id="f-follow" className="t-label text-fog">{footerCopy.columns.follow}</h2>
            <ul className="mt-4">
              {footerCopy.social.map((s) => (
                <li key={s.href}>
                  <a className="inline-flex min-h-11 items-center hover:text-spine" href={s.href} target="_blank" rel="noopener">
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-porcelain/15 pt-6 text-[0.9375rem] text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>© {footerCopy.legal}</p>
          <Link href={footerCopy.privacy.href} className="link-u inline-flex min-h-11 items-center">{footerCopy.privacy.label}</Link>
        </div>
      </div>
    </footer>
  );
}
