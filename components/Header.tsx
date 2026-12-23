import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { nav } from "@/content/copy/pages";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-porcelain">
      <a href="#main" className="sr-only-focusable btn btn-primary absolute left-[var(--gutter)] top-2 z-50">
        {nav.skipLink}
      </a>
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="-my-2 py-2" aria-label={`Urban Physio, ${site.name.display} home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks />
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={site.phone.href} className="t-label hidden min-h-11 items-center whitespace-nowrap text-ink-soft hover:text-navy xl:inline-flex">
            {site.phone.display}
          </a>
          <Link href={nav.book.href} className="btn btn-primary min-h-11 px-4 text-[0.9375rem]">
            {nav.book.label}
          </Link>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
