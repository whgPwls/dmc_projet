import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { articles } from "@/data/articles";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = pageMetadata({
  title: "여행 가이드",
  description: "예산별·목적별·월별·비행시간별로 해외여행지를 고르는 법을 정리한 글 모음입니다.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Travel guide" title="여행 가이드">
        <p>숫자만으로는 알기 어려운 내용을 글로 정리했습니다. 예산·목적·시기·비행시간 등 기준별로 여행지를 고르는 법을 볼 수 있습니다.</p>
      </PageHeader>

      <ul className="divide-y divide-line border-y border-line">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/guides/${a.slug}`} className="group block py-6">
              <h3 className="text-[20px] font-bold tracking-[-0.03em] underline-offset-4 group-hover:underline">{a.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{a.description}</p>
              <p className="mt-2 text-[12px] text-muted">{a.updatedAt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
