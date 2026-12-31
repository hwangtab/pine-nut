import type { Metadata } from "next";
import SongcampCarpoolPage from "@/components/songcamp/SongcampCarpoolPage";
import { OG_SITE, localeAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import {
  SONGCAMP_CARPOOL_EN_PATH,
  SONGCAMP_CARPOOL_KO_PATH,
} from "@/lib/songcamp";

const pageUrl = `${SITE_URL}${SONGCAMP_CARPOOL_KO_PATH}`;
const title = "송캠프 카풀 — 1월 9일(토) 서울 출발";
const description =
  "1월 9일(토) 오전 10시, 연신내역과 광화문 향린교회 앞에서 풍천리로 함께 출발합니다. 차량과 좌석을 골라 신청해주세요.";

export const metadata: Metadata = {
  alternates: localeAlternates(SONGCAMP_CARPOOL_KO_PATH, SONGCAMP_CARPOOL_EN_PATH),
  title,
  description,
  openGraph: {
    ...OG_SITE,
    title,
    description,
    url: pageUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function SongcampCarpoolKoPage() {
  return <SongcampCarpoolPage locale="ko" />;
}
