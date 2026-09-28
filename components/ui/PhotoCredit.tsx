import type { ImageAsset } from "@/lib/types/common";

/** 이미지 저작자 표기 (CC BY 계열 라이선스 요건) */
export function PhotoCredit({
  credit,
  className = "",
}: {
  credit: ImageAsset["credit"];
  className?: string;
}) {
  const text = `Photo: ${credit.author}${credit.license ? ` · ${credit.license}` : ""} · ${credit.source}`;
  if (!credit.url) return <span className={className}>{text}</span>;
  return (
    <a href={credit.url} target="_blank" rel="noopener noreferrer" className={`hover:underline ${className}`}>
      {text}
    </a>
  );
}
