"use client";

import { useState } from "react";
import type { TravelAdvisory } from "@/data/travel/advisories";
import { AdvisoryBadge } from "@/components/travel/Advisory";
import Image from "next/image";
import Link from "next/link";
import { manwon, nightsLabel } from "@/lib/format";
import type { Range } from "@/lib/types/common";
import { areas, type Area } from "@/data/travel/destinations";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";

export type DestinationCard = {
  slug: string;
  name: string;
  nameEn: string;
  country: string;
  tagline: string;
  area: Area;
  nights: number;
  total: Range;
  isSample: boolean;
  bestMonths: number[];
  img: { src: string; alt: string };
  advisory: TravelAdvisory;
};

const sorts = [
  { key: "default", label: "기본 순" },
  { key: "cost", label: "경비 낮은 순" },
] as const;

const chip = "inline-flex h-9 items-center rounded-full px-4 text-[14px] font-medium transition-colors";

/** /travel 목록: 지역 필터 + 정렬 */
export function DestinationBrowser({ cards }: { cards: DestinationCard[] }) {
  const [area, setArea] = useState<Area | "all">("all");
  const [sort, setSort] = useState<(typeof sorts)[number]["key"]>("default");

  const shown = cards
    .filter((c) => area === "all" || c.area === area)
    .sort((a, b) => (sort === "cost" ? a.total.min - b.total.min : 0));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink pb-4">
        <div role="group" aria-label="지역" className="flex flex-wrap gap-2">
          {(["all", ...areas] as const).map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={area === a}
              onClick={() => setArea(a)}
              className={`${chip} ${area === a ? "bg-ink text-white" : "bg-surface text-muted ring-1 ring-line hover:text-ink"}`}
            >
              {a === "all" ? "전체" : a}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[14px] text-muted">
          정렬
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-9 rounded-ui border border-line bg-surface px-2 text-ink"
          >
            {sorts.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-[13px] text-muted" aria-live="polite">
        {shown.length}곳
      </p>

      <ul className="mt-4 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <li key={c.slug}>
            <Link href={`/travel/${c.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-subtle">
                <Image
                  src={c.img.src}
                  alt={c.img.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                {c.nameEn} · {c.country}
              </p>
              <p className="mt-1 text-[22px] font-bold tracking-[-0.04em] underline-offset-4 group-hover:underline">{c.name}</p>
              <p className="mt-1 text-[14px] text-muted">{c.tagline}</p>
              <AdvisoryBadge advisory={c.advisory} className="mt-2" />
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[13px]">
                <div>
                  <dt className="flex items-center gap-1.5 text-muted">
                    1인 · {nightsLabel(c.nights)} {c.isSample && <DataStatusBadge status="sample" />}
                  </dt>
                  <dd className="mt-0.5 font-bold tabular-nums">
                    {manwon(c.total.min)}~{manwon(c.total.max)}원
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">좋은 시기</dt>
                  <dd className="mt-0.5 font-bold">{[...c.bestMonths].sort((a, b) => a - b).join("·")}월</dd>
                </div>
              </dl>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
