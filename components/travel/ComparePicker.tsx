"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { manwon, nightsLabel } from "@/lib/format";
import type { Range } from "@/lib/types/common";
import type { TravelAdvisory } from "@/data/travel/advisories";
import { areas, type Area } from "@/data/travel/destinations";
import { AdvisoryBadge } from "@/components/travel/Advisory";
import { CompareToggle } from "@/components/travel/CompareTray";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";

export type CompareCard = {
  slug: string;
  name: string;
  nameEn: string;
  country: string;
  tagline: string;
  area: Area;
  nights: number;
  total: Range;
  isSample: boolean;
  advisory: TravelAdvisory;
  img: { src: string; alt: string };
};

const chip = "inline-flex h-9 items-center rounded-full px-4 text-[14px] font-medium transition-colors";

/** 비교 탭에서 비교할 여행지를 고르는 화면. /travel 목록과 같은 지역 카테고리로 나눠 보여준다 (components/travel/DestinationBrowser.tsx) */
export function ComparePicker({ cards }: { cards: CompareCard[] }) {
  const [area, setArea] = useState<Area | "all">("all");
  const shown = cards.filter((c) => area === "all" || c.area === area);

  return (
    <div className="mt-10">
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
        <p className="text-[13px] text-muted">{shown.length}곳 · 최대 3곳 비교</p>
      </div>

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
              <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[13px]">
                <span className="text-muted">
                  1인 · {nightsLabel(c.nights)} {c.isSample && <DataStatusBadge status="sample" />}
                </span>
                <span className="font-bold tabular-nums">
                  {manwon(c.total.min)}~{manwon(c.total.max)}원
                </span>
              </p>
            </Link>
            <CompareToggle slug={c.slug} name={c.name} className="mt-3 w-full justify-center" />
          </li>
        ))}
      </ul>
    </div>
  );
}
