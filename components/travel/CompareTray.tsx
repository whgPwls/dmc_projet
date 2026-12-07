"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { tripQuery, type TripParams } from "@/lib/trip-params";

const MAX = 3;

type CompareContextValue = {
  selected: string[];
  toggle: (slug: string) => void;
  isFull: boolean;
};

const CompareContext = createContext<CompareContextValue | null>(null);

/**
 * 결과 카드의 '비교에 담기'와 하단 비교 바가 선택 상태를 공유하도록 감싸는 컨텍스트.
 * 서버 컴포넌트(조건 찾기 결과·비교 탭 고르기 화면)를 children으로 그대로 받아 감쌀 수 있다.
 * trip을 넘기면(조건 찾기 결과) 비교 링크에 그 일정·인원·총예산을 같이 넘긴다. 넘기지 않으면(비교 탭에서 바로 고르는 경우)
 * 여행지별 추천 일정, 1인 기준으로 비교한다.
 */
export function CompareTray({
  trip = {},
  initial = [],
  children,
}: {
  trip?: TripParams;
  initial?: string[];
  children: React.ReactNode;
}) {
  const [selected, setSelected] = useState<string[]>(initial);

  const toggle = (slug: string) => {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= MAX) return prev;
      return [...prev, slug];
    });
  };

  const value = useMemo<CompareContextValue>(
    () => ({ selected, toggle, isFull: selected.length >= MAX }),
    [selected],
  );

  return (
    <CompareContext.Provider value={value}>
      {children}
      <CompareBar trip={trip} selected={selected} onClear={() => setSelected([])} />
    </CompareContext.Provider>
  );
}

/** 결과 카드·비교 탭 카드에 넣는 '비교에 담기' 버튼. 최대 3곳까지 담고, 이미 가득 찼으면 담지 않은 카드는 비활성화된다. */
export function CompareToggle({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const ctx = useContext(CompareContext);
  if (!ctx) return null;
  const { selected, toggle, isFull } = ctx;
  const checked = selected.includes(slug);
  const disabled = !checked && isFull;

  return (
    <button
      type="button"
      aria-pressed={checked}
      disabled={disabled}
      onClick={() => toggle(slug)}
      aria-label={`${name} ${checked ? "비교에서 빼기" : "비교에 담기"}`}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors ${
        checked
          ? "bg-ink text-white"
          : disabled
            ? "cursor-not-allowed bg-subtle text-muted/60"
            : "bg-surface text-muted ring-1 ring-line hover:text-ink"
      } ${className}`}
    >
      {checked ? `비교 ${selected.indexOf(slug) + 1}번째 담음` : "비교에 담기"}
    </button>
  );
}

function CompareBar({
  trip,
  selected,
  onClear,
}: {
  trip: TripParams;
  selected: string[];
  onClear: () => void;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const visible = selected.length > 0;

  // 화면 아래 고정된 바가 페이지 끝(푸터)을 가리지 않도록, 바가 떠 있는 동안 바 높이만큼 페이지 아래에 여백을 둔다.
  // 모바일에서 바가 두 줄로 바뀌어도 맞도록 높이를 계속 잰다.
  useEffect(() => {
    const el = barRef.current;
    if (!visible || !el) return;
    const body = document.body;
    const apply = () => {
      body.style.paddingBottom = `${el.offsetHeight}px`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      body.style.paddingBottom = "";
    };
  }, [visible]);

  if (!visible) return null;
  const ready = selected.length >= 2;
  const href = `/travel/compare?ids=${selected.join(",")}${tripQuery(trip)}`;

  return (
    <div ref={barRef} className="pop-up fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 shadow-float backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <p className="text-[14px] font-semibold">
          비교에 담은 여행지 <span className="tabular-nums">{selected.length}</span>/{MAX}
          {!ready && <span className="ml-2 text-[13px] font-normal text-muted">2곳 이상 담으면 비교할 수 있어요</span>}
        </p>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onClear} className="text-[13px] font-semibold text-muted hover:text-ink">
            초기화
          </button>
          {ready ? (
            <Link
              href={href}
              className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[13px] font-semibold text-white transition-colors hover:bg-black"
            >
              {selected.length}곳 비교하기
            </Link>
          ) : (
            <span aria-hidden className="inline-flex h-10 cursor-not-allowed items-center rounded-full bg-subtle px-5 text-[13px] font-semibold text-muted">
              비교하기
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
