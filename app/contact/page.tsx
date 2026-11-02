import type { Metadata } from "next";
import Link from "next/link";
import { feedAlternates, siteConfig } from "@/lib/site";
import { footerValue } from "@/data/footer";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "문의하기",
  description: `${siteConfig.name} 운영자에게 정보 오류 제보, 데이터 정정 요청, 제휴·광고, 저작권 관련 문의를 보내는 방법을 안내합니다.`,
  alternates: { canonical: "/contact", types: feedAlternates },
};

const topics = [
  { title: "정보 오류 제보", body: "가격·날씨·교통 정보가 실제와 다르거나 오래된 경우. 해당 페이지 주소와 확인한 출처를 함께 보내주시면 빠르게 반영합니다." },
  { title: "기능 오류·개선 제안", body: "화면이 깨지거나 계산 결과가 이상한 경우, 또는 추가되었으면 하는 여행지·기능이 있는 경우." },
  { title: "저작권·게시 중단 요청", body: "사이트에 사용된 이미지·글에 대한 권리 문제. 권리자임을 확인할 수 있는 자료와 대상 페이지 주소를 함께 보내주세요." },
  { title: "제휴·광고 문의", body: "콘텐츠 제휴, 데이터 제공 등. 광고주는 콘텐츠 내용이나 조건 일치도 계산에 관여할 수 없습니다." },
];

export default function ContactPage() {
  const email = footerValue("이메일");
  const hours = footerValue("문의 시간");

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Contact" title="문의하기">
        <p>정보 오류 제보, 개선 제안, 제휴 문의 등 무엇이든 이메일로 보내주세요. 보내주신 내용은 운영자가 직접 확인합니다.</p>
      </PageHeader>

      <Section id="channel" no="01" title="연락처">
        <dl className="divide-y divide-line rounded-card border border-line bg-surface text-[15px]">
          <div className="flex flex-col gap-1 p-6 sm:flex-row sm:gap-6">
            <dt className="w-28 shrink-0 font-semibold">이메일</dt>
            <dd>
              {email ? (
                <a href={`mailto:${email}`} className="underline underline-offset-2">
                  {email}
                </a>
              ) : (
                <span className="text-muted">등록 예정</span>
              )}
            </dd>
          </div>
          <div className="flex flex-col gap-1 p-6 sm:flex-row sm:gap-6">
            <dt className="w-28 shrink-0 font-semibold">답변 시간</dt>
            <dd className="text-muted">{hours || "영업일 기준 3일 이내에 답변드립니다."}</dd>
          </div>
        </dl>
      </Section>

      <Section id="topics" no="02" title="문의 유형">
        <ul className="grid gap-4 sm:grid-cols-2">
          {topics.map((t) => (
            <li key={t.title} className="rounded-card border border-line bg-surface p-6">
              <h3 className="text-[16px] font-bold">{t.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{t.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="privacy" no="03" title="개인정보 안내">
        <div className="doc">
          <p>
            문의 처리를 위해 보내주신 이메일 주소와 문의 내용만 사용하며, 답변 외의 목적으로 쓰지 않습니다. 자세한 내용은{" "}
            <Link href="/privacy">개인정보처리방침</Link>을 확인해 주세요.
          </p>
        </div>
      </Section>
    </Container>
  );
}
