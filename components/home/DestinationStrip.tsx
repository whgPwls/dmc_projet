import Image from "next/image";
import Link from "next/link";
import { destinationSummaries, getDestinationImage } from "@/data/travel/destinations";
import { Container } from "@/components/ui/Container";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { Reveal } from "@/components/ui/Reveal";

export function DestinationStrip() {
  const total = String(destinationSummaries.length).padStart(2, "0");
  return (
    <section aria-labelledby="dest-title" className="border-t border-line">
      <Container className="pt-16 lg:pt-24">
        <Reveal className="flex items-end justify-between gap-6 border-b border-ink pb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Destinations</p>
            <h2 id="dest-title" className="mt-3 text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold tracking-[-0.04em]">
              지금 둘러볼 수 있는 여행지
            </h2>
          </div>
          <Link href="/travel" className="group hidden shrink-0 text-[14px] font-semibold sm:inline-flex">
            <span className="underline-offset-4 group-hover:underline">전체 보기</span>
            <span aria-hidden className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </Reveal>
      </Container>

      {/* 모바일: 가로 스크롤 / 데스크톱: 4열 */}
      <Container className="pt-8 pb-16 lg:pb-24">
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
          {destinationSummaries.map((d, idx) => {
            const img = getDestinationImage(d.slug);
            return (
              <li key={d.slug} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
                <Reveal delay={idx * 80}>
                  <Link href={`/travel/${d.slug}`} className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-card bg-subtle">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 1024px) 270px, (min-width: 640px) 44vw, 72vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      <span>
                        {d.nameEn} · {d.region}
                      </span>
                      <span className="tabular-nums">
                        {String(idx + 1).padStart(2, "0")}/{total}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[24px] font-bold tracking-[-0.04em] underline-offset-4 group-hover:underline">
                      {d.name}
                    </h3>
                    <p className="mt-1 text-[14px] leading-6 text-muted">{d.tagline}</p>
                    <p className="mt-3 border-t border-line pt-3 text-[12px] text-ink/70">{d.tags.join(" · ")}</p>
                  </Link>
                  <PhotoCredit credit={img.credit} className="mt-2 block text-[10px] text-muted/80" />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
