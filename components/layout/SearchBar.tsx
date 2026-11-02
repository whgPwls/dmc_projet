import Form from "next/form";
import { Search } from "lucide-react";

/** GET /search?q= — JS 없이도 동작하고, JS가 있으면 클라이언트 내비게이션 */
export function SearchBar({
  id,
  className = "",
  size = "sm",
  defaultValue,
}: {
  id: string;
  className?: string;
  size?: "sm" | "lg";
  defaultValue?: string;
}) {
  const lg = size === "lg";
  return (
    <Form action="/search" role="search" className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        여행지·소비 정보 검색
      </label>
      <Search
        aria-hidden
        size={lg ? 20 : 15}
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted ${lg ? "left-5" : "left-3"}`}
      />
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={lg ? "100만원 여행, 2박 3일, 가족 여행…" : "검색"}
        autoComplete="off"
        className={`w-full border border-line text-ink placeholder:text-muted/80 transition-colors focus:border-ink focus:bg-surface focus:outline-none ${
          lg ? "h-13 rounded-card bg-surface pl-13 pr-5 text-[16px]" : "h-9 rounded-ui bg-transparent pl-9 pr-3 text-[13px] hover:border-ink/30"
        }`}
      />
    </Form>
  );
}
