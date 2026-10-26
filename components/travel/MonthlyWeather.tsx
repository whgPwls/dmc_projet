import type { MonthlyWeather as Row } from "@/data/travel/details";
import type { Sourced } from "@/lib/types/common";
import { SourceNote } from "@/components/ui/SourceNote";

/** 월별 평균 기온·강수량 표. 여행하기 좋은 달은 강조 표시한다. */
export function MonthlyWeather({
  name,
  weather,
  bestMonths,
}: {
  name: string;
  weather: Sourced<Row[]>;
  bestMonths: number[];
}) {
  const maxPrecip = Math.max(...weather.value.map((w) => w.precipMm));
  const cell = (month: number) => (bestMonths.includes(month) ? "bg-accent-soft" : "");

  return (
    <div>
      <div className="overflow-x-auto rounded-card border border-line bg-surface">
        <table className="w-full min-w-[720px] text-center text-[13px] tabular-nums">
          <caption className="sr-only">{name} 월별 평균 기온과 강수량</caption>
          <thead className="border-b border-line text-muted">
            <tr>
              <th scope="col" className="sticky left-0 bg-surface px-4 py-3 text-left font-semibold">
                <span className="sr-only">항목</span>
              </th>
              {weather.value.map((_, i) => (
                <th key={i} scope="col" className={`px-2 py-3 font-semibold ${cell(i + 1)}`}>
                  {i + 1}월
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            <tr>
              <th scope="row" className="sticky left-0 bg-surface px-4 py-3 text-left font-semibold whitespace-nowrap">
                최고 °C
              </th>
              {weather.value.map((w, i) => (
                <td key={i} className={`px-2 py-3 font-semibold ${cell(i + 1)}`}>
                  {Math.round(w.high)}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="sticky left-0 bg-surface px-4 py-3 text-left font-semibold whitespace-nowrap">
                최저 °C
              </th>
              {weather.value.map((w, i) => (
                <td key={i} className={`px-2 py-3 text-muted ${cell(i + 1)}`}>
                  {Math.round(w.low)}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="sticky left-0 bg-surface px-4 py-3 text-left font-semibold whitespace-nowrap">
                강수량 mm
              </th>
              {weather.value.map((w, i) => (
                <td key={i} className={`px-2 pt-3 pb-2 align-bottom ${cell(i + 1)}`}>
                  <span aria-hidden className="mx-auto flex h-10 w-2.5 flex-col justify-end bg-subtle">
                    <span className="block w-full bg-ink/30" style={{ height: `${(w.precipMm / maxPrecip) * 100}%` }} />
                  </span>
                  <span className="mt-1 block text-muted">{Math.round(w.precipMm)}</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <SourceNote data={weather} />
        <p className="flex items-center gap-2 text-[12px] text-muted">
          <span aria-hidden className="inline-block size-3 rounded-[3px] bg-accent-soft" />
          여행하기 좋은 달
        </p>
      </div>
    </div>
  );
}
