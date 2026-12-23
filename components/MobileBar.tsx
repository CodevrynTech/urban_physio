"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/content/copy/pages";
import { site } from "@/content/site";

/**
 * Sticky Call / Book bar for phones (hidden from lg up).
 * Body has matching bottom padding, so it never covers the end of the page.
 * It hides while the booking form is on screen or a field has focus, so it can never sit on top of
 * a field or the on-screen keyboard.
 */
export function MobileBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let formVisible = false;
    let fieldFocused = false;
    const update = () => setHidden(formVisible || fieldFocused);

    const io = new IntersectionObserver(
      (entries) => {
        formVisible = entries.some((e) => e.isIntersecting);
        update();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll("[data-hide-mobile-bar]").forEach((el) => io.observe(el));

    const onFocusIn = (e: FocusEvent) => {
      fieldFocused = (e.target as HTMLElement).matches?.("input, select, textarea") ?? false;
      update();
    };
    const onFocusOut = () => {
      fieldFocused = false;
      update();
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      io.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-porcelain pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-[var(--ease-settle)] motion-reduce:transition-none lg:hidden ${hidden ? "translate-y-full" : ""}`}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      <div className="shell grid h-[var(--mobile-bar-h)] grid-cols-[auto_1fr] items-center gap-3">
        <a href={site.phone.href} className="btn btn-ghost min-h-12 px-5 text-navy">
          <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 2.5h3l1.5 4-2 1.2a10 10 0 0 0 5.8 5.8l1.2-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 2.5 4.1 1.5 1.5 0 0 1 4 2.5Z" />
          </svg>
          {nav.call.label}
        </a>
        <Link href={nav.book.href} className="btn btn-primary min-h-12">
          {nav.book.label}
        </Link>
      </div>
    </div>
  );
}
