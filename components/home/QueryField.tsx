"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cleanManwon } from "@/components/ui/BudgetInput";

type Option = { value: string; label: string };

/**
 * 검색 바의 한 칸. 네이티브 select 목록은 스타일을 바꿀 수 없어 listbox 패턴으로 직접 구현한다.
 * 값은 hidden input으로 폼에 실린다 (JS가 없으면 기본값으로 제출된다).
 * 키보드: ↑↓/Enter/Space로 열기 · ↑↓ Home End로 이동 · Enter/Space로 선택 · Esc로 닫기
 * allowCustomAmount: 목록 아래에 만원 단위 직접 입력칸을 둔다 (값은 원 단위 문자열).
 * value·onValueChange를 주면 바깥에서 값을 정한다 (인원↔동행처럼 다른 칸과 맞출 때).
 */
export function QueryField({
  name,
  label,
  options,
  defaultValue,
  allowCustomAmount = false,
  value: controlledValue,
  onValueChange,
}: {
  name: string;
  label: string;
  options: readonly Option[];
  defaultValue: string;
  allowCustomAmount?: boolean;
  value?: string;
  onValueChange?: (value: string) => void;
}) {
  const id = useId();
  const [innerValue, setInnerValue] = useState(defaultValue);
  const value = controlledValue ?? innerValue;
  const setValue = (v: string) => {
    setInnerValue(v);
    onValueChange?.(v);
  };
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [customDraft, setCustomDraft] = useState("");

  const matchIndex = options.findIndex((o) => o.value === value);
  const isCustom = allowCustomAmount && matchIndex === -1;
  const selectedIndex = isCustom ? -1 : Math.max(0, matchIndex);
  const selectedLabel = isCustom ? `${Math.round(Number(value) / 10_000).toLocaleString("ko-KR")}만원` : options[selectedIndex].label;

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
    setActive(Math.max(0, selectedIndex));
    setCustomDraft(isCustom ? String(Math.round(Number(value) / 10_000)) : "");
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

  function applyCustom() {
    const manwon = Number(cleanManwon(customDraft) || 0);
    if (manwon <= 0) return;
    setValue(String(manwon * 10_000));
    close();
  }

  function onCustomKeyDown(e: React.KeyboardEvent) {
    // 바깥 검색 폼이 제출되지 않도록 Enter를 여기서 처리한다
    if (e.key === "Enter") {
      e.preventDefault();
      applyCustom();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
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
      // 직접 입력칸이 있으면 Tab으로 그 칸에 들어갈 수 있게 열어 둔다 (팝업 밖으로 나가면 아래 onBlur가 닫는다)
      if (!allowCustomAmount || e.shiftKey) setOpen(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className="relative min-w-0 max-lg:[&:last-of-type:nth-of-type(odd)]:col-span-2 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-line"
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
          {selectedLabel}
        </span>
        <ChevronDown
          aria-hidden
          size={16}
          className={`absolute right-4 bottom-4 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          onBlur={(e) => {
            if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
          }}
          className="pop-in absolute top-full left-0 z-30 mt-2 w-max max-w-[calc(100vw-2.5rem)] min-w-full rounded-card border border-line bg-surface p-1.5 shadow-float"
        >
          <ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-opt-${active}`}
            onKeyDown={onListKeyDown}
            className="max-h-80 overflow-y-auto outline-none"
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
          {allowCustomAmount && (
            <div className="mt-1 border-t border-line px-1.5 pt-2.5 pb-1">
              <label htmlFor={`${id}-custom`} className="block px-1.5 text-[12px] font-medium text-muted">
                직접 입력
              </label>
              <div className="mt-1.5 flex items-center gap-1.5">
                <div className="relative">
                  <input
                    id={`${id}-custom`}
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="예: 250"
                    value={customDraft ? Number(customDraft).toLocaleString("ko-KR") : ""}
                    onChange={(e) => setCustomDraft(cleanManwon(e.target.value))}
                    onKeyDown={onCustomKeyDown}
                    className="h-10 w-32 rounded-ui border border-line bg-surface pr-11 pl-3 text-[15px] font-semibold tabular-nums"
                  />
                  <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[13px] text-muted">
                    만원
                  </span>
                </div>
                <button
                  type="button"
                  onClick={applyCustom}
                  disabled={!Number(customDraft)}
                  className="h-10 rounded-ui bg-ink px-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-black disabled:bg-line disabled:text-muted"
                >
                  적용
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
