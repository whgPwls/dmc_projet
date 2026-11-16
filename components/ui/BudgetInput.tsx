"use client";

import { useState } from "react";

/** 입력 가능한 최대 금액 (만원). 99,999만원 ≈ 10억원 */
const MAX_MANWON = 99_999;

/** 숫자만 남기고 최대 금액으로 자른다. 빈 문자열은 그대로 둔다 (입력 중 지우기 허용). */
export function cleanManwon(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "");
  if (!digits) return "";
  return String(Math.min(Number(digits), MAX_MANWON));
}

/**
 * 만원 단위 금액 입력칸. 값(value)은 원 단위로 주고받는다.
 * 숫자 키패드로 자유롭게 입력할 수 있고, 칸을 비워도 0으로 튀지 않는다 (비어 있으면 0원으로 계산).
 * 프리셋 버튼처럼 바깥에서 값이 바뀌면 입력칸도 따라 바뀐다.
 */
export function BudgetInput({
  value,
  onChange,
  id,
  className = "",
  inputClassName = "",
  "aria-label": ariaLabel,
}: {
  value: number;
  onChange: (won: number) => void;
  id?: string;
  className?: string;
  inputClassName?: string;
  "aria-label"?: string;
}) {
  const [draft, setDraft] = useState(String(Math.round(value / 10_000)));
  const [prevValue, setPrevValue] = useState(value);

  // 바깥에서 값이 바뀌었을 때만 입력칸을 맞춘다 (렌더 중 상태 조정 패턴)
  if (value !== prevValue) {
    setPrevValue(value);
    if (Number(draft || 0) * 10_000 !== value) setDraft(String(Math.round(value / 10_000)));
  }

  function update(raw: string) {
    const next = cleanManwon(raw);
    const won = Number(next || 0) * 10_000;
    setDraft(next);
    setPrevValue(won);
    onChange(won);
  }

  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-label={ariaLabel}
        placeholder="금액 입력"
        value={draft ? Number(draft).toLocaleString("ko-KR") : ""}
        onChange={(e) => update(e.target.value)}
        onFocus={(e) => e.target.select()}
        className={`w-full pr-12 tabular-nums placeholder:text-[14px] placeholder:font-normal placeholder:text-muted/70 ${inputClassName}`}
      />
      <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[14px] font-medium text-muted">
        만원
      </span>
    </div>
  );
}
