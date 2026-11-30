"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronUp } from "lucide-react";
import type { FooterLink } from "@/data/footer";

/**
 * 푸터 FAMILY SITE 버튼. 누르면 목록이 버튼 위로 펼쳐진다 (푸터가 페이지 맨 아래라 아래로는 공간이 없다).
 * 바깥을 누르거나 Esc를 누르거나 포커스가 밖으로 나가면 닫힌다.
 */
export function FamilySite({ sites }: { sites: FooterLink[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative w-fit"
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      {/* 닫혀 있어도 그려 두고 hidden으로 숨긴다 (버튼의 aria-controls가 가리킬 대상이 항상 있도록) */}
      <ul
        id={listId}
        hidden={!open}
        className="pop-up absolute bottom-full left-0 z-10 mb-2 w-max min-w-full overflow-hidden rounded-card border border-white/15 bg-ink py-1.5 shadow-float sm:right-0 sm:left-auto"
      >
        {sites.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2.5 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              {s.label}
              <span className="sr-only"> (새 탭에서 열림)</span>
            </a>
          </li>
        ))}
      </ul>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 items-center gap-6 rounded-full border border-white/20 px-5 text-[12px] font-semibold tracking-[0.14em] text-white/80 transition-colors hover:border-white/50 hover:text-white"
      >
        FAMILY SITE
        <ChevronUp aria-hidden size={16} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
