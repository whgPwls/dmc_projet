/** 구조화 데이터. `<`를 이스케이프해 문자열 안의 태그로 스크립트가 끊기는 것을 막는다. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
