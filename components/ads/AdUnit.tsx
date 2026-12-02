"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * AdSense 광고 단위 (반응형 디스플레이 광고).
 * 광고 스크립트(adsbygoogle.js)는 app/layout.tsx <head>에서 한 번만 불러오므로 여기서는 다시 넣지 않는다.
 * 페이지를 옮기면(클라이언트 내비게이션) 경로를 key로 광고 칸을 새로 만들고 push를 다시 호출해 새 광고를 받는다.
 */
export function AdUnit({ slot, className = "" }: { slot: string; className?: string }) {
  const pathname = usePathname();
  return <AdSlot key={pathname} slot={slot} className={className} />;
}

function AdSlot({ slot, className }: { slot: string; className: string }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    // 이미 채워진 칸에 다시 push하면 AdSense가 오류를 낸다 (개발 모드에서 effect가 두 번 실행될 때 등).
    // AdSense가 data-adsbygoogle-status를 붙이기 전에 effect가 다시 돌 수 있으므로, push한 칸에는 직접 표시를 남긴다.
    const el = ref.current;
    if (!el || el.getAttribute("data-adsbygoogle-status") || el.dataset.pushed) return;
    el.dataset.pushed = "1";
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // 광고 차단기 등으로 스크립트가 없으면 광고 없이 넘어간다
    }
  }, []);

  return (
    // 광고는 광고임을 알 수 있게 표시한다 (사이트 소개의 '광고와 콘텐츠를 분리합니다' 원칙). 채울 광고가 없으면 칸 전체를 숨긴다 (globals.css .ad-slot)
    <aside aria-label="광고" className={`ad-slot ${className}`}>
      <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-muted">광고</p>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={siteConfig.adsenseClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
