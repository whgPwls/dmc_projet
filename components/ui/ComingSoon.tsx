import { Container } from "./Container";
import { ButtonLink } from "./ButtonLink";

/** 아직 구현되지 않은 라우트의 자리표시 화면. 해당 STEP에서 실제 페이지로 교체한다. */
export function ComingSoon({
  eyebrow,
  title,
  description,
  step,
}: {
  eyebrow: string;
  title: string;
  description: string;
  step: string;
}) {
  return (
    <Container className="flex flex-1 flex-col justify-center py-24">
      <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">{eyebrow}</p>
      <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">
        {title}
      </h1>
      <p className="mt-5 max-w-lg text-[16px] leading-7 text-muted">{description}</p>
      <p className="mt-8 inline-flex w-fit rounded-full bg-subtle px-4 py-2 text-[13px] font-semibold text-muted">
        준비 중 · {step}
      </p>
      <div className="mt-10">
        <ButtonLink href="/" variant="ghost">
          홈으로
        </ButtonLink>
      </div>
    </Container>
  );
}

export const comingSoonMetadata = { robots: { index: false, follow: true } } as const;
