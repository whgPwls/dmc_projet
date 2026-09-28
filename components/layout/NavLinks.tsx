"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, navItems } from "./nav";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-5 lg:gap-7">
      {navItems.map((item) => {
        const active = isActive(pathname, item);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative py-2 text-[14px] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:transition-colors ${
                active ? "font-semibold text-ink after:bg-accent" : "font-medium text-muted after:bg-transparent hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
