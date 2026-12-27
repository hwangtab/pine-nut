import type { Metadata } from "next";
import SongcampPage from "@/components/songcamp/SongcampPage";
import { OG_SITE, localeAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import { SONGCAMP_COPY } from "@/lib/songcamp-copy";
import {
  SONGCAMP_EN_PATH,
  SONGCAMP_KO_PATH,
  SONGCAMP_ORG_URL,
  SONGCAMP_START,
  SONGCAMP_END,
  isSongcampClosed,
} from "@/lib/songcamp";

export const dynamic = "force-dynamic";

const copy = SONGCAMP_COPY.ko;
const pageUrl = `${SITE_URL}${SONGCAMP_KO_PATH}`;

export const metadata: Metadata = {
  alternates: localeAlternates(SONGCAMP_KO_PATH, SONGCAMP_EN_PATH),
  title: copy.pageTitle,
  description: copy.metaDescription,
  openGraph: {
    ...OG_SITE,
    title: copy.ogTitle,
    description: copy.ogDescription,
    url: pageUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: copy.ogTitle,
    description: copy.ogDescription,
  },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "풍천리 송캠프",
  startDate: SONGCAMP_START.toISOString(),
  endDate: SONGCAMP_END.toISOString(),
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "ko",
  url: pageUrl,
  description: copy.metaDescription,
  isAccessibleForFree: true,
  location: {
    "@type": "Place",
    name: "풍천리",
    address: {
      "@type": "PostalAddress",
      streetAddress: "화촌면 풍천리",
      addressLocality: "홍천군",
      addressRegion: "강원특별자치도",
      addressCountry: "KR",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "예술해방전선",
    url: SONGCAMP_ORG_URL,
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "KRW",
    availability: "https://schema.org/InStock",
    url: `${pageUrl}#apply`,
  },
};

export default function SongcampKoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c") }}
      />
      <SongcampPage locale="ko" closed={isSongcampClosed()} />
    </>
  );
}
