"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { isActive, navItems } from "./nav";
import { SearchBar } from "./SearchBar";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // 페이지 이동 시 닫기 (렌더 중 이전 경로와 비교하는 React 권장 패턴)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        className="grid size-10 place-items-center rounded-full text-ink hover:bg-subtle"
      >
        {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        // 같은 경로로 이동(현재 메뉴 다시 누르기, /search에서 다시 검색)하면 pathname이 그대로라 위 규칙으로는 닫히지 않는다
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        onSubmit={() => setOpen(false)}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-bg px-5 pt-5 pb-10"
      >
        <SearchBar id="mobile-search" size="lg" />
        <nav aria-label="모바일 메뉴" className="mt-6">
          <ul className="divide-y divide-line border-y border-line">
            {navItems.map((item) => {
              const active = isActive(pathname, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-[20px] font-semibold ${
                      active ? "text-ink" : "text-ink/70"
                    }`}
                  >
                    {item.label}
                    {active && <span className="size-2 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
