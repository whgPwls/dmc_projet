import Form from "next/form";
import { ArrowRight, ChevronDown } from "lucide-react";
import { heroQuery } from "@/data/home";

type Field = (typeof heroQuery)[keyof typeof heroQuery];

/**
 * 문장 안에 들어가는 선택 상자. 네이티브 select라서 모바일 피커·키보드·스크린리더를 그대로 지원한다.
 * primary: 결과를 크게 좌우하는 값(예산·기간·스타일) / secondary: 보조 조건(동행)
 */
function InlineSelect({ field, id, tone = "primary" }: { field: Field; id: string; tone?: "primary" | "secondary" }) {
  const primary = tone === "primary";
  return (
    <span className="relative inline-flex items-baseline">
      <label htmlFor={id} className="sr-only">
        {field.label}
      </label>
      <select
        id={id}
        name={field.name}
        defaultValue={field.defaultValue}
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
 * "나는 [100만원]으로 [3박 4일] 동안 [친구와] [맛집] 여행을 가고 싶어요."
 * GET /travel/recommend?budget=&nights=&with=&focus= — JS 없이도 동작.
 */
export function QueryBuilder() {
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
        나는 <InlineSelect field={heroQuery.budget} id="q-budget" />
        으로 <InlineSelect field={heroQuery.nights} id="q-nights" /> 동안{" "}
        <InlineSelect field={heroQuery.companion} id="q-with" tone="secondary" />{" "}
        <InlineSelect field={heroQuery.focus} id="q-focus" /> 여행을 가고 싶어요.
      </p>

      <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 whitespace-nowrap text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          내 조건에 맞는 여행지 보기
          <ArrowRight aria-hidden size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
        <p className="text-[12px] leading-5 text-muted sm:max-w-[15rem] sm:text-right">
          입력한 조건과 여행지 데이터의 일치도를 계산해 보여드려요.
        </p>
      </div>
    </Form>
  );
}
