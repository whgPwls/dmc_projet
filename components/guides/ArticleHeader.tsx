import Link from "next/link";
import { absoluteUrl, siteConfig } from "@/lib/site";
import type { Article } from "@/data/articles";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

/** 가이드 글 상단: 위치 표시 · 제목 · 작성일, 그리고 Article·BreadcrumbList 구조화 데이터 */
export function ArticleHeader({ article, children }: { article: Article; children: React.ReactNode }) {
  const path = `/guides/${article.slug}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.title,
              description: article.description,
              datePublished: article.publishedAt,
              dateModified: article.updatedAt,
              inLanguage: "ko-KR",
              mainEntityOfPage: absoluteUrl(path),
              author: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl("/") },
              publisher: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl("/") },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "홈", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "여행 가이드", item: absoluteUrl("/guides") },
                { "@type": "ListItem", position: 3, name: article.title, item: absoluteUrl(path) },
              ],
            },
          ],
        }}
      />
      <nav aria-label="현재 위치" className="mb-8 text-[13px] text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-ink">
              홈
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/guides" className="hover:text-ink">
              여행 가이드
            </Link>
          </li>
        </ol>
      </nav>
      <PageHeader eyebrow="Travel guide" title={article.title}>
        {children}
        <p className="mt-4 text-[13px] leading-6">
          작성 {article.publishedAt}
          {article.updatedAt !== article.publishedAt && ` · 수정 ${article.updatedAt}`} · 금액·여행지 목록은 조사일 기준 추정치로 자동
          계산됩니다.
        </p>
      </PageHeader>
    </>
  );
}
