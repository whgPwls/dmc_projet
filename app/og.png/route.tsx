import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { destinationSummaries } from "@/data/travel/destinations";

/**
 * 기본 공유 이미지 (1200×630). 페이지별 사진이 없는 페이지의 og:image·twitter:image로 쓴다 (lib/seo.ts).
 * 빌드할 때 한 번 만들어 정적 파일처럼 제공한다. 한글 표시를 위해 설치된 Pretendard 폰트를 읽는다.
 */
export const dynamic = "force-static";

const fontDir = join(process.cwd(), "node_modules/pretendard/dist/public/static");

export async function GET() {
  const [bold, medium] = await Promise.all([
    readFile(join(fontDir, "Pretendard-Bold.otf")),
    readFile(join(fontDir, "Pretendard-Medium.otf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F7F6F3",
          color: "#171717",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FF4B35" }} />
          WHERE TO?
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1.1 }}>예산에 맞는</div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1.1 }}>
            <span style={{ color: "#FF4B35" }}>해외여행지</span>&nbsp;찾기
          </div>
          <div style={{ marginTop: 32, fontSize: 32, fontWeight: 500, color: "#5f5f5c", letterSpacing: "-0.02em" }}>
            {`${destinationSummaries.length}개 해외여행지 · 예상 경비 · 월별 날씨 · 여행지 비교`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: "#5f5f5c" }}>www.whereto.co.kr</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Pretendard", data: bold, weight: 700, style: "normal" },
        { name: "Pretendard", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
