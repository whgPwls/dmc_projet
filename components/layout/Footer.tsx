import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { liveCategories } from "@/data/categories";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-[20px] font-bold tracking-[-0.04em]">
            WHERE TO?
          </p>
          <p className="mt-3 max-w-sm text-[14px] leading-6 text-muted">{siteConfig.description}</p>
        </div>

        {liveCategories.map((c) => (
          <nav key={c.slug} aria-label={`${c.name} 메뉴`}>
            <p className="text-[13px] font-semibold text-ink">{c.name}</p>
            <ul className="mt-3 space-y-2">
              {c.actions.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className="text-[14px] text-muted hover:text-ink">
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <Container className="flex flex-col gap-3 border-t border-line py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          현재 표시되는 가격은 개발용 <strong className="font-semibold text-ink">샘플 데이터</strong>
          이며 실제 정보가 아닙니다. 날씨는 각국 기상청 평년값입니다.
        </p>
        <Link href="/about/data" className="font-medium text-ink underline underline-offset-4 hover:text-accent-ink">
          데이터 출처와 기준
        </Link>
      </Container>
    </footer>
  );
}
