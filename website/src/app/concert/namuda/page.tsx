import type { Metadata } from "next";
import NamudaPage from "@/components/namuda/NamudaPage";
import { OG_SITE, localeAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import { NAMUDA_EN_PATH, NAMUDA_KO_PATH } from "@/lib/namuda";

// 회차·라인업이 관리자 확정으로 바로 바뀌므로 요청마다 최신 DB를 읽는다.
export const dynamic = "force-dynamic";

const pageUrl = `${SITE_URL}${NAMUDA_KO_PATH}`;
const title = "우리가 나무다 — 매주 토요일 풍천리 문화제 출연 신청";
const description =
  "매주 토요일 풍천리 마을회관 앞에서 열리는 문화제 ‘우리가 나무다’. 회차마다 5팀까지 출연 신청을 받고, 확정된 라인업과 시간을 공개합니다.";

export const metadata: Metadata = {
  alternates: localeAlternates(NAMUDA_KO_PATH, NAMUDA_EN_PATH),
  title,
  description,
  openGraph: {
    ...OG_SITE,
    title,
    description,
    url: pageUrl,
    images: [
      {
        url: `${SITE_URL}/images/concert/real-rally.jpg`,
        width: 1920,
        height: 1080,
        alt: "풍천리에서 모인 사람들과 문화제 현장",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/images/concert/real-rally.jpg`],
  },
};

export default function NamudaKoPage() {
  return <NamudaPage locale="ko" />;
}
