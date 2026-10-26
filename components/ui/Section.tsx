/** 번호 + 제목이 왼쪽, 본문이 오른쪽에 오는 콘텐츠 섹션. id는 제목의 앵커로도 쓰인다. */
export function Section({
  id,
  no,
  title,
  children,
}: {
  id: string;
  no: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-line py-14 lg:grid-cols-[260px_1fr] lg:gap-12">
      <div>
        <p className="text-[13px] font-bold text-accent-ink tabular-nums">{no}</p>
        <h2 id={id} className="mt-2 scroll-mt-24 text-[26px] font-bold tracking-[-0.035em]">
          {title}
        </h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
