import Form from "next/form";
import { ArrowRight, ChevronDown } from "lucide-react";
import { heroQuery } from "@/data/home";

type Field = (typeof heroQuery)[keyof typeof heroQuery];
/** 필드 name(쿼리 키) → 선택된 값. 결과 페이지에서 현재 조건을 채워 넣을 때 쓴다. */
type Initial = Partial<Record<Field["name"], string>>;

/**
 * 문장 안에 들어가는 선택 상자. 네이티브 select라서 모바일 피커·키보드·스크린리더를 그대로 지원한다.
 * primary: 결과를 크게 좌우하는 값(인원·기간·예산·스타일) / secondary: 보조 조건(동행)
 */
function InlineSelect({
  field,
  id,
  tone = "primary",
  initial,
}: {
  field: Field;
  id: string;
  tone?: "primary" | "secondary";
  initial?: Initial;
}) {
  const primary = tone === "primary";
  return (
    <span className="relative inline-flex items-baseline">
      <label htmlFor={id} className="sr-only">
        {field.label}
      </label>
      <select
        id={id}
        name={field.name}
        defaultValue={initial?.[field.name] ?? field.defaultValue}
        className={`cursor-pointer appearance-none rounded-none border-0 bg-transparent py-0 pr-[0.85em] pl-0 leading-[1.25] text-ink transition-colors [field-sizing:content] hover:bg-subtle focus:bg-subtle focus:outline-none ${
          primary ? "border-b-2 border-accent font-bold" : "border-b border-ink/30 font-semibold"
        }`}
      >
        {field.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        strokeWidth={2.25}
        className="pointer-events-none absolute right-0 bottom-[0.4em] size-[0.6em] text-muted"
      />
    </span>
  );
}

/**
 * "[친구와] 총 [2명], [3박 4일] 동안 [200만원]으로 [맛집] 여행을 가고 싶어요."
 * GET /travel/recommend?with=&people=&nights=&budget=&focus= — JS 없이도 동작.
 */
export function QueryBuilder({
  initial,
  submitLabel = "내 조건에 맞는 여행지 보기",
}: {
  initial?: Initial;
  submitLabel?: string;
}) {
  return (
    <Form
      action="/travel/recommend"
      aria-label="여행 조건 입력"
      className="rounded-panel border border-line bg-surface p-6 shadow-float sm:p-8"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">Your conditions</p>
        <p className="text-[12px] text-muted">밑줄 친 값을 눌러 바꿔보세요</p>
      </div>

      <p className="mt-5 text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.7] font-medium tracking-[-0.035em] text-muted">
        <InlineSelect field={heroQuery.companion} id="q-with" tone="secondary" initial={initial} /> 총{" "}
        <InlineSelect field={heroQuery.people} id="q-people" initial={initial} />,{" "}
        <InlineSelect field={heroQuery.nights} id="q-nights" initial={initial} /> 동안{" "}
        <InlineSelect field={heroQuery.budget} id="q-budget" initial={initial} />
        으로 <InlineSelect field={heroQuery.focus} id="q-focus" initial={initial} /> 여행을 가고 싶어요.
      </p>

      <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 whitespace-nowrap text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          {submitLabel}
          <ArrowRight aria-hidden size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
        <p className="text-[12px] leading-5 text-muted sm:max-w-[15rem] sm:text-right">
          조건에 맞는 여행지와 1인·전체 예상 경비를 함께 보여드려요.
        </p>
      </div>
    </Form>
  );
}
