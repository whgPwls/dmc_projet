import type { Metadata } from "next";
import { feedAlternates, siteConfig } from "@/lib/site";

/** 페이지 제목 뒤에 붙는 사이트 이름 (app/layout.tsx title.template과 같게 유지) */
export const TITLE_SUFFIX = ` - ${siteConfig.name}`;

/** OG 이미지가 따로 없는 페이지의 공유 이미지 (app/og.png/route.tsx에서 빌드 시 생성) */
export const DEFAULT_OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — 예산에 맞는 해외여행지 찾기`,
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/**
 * 페이지 메타데이터를 한 가지 방식으로 만든다.
 * Next.js는 openGraph·twitter·alternates를 레이아웃과 합치지 않고 통째로 덮어쓰므로,
 * 페이지마다 title·description·canonical·OG·Twitter를 빠짐없이 함께 넣기 위해 이 함수를 쓴다.
 *
 * - title: 사이트 이름을 뺀 제목. `absoluteTitle`이면 사이트 이름까지 포함된 완성 제목으로 그대로 쓴다.
 * - path: canonical 경로 (쿼리 없이 자기 자신)
 * - noindex: 색인 제외하되 링크는 따라가게 한다 (noindex, follow)
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
}: {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  image?: OgImage;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title}${TITLE_SUFFIX}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: feedAlternates },
    openGraph: {
      type,
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** 쿼리 파라미터가 하나라도 있으면 true (조건별 결과 URL은 색인하지 않고 기본 페이지만 색인한다) */
export function hasQuery(sp: Record<string, string | string[] | undefined>): boolean {
  return Object.values(sp).some((v) => v !== undefined && v !== "");
}
