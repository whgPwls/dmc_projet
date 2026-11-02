import type { Metadata } from "next";
import Link from "next/link";
import { feedAlternates, siteConfig } from "@/lib/site";
import { POLICY_EFFECTIVE_DATE, footerValue } from "@/data/footer";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "이용약관",
  description: `${siteConfig.name} 서비스 이용 조건, 제공 정보의 성격과 책임 범위, 광고 게재, 저작권에 관한 약관입니다.`,
  alternates: { canonical: "/terms", types: feedAlternates },
};

export default function TermsPage() {
  const operator = footerValue("상호") || siteConfig.name;

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Terms of Service" title="이용약관">
        <p>
          이 약관은 {operator}(이하 ‘운영자’)가 제공하는 {siteConfig.name} 웹사이트(이하 ‘서비스’)의 이용 조건과 운영자·이용자의 권리와
          의무를 정합니다.
        </p>
        <p className="mt-3 text-[14px]">시행일: {POLICY_EFFECTIVE_DATE}</p>
      </PageHeader>

      <Section id="effect" no="01" title="약관의 효력과 변경">
        <div className="doc">
          <ol>
            <li>이 약관은 서비스 화면에 게시함으로써 효력이 생기며, 서비스를 이용하는 모든 이용자에게 적용됩니다.</li>
            <li>운영자는 관련 법령을 어기지 않는 범위에서 약관을 바꿀 수 있으며, 바꾸는 경우 시행 7일 전부터 이 페이지에 알립니다.</li>
            <li>바뀐 약관에 동의하지 않는 이용자는 서비스 이용을 중단할 수 있습니다.</li>
          </ol>
        </div>
      </Section>

      <Section id="service" no="02" title="서비스 내용">
        <div className="doc">
          <p>운영자는 다음 서비스를 무료로 제공합니다.</p>
          <ul>
            <li>여행지별 예상 경비, 월별 날씨, 교통, 대표 음식·볼거리 정보</li>
            <li>예산·기간·동행·여행 목적 조건에 따른 여행지 찾기</li>
            <li>여행 경비 시뮬레이션과 여행지 비교</li>
            <li>그 밖에 운영자가 추가로 제공하는 소비 비교 정보</li>
          </ul>
          <p>
            운영자는 서비스 개선을 위해 내용을 추가·변경·중단할 수 있습니다. 설비 점검, 장애 등 부득이한 사유로 서비스가 일시 중단될 수
            있습니다.
          </p>
        </div>
      </Section>

      <Section id="accuracy" no="03" title="제공 정보의 성격">
        <div className="doc">
          <ol>
            <li>
              서비스의 모든 정보는 여행 계획을 돕기 위한 <strong>참고 자료</strong>이며, 특정 여행지·상품·업체에 대한 권유나 보증이 아닙니다.
            </li>
            <li>
              가격·환율·운행 정보 등은 수시로 바뀌며, 화면에 <strong>‘샘플’</strong>로 표시된 값은 실제 정보가 아닌 예시 값입니다. 데이터의
              상태 구분은 <Link href="/about/data">데이터 출처와 기준</Link>에서 확인할 수 있습니다.
            </li>
            <li>예약·결제 등 중요한 결정 전에는 항공사·숙박업체·정부 기관 등 공식 채널에서 최신 정보를 직접 확인해야 합니다.</li>
          </ol>
        </div>
      </Section>

      <Section id="duty" no="04" title="이용자의 의무">
        <div className="doc">
          <p>이용자는 다음 행위를 해서는 안 됩니다.</p>
          <ul>
            <li>자동화된 수단으로 서비스의 콘텐츠를 대량 수집하거나 서버에 과도한 부하를 주는 행위</li>
            <li>서비스의 콘텐츠를 운영자의 허락 없이 복제·배포·상업적으로 이용하는 행위</li>
            <li>광고를 부정한 방법으로 클릭하거나 노출 수를 조작하는 행위</li>
            <li>서비스의 정상적인 운영을 방해하는 행위</li>
          </ul>
        </div>
      </Section>

      <Section id="ads" no="05" title="광고 게재">
        <div className="doc">
          <ol>
            <li>운영자는 서비스 운영을 위해 서비스 화면에 Google AdSense 등 제3자 광고를 게재할 수 있습니다.</li>
            <li>광고 내용과 광고를 통해 연결되는 사이트·상품에 대한 책임은 해당 광고주에게 있으며, 운영자는 이용자와 광고주 사이의 거래에 관여하지 않습니다.</li>
            <li>광고와 관련한 쿠키 사용은 <Link href="/privacy">개인정보처리방침</Link>에서 안내합니다.</li>
          </ol>
        </div>
      </Section>

      <Section id="copyright" no="06" title="저작권">
        <div className="doc">
          <ol>
            <li>서비스에서 운영자가 작성한 글, 편집 구성, 디자인에 대한 저작권은 운영자에게 있습니다.</li>
            <li>여행지 이미지 등 제3자의 저작물은 각 저작권자의 라이선스에 따라 사용하며, 촬영자와 출처를 함께 표기합니다.</li>
            <li>출처를 밝히고 원문 링크를 거는 방식의 비상업적 인용은 허용합니다.</li>
          </ol>
        </div>
      </Section>

      <Section id="links" no="07" title="외부 링크">
        <div className="doc">
          <p>
            서비스에는 출처 확인 등을 위해 외부 사이트로 연결되는 링크가 포함될 수 있습니다. 외부 사이트의 내용과 개인정보 처리는 해당 사이트의
            정책을 따르며, 운영자는 이에 대해 책임지지 않습니다.
          </p>
        </div>
      </Section>

      <Section id="liability" no="08" title="책임의 제한">
        <div className="doc">
          <ol>
            <li>운영자는 무료로 제공되는 서비스의 정보를 이용자가 활용해 생긴 손해에 대해, 운영자의 고의 또는 중대한 과실이 없는 한 책임지지 않습니다.</li>
            <li>천재지변, 통신 장애 등 운영자가 통제할 수 없는 사유로 서비스를 제공하지 못한 경우 책임이 면제됩니다.</li>
          </ol>
        </div>
      </Section>

      <Section id="law" no="09" title="준거법과 관할">
        <div className="doc">
          <p>
            이 약관은 대한민국 법률에 따라 해석되며, 서비스 이용과 관련해 분쟁이 생기면 「민사소송법」에 따른 관할 법원에서 해결합니다. 문의는{" "}
            <Link href="/contact">문의하기</Link>를 이용해 주세요.
          </p>
          <p>
            <strong>부칙</strong> — 이 약관은 {POLICY_EFFECTIVE_DATE}부터 시행합니다.
          </p>
        </div>
      </Section>
    </Container>
  );
}
