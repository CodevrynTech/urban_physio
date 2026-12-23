"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/copy/pages";

/** Desktop navigation with the current page marked. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {nav.primary.map((item) => {
        const current = pathname === item.href || (item.href === "/services/" && pathname.startsWith("/services/"));
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-normal text-ink-soft transition-colors hover:text-navy aria-[current=page]:text-navy"
            >
              {item.label}
              {current && <span aria-hidden className="absolute inset-x-3 bottom-1.5 h-px bg-navy" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
