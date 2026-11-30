import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { articles } from "@/data/articles";
import { destinationSummaries, getDestinationImage } from "@/data/travel/destinations";
import { destinationGuides } from "@/data/travel/guides";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({
  title: "여행 가이드",
  description:
    "예산별·월별 해외여행지 추천 글과, 여행지마다 직접 정리한 추천 일정·여행 팁·주의할 점을 모았습니다.",
  path: "/guides",
});

export default function GuidesPage() {
  const destinationsWithGuide = destinationSummaries.filter((s) => destinationGuides[s.slug]);

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Travel guide" title="여행 가이드">
        <p>
          숫자만으로는 알기 어려운 내용을 글로 정리했습니다. 예산과 계절에 맞는 여행지를 고르는 법, 그리고 여행지마다 동선·숙소 고르는 법·주의할
          점을 담은 가이드를 볼 수 있습니다.
        </p>
      </PageHeader>

      <Section id="articles" no="01" title="여행지 고르기">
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
      </Section>

      <Section id="destinations" no="02" title="여행지별 가이드">
        <p className="mb-6 text-[15px] leading-7 text-muted">
          추천 일정과 여행 팁, 주의할 점을 직접 정리한 여행지입니다. 가이드는 계속 늘려가고 있습니다.
        </p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinationsWithGuide.map((s) => {
            const img = getDestinationImage(s.slug);
            return (
              <li key={s.slug}>
                <Link href={`/travel/${s.slug}#plan`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-subtle">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                    {s.nameEn} · {s.country}
                  </p>
                  <p className="mt-1 text-[20px] font-bold tracking-[-0.04em] underline-offset-4 group-hover:underline">{s.name}</p>
                  <p className="mt-1 text-[14px] text-muted">{s.tagline}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </Container>
  );
}
