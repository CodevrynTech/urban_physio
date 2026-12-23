"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav } from "@/content/copy/pages";
import { addressDisplay, hoursDisplay } from "@/content/copy/pages";
import { site } from "@/content/site";

/**
 * Full-screen mobile menu built on the native <dialog>:
 * showModal() traps focus and makes the page inert; Escape closes it natively.
 * Closes on navigation (link click or route change, since Activity keeps routes mounted).
 */
export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const close = () => ref.current?.close();

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => document.documentElement.style.removeProperty("overflow");
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("close", onClose);
      onClose();
    };
  }, []);

  const open = () => {
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="-mr-3 inline-flex min-h-11 min-w-11 items-center gap-2.5 px-3 text-[0.9375rem] font-bold text-navy lg:hidden"
      >
        {nav.menuLabel}
        <span aria-hidden className="flex w-5 flex-col gap-[5px]">
          <span className="h-[1.5px] bg-current" />
          <span className="h-[1.5px] w-3.5 bg-current" />
        </span>
      </button>

      <dialog
        ref={ref}
        aria-label="Menu"
        className="on-dark m-0 h-[100dvh] max-h-none w-screen max-w-none bg-navy p-0 text-porcelain backdrop:bg-ink/40 lg:hidden"
      >
        <div className="flex h-full flex-col pb-[env(safe-area-inset-bottom)]">
          <div className="shell flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-porcelain/15">
            <span className="t-label text-fog">{site.name.short}</span>
            <button
              type="button"
              onClick={close}
              className="-mr-3 inline-flex min-h-11 min-w-11 items-center gap-2 px-3 text-[0.9375rem] font-bold"
            >
              {nav.closeLabel}
              <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 2l12 12M14 2L2 14" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main" className="shell flex-1 overflow-y-auto py-6">
            <ul className="border-t border-porcelain/15">
              {nav.primary.map((item) => (
                <li key={item.href} className="border-b border-porcelain/15">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex min-h-16 items-center py-3 text-[1.75rem] font-bold tracking-[-0.02em] aria-[current=page]:text-spine"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.9375rem] text-fog">
              {addressDisplay.oneLine}
              <br />
              {hoursDisplay.short}
            </p>
          </nav>

          <div className="shell grid shrink-0 grid-cols-2 gap-3 border-t border-porcelain/15 py-4">
            <a href={site.phone.href} className="btn btn-ghost">
              {nav.call.label}
            </a>
            <Link href={nav.book.href} onClick={close} className="btn btn-light">
              {nav.book.label}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
