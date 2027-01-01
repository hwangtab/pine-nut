import type { Metadata } from "next";
import NamudaPage from "@/components/namuda/NamudaPage";
import { OG_SITE_EN, englishAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import { NAMUDA_EN_PATH, NAMUDA_KO_PATH } from "@/lib/namuda";

export const dynamic = "force-dynamic";

const pageUrl = `${SITE_URL}${NAMUDA_EN_PATH}`;
const title = "We Are the Trees — Weekly Saturday cultural gathering in Pungcheon-ri";
const description =
  "A weekly Saturday cultural gathering at Pungcheon-ri Village Hall. Up to five performing teams apply for each Saturday; confirmed lineups and times are published here.";

export const metadata: Metadata = {
  alternates: englishAlternates(NAMUDA_EN_PATH, NAMUDA_KO_PATH),
  title,
  description,
  openGraph: {
    ...OG_SITE_EN,
    title,
    description,
    url: pageUrl,
    images: [
      {
        url: `${SITE_URL}/images/concert/real-rally.jpg`,
        width: 1920,
        height: 1080,
        alt: "People gathered for the Pungcheon-ri cultural gathering",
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

export default function NamudaEnPage() {
  return <NamudaPage locale="en" />;
}
