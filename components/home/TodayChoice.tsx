import Link from "next/link";
import { todayChoice } from "@/data/home";
import { plannedCategories } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function TodayChoice() {
  const { budget, question, options } = todayChoice;
  return (
    <section aria-labelledby="today-title" className="bg-ink text-white">
      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-16 lg:py-28">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-white/55 uppercase">Today&apos;s choice · 오늘의 선택</p>
          <h2 id="today-title" className="mt-4 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.045em]">
            {question}
          </h2>
          <p className="mt-5 text-[clamp(2.5rem,6vw,4.25rem)] leading-none font-bold tracking-[-0.05em] text-accent tabular-nums">
            ₩{budget.toLocaleString("ko-KR")}
          </p>
          <p className="mt-6 max-w-sm text-[15px] leading-7 text-white/60">
            같은 금액으로 할 수 있는 선택을 나란히 비교해보세요.
          </p>
        </Reveal>

        <ul className="grid grid-cols-2 border-t border-l border-white/15">
          {options.map((o, idx) => (
            <li key={o.key} className="border-r border-b border-white/15">
              <Reveal delay={idx * 80} className="h-full">
                <Link
                  href={`/spend/simulate?budget=${budget}&pick=${o.key}`}
                  className="group flex h-full min-h-44 flex-col justify-between p-5 transition-colors hover:bg-white/[0.05] sm:min-h-52 sm:p-7"
                >
                  <div className="flex items-baseline justify-between text-[11px] font-semibold tracking-[0.16em] text-white/45 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                    <span aria-hidden className="text-[16px] text-white/40 transition-all group-hover:translate-x-0.5 group-hover:text-white">
                      →
                    </span>
                  </div>
                  <div>
                    <p className="text-[clamp(1.375rem,2.4vw,1.75rem)] font-bold tracking-[-0.03em]">{o.label}</p>
                    <p className="mt-1.5 text-[13px] leading-5 text-white/55">{o.hint}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {plannedCategories.length > 0 && (
        <Container className="pb-14 lg:pb-16">
          <p className="border-t border-white/15 pt-6 text-[13px] text-white/50">
            <span className="mr-3 text-[11px] font-semibold tracking-[0.16em] text-white/70 uppercase">Coming next</span>
            {plannedCategories.map((c) => c.name).join(" · ")} — 같은 비교·시뮬레이션 구조로 확장됩니다.
          </p>
        </Container>
      )}
    </section>
  );
}
