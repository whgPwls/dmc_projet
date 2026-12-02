"use client";

import { useState } from "react";
import Form from "next/form";
import { Search } from "lucide-react";
import { heroQuery } from "@/data/home";
import { QueryField } from "./QueryField";

type Field = (typeof heroQuery)[keyof typeof heroQuery];
/** 필드 name(쿼리 키) → 선택된 값. 결과 페이지에서 현재 조건을 채워 넣을 때 쓴다. */
type Initial = Partial<Record<Field["name"], string>>;

/** 검색 바에 놓이는 순서 */
const fields: Field[] = [heroQuery.people, heroQuery.companion, heroQuery.nights, heroQuery.month, heroQuery.budget, heroQuery.focus];

/** GET /travel/recommend?people=&with=&nights=&month=&budget=&focus= */
export function QueryBuilder({
  initial,
  submitLabel = "여행지 찾기",
}: {
  initial?: Initial;
  submitLabel?: string;
}) {
  // 인원과 동행은 서로 맞춘다: "혼자"를 고르면 1명, 1명을 고르면 "혼자" (결과 페이지 계산도 같은 규칙, lib/recommend.ts matchCompanion)
  const [people, setPeople] = useState(initial?.people ?? heroQuery.people.defaultValue);
  const [companion, setCompanion] = useState(initial?.with ?? heroQuery.companion.defaultValue);
  const linked: Partial<Record<Field["name"], { value: string; onValueChange: (v: string) => void }>> = {
    people: {
      value: people,
      onValueChange: (v) => {
        setPeople(v);
        if (v === "1") setCompanion("solo");
        else if (companion === "solo") setCompanion("friends");
      },
    },
    with: {
      value: companion,
      onValueChange: (v) => {
        setCompanion(v);
        if (v === "solo") setPeople("1");
        else if (people === "1") setPeople("2");
      },
    },
  };
  return (
    <Form
      action="/travel/recommend"
      aria-label="여행 조건 입력"
      className="rounded-panel border border-line bg-surface p-2 shadow-float"
    >
      <div className="grid grid-cols-2 gap-1 lg:grid-cols-[repeat(6,minmax(0,1fr))_auto] lg:items-center lg:gap-0">
        {fields.map((f) => (
          <QueryField
            key={f.name}
            name={f.name}
            label={f.label}
            options={f.options}
            defaultValue={initial?.[f.name] ?? f.defaultValue}
            allowCustomAmount={f.name === "budget"}
            {...linked[f.name]}
          />
        ))}
        <button
          type="submit"
          className="group col-span-2 mt-1 inline-flex h-14 items-center justify-center gap-2 rounded-card bg-ink px-6 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-black lg:col-span-1 lg:mt-0 lg:ml-2"
        >
          <Search aria-hidden size={18} strokeWidth={2.25} />
          {submitLabel}
        </button>
      </div>
    </Form>
  );
}
