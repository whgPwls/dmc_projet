import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { NavLinks } from "./NavLinks";
import { SearchBar } from "./SearchBar";
import { MobileNav } from "./MobileNav";

export function Logo() {
  return (
    <Link href="/" className="flex items-baseline gap-px text-[18px] font-bold tracking-[-0.04em]">
      <span>WHERE TO</span>
      <span className="text-accent">?</span>
      <span className="sr-only"> 홈으로</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-8 lg:gap-12">
          <Logo />
          <nav aria-label={`${siteConfig.name} 주요 메뉴`} className="hidden md:block">
            <NavLinks />
          </nav>
        </div>
        <SearchBar id="header-search" className="hidden w-40 md:block lg:w-60" />
        <MobileNav />
      </Container>
    </header>
  );
}
