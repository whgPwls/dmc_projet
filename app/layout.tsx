import type { Metadata, Viewport } from "next";
import { feedAlternates, siteConfig } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    // lib/seo.ts TITLE_SUFFIX와 같게 유지
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // 페이지가 openGraph·twitter를 지정하지 않을 때(404 등)의 기본값. 일반 페이지는 lib/seo.ts pageMetadata로 전부 지정한다.
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
  alternates: {
    types: feedAlternates,
  },
  verification: {
    other: {
      "naver-site-verification": "bba08d61ae2e1a4bc7c862003e0278aae24cdf24",
    },
  },
  // canonical은 하위 페이지로 상속되므로 레이아웃에 두지 않고 각 페이지에서 자기 경로로 지정한다.
};

export const viewport: Viewport = {
  themeColor: "#f7f7f5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <head>
        {/* Google AdSense — 모든 페이지 <head>에 그대로 들어가도록 next/script가 아닌 일반 script로 둔다 */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsenseClient}`}
          crossOrigin="anonymous"
        />
        {/* Google 태그 (Google 태그 관리자) — 모든 페이지 <head>에 받은 코드 그대로 넣는다 */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${siteConfig.gtmId}`} />
        {/*
          애드센스(adsbygoogle.js)는 하이드레이션 전에 문서 맨 앞 script 앞에 자기 스크립트(show_ads_impl.js)를 끼워 넣는다.
          React가 그 스크립트를 이 인라인 태그로 착각해 속성이 다르다는 경고를 내므로 경고만 끈다.
          이 코드는 HTML을 읽을 때 이미 실행되므로 하이드레이션 결과와 상관없이 동작한다.
        */}
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {/* JS가 꺼져 있어도 스크롤 등장 콘텐츠가 보이도록 */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
