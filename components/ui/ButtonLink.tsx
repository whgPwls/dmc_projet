import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "accent" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-black",
  accent: "bg-accent text-ink hover:brightness-95",
  ghost: "border border-line bg-surface text-ink hover:border-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          size={18}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
