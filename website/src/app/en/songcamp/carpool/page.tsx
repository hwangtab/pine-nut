import type { Metadata } from "next";
import SongcampCarpoolPage from "@/components/songcamp/SongcampCarpoolPage";
import { getPublicCarpoolEvent } from "@/lib/data/carpool-events";
import { OG_SITE_EN, englishAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import {
  SONGCAMP_CARPOOL_EN_PATH,
  SONGCAMP_CARPOOL_EVENT_KEY,
  SONGCAMP_CARPOOL_KO_PATH,
} from "@/lib/songcamp";

// 좌석 예약 현황이 바로 반영되도록 요청마다 최신 좌석 정보를 서버에서 읽는다.
export const dynamic = "force-dynamic";

const pageUrl = `${SITE_URL}${SONGCAMP_CARPOOL_EN_PATH}`;
const title = "Song Camp Carpool — Seoul departure, Jan 9";
const description =
  "Departing at 10:00 AM on Saturday, January 9 from Yeonsinnae Station and Hyangrin Church near Gwanghwamun. Choose a vehicle and seat to ride to Pungcheon-ri.";

export const metadata: Metadata = {
  alternates: englishAlternates(SONGCAMP_CARPOOL_EN_PATH, SONGCAMP_CARPOOL_KO_PATH),
  title,
  description,
  openGraph: {
    ...OG_SITE_EN,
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

export default async function SongcampCarpoolEnPage() {
  const result = await getPublicCarpoolEvent(SONGCAMP_CARPOOL_EVENT_KEY);
  return <SongcampCarpoolPage locale="en" initialData={result.ok ? result.data : null} />;
}
