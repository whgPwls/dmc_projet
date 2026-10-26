"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type Option = { value: string; label: string };

/**
 * 검색 바의 한 칸. 네이티브 select 목록은 스타일을 바꿀 수 없어 listbox 패턴으로 직접 구현한다.
 * 값은 hidden input으로 폼에 실린다 (JS가 없으면 기본값으로 제출된다).
 * 키보드: ↑↓/Enter/Space로 열기 · ↑↓ Home End로 이동 · Enter/Space로 선택 · Esc로 닫기
 */
export function QueryField({
  name,
  label,
  options,
  defaultValue,
}: {
  name: string;
  label: string;
  options: readonly Option[];
  defaultValue: string;
}) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  function openList() {
    setActive(selectedIndex);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  function choose(i: number) {
    setValue(options[i].value);
    close();
  }

  function onButtonKeyDown(e: React.KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  }

  function onListKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    const moves: Record<string, () => number> = {
      ArrowDown: () => Math.min(active + 1, last),
      ArrowUp: () => Math.max(active - 1, 0),
      Home: () => 0,
      End: () => last,
    };
    if (moves[e.key]) {
      e.preventDefault();
      setActive(moves[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className="relative min-w-0 max-lg:last-of-type:col-span-2 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-line"
    >
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onButtonKeyDown}
        className={`relative w-full rounded-card py-3 pr-9 pl-4 text-left transition-colors hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-offset-[-2px] ${
          open ? "bg-subtle" : ""
        }`}
      >
        <span id={`${id}-label`} className="block text-[12px] font-medium text-muted">
          {label}
        </span>
        <span id={`${id}-value`} className="mt-1 block truncate text-[17px] font-bold tracking-[-0.02em] text-ink">
          {selected.label}
        </span>
        <ChevronDown
          aria-hidden
          size={16}
          className={`absolute right-4 bottom-4 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onListKeyDown}
          className="pop-in absolute top-full left-0 z-30 mt-2 max-h-80 w-max max-w-[calc(100vw-2.5rem)] min-w-full overflow-y-auto rounded-card border border-line bg-surface p-1.5 shadow-float outline-none"
        >
          {options.map((o, i) => {
            const isSelected = i === selectedIndex;
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center justify-between gap-6 rounded-ui px-3 py-2.5 text-[15px] transition-colors ${
                  i === active ? "bg-subtle" : ""
                } ${isSelected ? "font-semibold text-ink" : "text-ink/80"}`}
              >
                {o.label}
                <Check aria-hidden size={16} strokeWidth={2.5} className={isSelected ? "text-accent-ink" : "invisible"} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
