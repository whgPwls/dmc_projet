import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { POLICY_EFFECTIVE_DATE, footerValue } from "@/data/footer";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({
  title: "개인정보처리방침",
  description: `${siteConfig.name}가 수집하는 개인정보 항목과 이용 목적, 쿠키와 Google 광고, 맞춤형 광고 거부 방법, 개인정보 보호책임자를 안내합니다.`,
  path: "/privacy",
});

/** 값이 비어 있으면 자리 표시 문구 */
const orPending = (v: string) => v || "등록 예정";

export default function PrivacyPage() {
  const operator = footerValue("상호") || siteConfig.name;
  const email = footerValue("이메일");

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Privacy Policy" title="개인정보처리방침">
        <p>
          {operator}(이하 ‘사이트’)는 「개인정보 보호법」 등 관련 법령을 지키며, 이용자의 개인정보를 보호하기 위해 다음과 같이
          개인정보처리방침을 둡니다.
        </p>
        <p className="mt-3 text-[14px]">시행일: {POLICY_EFFECTIVE_DATE}</p>
      </PageHeader>

      <Section id="collect" no="01" title="수집하는 개인정보">
        <div className="doc">
          <p>
            사이트는 <strong>회원가입 없이</strong> 이용할 수 있으며, 이름·연락처 등 개인을 식별할 수 있는 정보를 입력받지 않습니다. 여행 조건
            찾기에 입력한 예산·기간 등은 결과 계산에만 쓰이며, 별도로 저장하거나 이용자와 연결하지 않습니다.
          </p>
          <p>다만 다음 정보가 수집될 수 있습니다.</p>
          <ul>
            <li>
              <strong>문의 시:</strong> 이메일 주소, 이름(선택), 문의 내용
            </li>
            <li>
              <strong>서비스 이용 과정에서 자동으로:</strong> 접속 IP 주소, 접속 일시, 브라우저·기기 정보, 방문 페이지 기록, 쿠키
            </li>
          </ul>
          <p>Google 애널리틱스로 방문 기록을 모읍니다.</p>
        </div>
      </Section>

      <Section id="purpose" no="02" title="이용 목적">
        <div className="doc">
          <ul>
            <li>문의에 대한 확인과 답변</li>
            <li>서비스 안정성 확보, 오류 확인, 부정 이용 방지</li>
            <li>방문 통계 분석을 통한 서비스 개선</li>
            <li>광고 게재 (아래 ‘쿠키와 광고’ 참고)</li>
          </ul>
        </div>
      </Section>

      <Section id="retention" no="03" title="보유 기간과 파기">
        <div className="doc">
          <ul>
            <li>문의 내용: 답변 완료 후 1년간 보관한 뒤 파기합니다. (같은 문의의 재확인 목적)</li>
            <li>접속 기록: 호스팅·분석 서비스 제공자의 보관 정책에 따라 보관 후 삭제됩니다.</li>
          </ul>
          <p>
            보유 기간이 지나거나 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는
            분쇄합니다. 다른 법령에서 보관을 요구하는 경우에는 그 기간 동안 별도로 보관합니다.
          </p>
        </div>
      </Section>

      <Section id="third-party" no="04" title="제3자 제공과 처리 위탁">
        <div className="doc">
          <p>
            사이트는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거가 있거나 수사기관이 법령에 정한 절차에 따라 요청하는
            경우는 예외로 합니다.
          </p>
          <p>서비스 운영을 위해 다음 업체의 서비스를 이용하며, 이 과정에서 접속 정보가 해당 업체의 서버(국외 포함)에서 처리될 수 있습니다.</p>
          <ul>
            <li>
              <strong>Vercel Inc.</strong> (미국) — 웹사이트 호스팅, 접속 기록 처리
            </li>
            <li>
              <strong>Google LLC</strong> (미국) — 광고 게재(Google AdSense), 쿠키를 통한 광고 효과 측정, 방문 통계 분석(Google 애널리틱스)
            </li>
          </ul>
        </div>
      </Section>

      <Section id="cookies" no="05" title="쿠키와 광고">
        <div className="doc">
          <p>
            쿠키는 웹사이트가 이용자의 브라우저에 저장하는 작은 텍스트 파일입니다. 사이트에는 <strong>Google AdSense</strong> 광고가 게재될 수
            있으며, 이와 관련해 다음 사항을 알려드립니다.
          </p>
          <ul>
            <li>Google을 포함한 제3자 공급업체는 쿠키를 사용하여 이용자가 이 사이트나 다른 웹사이트를 이전에 방문한 기록을 바탕으로 광고를 게재합니다.</li>
            <li>
              Google은 광고 쿠키를 사용하여 이용자가 이 사이트 및 인터넷의 다른 사이트를 방문한 기록을 바탕으로 Google과 파트너가 이용자에게 맞는
              광고를 게재할 수 있도록 합니다.
            </li>
            <li>
              이용자는{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google 광고 설정
              </a>
              에서 맞춤형 광고를 사용하지 않도록 설정할 수 있습니다. 또한{" "}
              <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">
                www.aboutads.info
              </a>
              에서 맞춤형 광고에 사용되는 제3자 공급업체의 쿠키를 거부할 수 있습니다.
            </li>
            <li>
              Google이 파트너 사이트에서 수집한 정보를 어떻게 사용하는지는{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                Google 파트너 사이트 정보 사용 방식
              </a>
              에서 확인할 수 있습니다.
            </li>
          </ul>
          <p>
            <strong>쿠키 거부 방법:</strong> 브라우저 설정에서 쿠키 저장을 거부하거나 삭제할 수 있습니다. (Chrome: 설정 › 개인정보 보호 및
            보안 › 서드 파티 쿠키 / Safari: 설정 › 개인정보 보호 / Edge: 설정 › 쿠키 및 사이트 권한) 쿠키를 거부해도 사이트 이용에는 제한이
            없으나, 이용자의 관심사와 관계없는 광고가 표시될 수 있습니다.
          </p>
        </div>
      </Section>

      <Section id="rights" no="06" title="이용자의 권리">
        <div className="doc">
          <p>
            이용자는 언제든지 자신의 개인정보에 대해 열람·정정·삭제·처리 정지를 요청할 수 있습니다. 아래 개인정보 보호책임자에게 이메일로
            요청하시면 지체 없이 조치하겠습니다. 만 14세 미만 아동의 문의는 받지 않습니다.
          </p>
        </div>
      </Section>

      <Section id="security" no="07" title="안전성 확보 조치">
        <div className="doc">
          <ul>
            <li>모든 접속은 HTTPS로 암호화해 전송합니다.</li>
            <li>문의 메일은 운영자만 접근할 수 있는 계정에서 관리합니다.</li>
            <li>개인정보를 필요한 최소한으로만 수집합니다.</li>
          </ul>
        </div>
      </Section>

      <Section id="officer" no="08" title="개인정보 보호책임자">
        <dl className="divide-y divide-line rounded-card border border-line bg-surface text-[15px]">
          <div className="flex flex-col gap-1 p-5 sm:flex-row sm:gap-6">
            <dt className="w-28 shrink-0 font-semibold">책임자</dt>
            <dd className="text-muted">{orPending(footerValue("대표"))}</dd>
          </div>
          <div className="flex flex-col gap-1 p-5 sm:flex-row sm:gap-6">
            <dt className="w-28 shrink-0 font-semibold">이메일</dt>
            <dd className="text-muted">{orPending(email)}</dd>
          </div>
        </dl>
        <div className="doc mt-6">
          <p>개인정보 침해에 대한 신고나 상담이 필요하면 아래 기관에 문의할 수 있습니다.</p>
          <ul>
            <li>개인정보침해신고센터 (privacy.kisa.or.kr / 국번 없이 118)</li>
            <li>개인정보분쟁조정위원회 (www.kopico.go.kr / 1833-6972)</li>
            <li>대검찰청 사이버수사과 (www.spo.go.kr / 국번 없이 1301)</li>
            <li>경찰청 사이버수사국 (ecrm.police.go.kr / 국번 없이 182)</li>
          </ul>
        </div>
      </Section>

      <Section id="changes" no="09" title="방침의 변경">
        <div className="doc">
          <p>
            이 방침의 내용이 바뀌면 시행 7일 전부터 이 페이지를 통해 알립니다. 이용약관은 <Link href="/terms">이용약관</Link>에서 확인할 수
            있습니다.
          </p>
          <p>
            <strong>시행일: {POLICY_EFFECTIVE_DATE}</strong>
          </p>
        </div>
      </Section>
    </Container>
  );
}
