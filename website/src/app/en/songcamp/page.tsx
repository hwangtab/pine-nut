import type { Metadata } from "next";
import SongcampPage from "@/components/songcamp/SongcampPage";
import { englishAlternates, OG_SITE_EN } from "@/lib/seo-alternates";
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

const copy = SONGCAMP_COPY.en;
const pageUrl = `${SITE_URL}${SONGCAMP_EN_PATH}`;

export const metadata: Metadata = {
  alternates: englishAlternates(SONGCAMP_EN_PATH, SONGCAMP_KO_PATH),
  title: copy.pageTitle,
  description: copy.metaDescription,
  openGraph: {
    ...OG_SITE_EN,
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
  name: "Pungcheon-ri Song Camp",
  startDate: SONGCAMP_START.toISOString(),
  endDate: SONGCAMP_END.toISOString(),
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "en",
  url: pageUrl,
  description: copy.metaDescription,
  isAccessibleForFree: true,
  location: {
    "@type": "Place",
    name: "Pungcheon-ri",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pungcheon-ri, Hwachon-myeon",
      addressLocality: "Hongcheon County",
      addressRegion: "Gangwon Province",
      addressCountry: "KR",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Art Liberation Front",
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

export default function SongcampEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c") }}
      />
      <SongcampPage locale="en" closed={isSongcampClosed()} />
    </>
  );
}
