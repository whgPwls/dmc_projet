import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { liveCategories } from "@/data/categories";
import { footerInfo, footerValue, type FooterLink } from "@/data/footer";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FamilySite } from "./FamilySite";

const linkClass = "text-[14px] text-white/60 transition-colors hover:text-white";
const headingClass = "text-[11px] font-semibold tracking-[0.16em] text-white/40 uppercase";

/** href가 비어 있으면 링크 없이 글자만 (정보를 채우기 전 자리 표시) */
function MaybeLink({ link, className = linkClass }: { link: FooterLink; className?: string }) {
  if (!link.href) return <span className={className}>{link.label}</span>;
  const external = /^https?:\/\//.test(link.href);
  return external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export function Footer() {
  const { credit, familySites } = footerInfo;
  const email = footerValue("이메일");
  const guide: FooterLink[] = [
    { label: "사이트 소개", href: "/about" },
    { label: "데이터 출처와 기준", href: "/about/data" },
    { label: "문의하기", href: "/contact" },
    ...footerInfo.policies,
  ];

  return (
    // 전역 포커스 링은 ink색이라 어두운 배경에서 안 보이므로 흰색으로 바꾼다
    <footer className="mt-auto bg-ink text-white [&_:focus-visible]:outline-white">
      {/* CTA — 주황 띠로 푸터의 시작을 표시한다 (바로 위 섹션이 어두운 배경이어도 구분되도록) */}
      <div className="bg-accent text-ink [&_:focus-visible]:outline-ink">
        <Container className="flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:py-12">
          <p className="text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.04em]">
            다음 여행, 조건부터 넣어보세요.
          </p>
          <ButtonLink href="/travel/recommend" className="w-fit shrink-0">
            여행지 찾기
          </ButtonLink>
        </Container>
      </div>

      {/* 브랜드 + 메뉴 */}
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <p className="max-w-sm text-[14px] leading-6 text-white/55 sm:col-span-2 lg:col-span-1">{siteConfig.description}</p>

        {liveCategories.map((c) => (
          <nav key={c.slug} aria-label={`${c.name} 메뉴`}>
            <p className={headingClass}>
              {c.nameEn} · {c.name}
            </p>
            <ul className="mt-4 space-y-2.5">
              {c.actions.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className={linkClass}>
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="안내">
          <p className={headingClass}>Info · 안내</p>
          <ul className="mt-4 space-y-2.5">
            {guide.map((l) => (
              <li key={l.label}>
                <MaybeLink link={l} />
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {/* 데이터 안내 */}
      <Container className="border-t border-white/10 py-5">
        <p className="text-[13px] leading-6 text-white/55">
          가격은 조사일 기준 참고 값이며 예약·구매 시점에 따라 달라집니다. 각 값 아래의 출처와 조사일을 확인하세요. 날씨는 30년 평년값입니다.{" "}
          <Link href="/about/data" className="underline underline-offset-2 hover:text-white">
            데이터 기준
          </Link>
        </p>
      </Container>

      {/* 대형 워드마크 — 헤더 로고와 같은 표기 (물음표만 accent). 바로 아래 줄의 사이트 이름 역할을 한다 */}
      <Container className="border-t border-white/10 pt-10">
        <p aria-hidden className="text-[clamp(2.25rem,6vw,4.5rem)] leading-none font-bold tracking-[-0.05em] select-none">
          WHERE TO<span className="text-accent">?</span>
        </p>
      </Container>

      {/* 맨 아래 줄 — 왼쪽: (위 워드마크) 만든 사람·저작권 / 오른쪽: FAMILY SITE (회사 홈페이지 푸터 형식) */}
      <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5 text-[12px] leading-5">
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-white/60">
            <span>
              <span className="text-white/40">만든 사람</span> {credit.maker}
            </span>
            {email && (
              <span>
                <span className="text-white/40">이메일</span>{" "}
                <a href={`mailto:${email}`} className="transition-colors hover:text-white">
                  {email}
                </a>
              </span>
            )}
          </p>
          <p className="text-white/40">
            © {credit.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        {familySites.length > 0 && <FamilySite sites={familySites} />}
      </Container>
    </footer>
  );
}
