/** 안내·정책 페이지 상단 제목 영역 */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="max-w-3xl pb-14">
      <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">{eyebrow}</p>
      <h1 className="mt-4 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">{title}</h1>
      {children && <div className="mt-6 text-[17px] leading-8 text-muted">{children}</div>}
    </header>
  );
}
