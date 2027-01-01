import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import SongcampCarpoolBoard from "@/components/songcamp/SongcampCarpoolBoard";
import type { PublicCarpoolEvent } from "@/lib/carpool-events";
import { Sparkle, WashiTape } from "@/components/songcamp/SongcampDoodles";
import {
  SONGCAMP_CARPOOL_EN_PATH,
  SONGCAMP_CARPOOL_KO_PATH,
  SONGCAMP_EN_PATH,
  SONGCAMP_KO_PATH,
  SONGCAMP_OPEN_CHAT_URL,
  type SongcampLocale,
} from "@/lib/songcamp";

const COPY = {
  ko: {
    back: "풍천리 송캠프로 돌아가기",
    langLabel: "English",
    eyebrow: "송캠프 카풀",
    title: "같이 타고 가요",
    lead: "1월 9일(토) 오전 10시, 연신내역과 광화문 향린교회 앞에서 출발합니다. 차량과 좌석을 골라 신청해주세요.",
    facts: ["1월 9일(토) 오전 10시 출발", "연신내역 · 광화문 향린교회 앞", "참가비 없음 · 좌석 무료"],
    contact: "문의·변경은 오픈채팅으로",
  },
  en: {
    back: "Back to Pungcheon-ri Song Camp",
    langLabel: "한국어",
    eyebrow: "SONG CAMP CARPOOL",
    title: "Ride together",
    lead: "Departing at 10:00 AM on Saturday, January 9 from Yeonsinnae Station and Hyangrin Church near Gwanghwamun. Choose a vehicle and seat to book.",
    facts: ["Departs Sat, Jan 9 at 10:00 AM", "Yeonsinnae Station · Hyangrin Church, Gwanghwamun", "Free to ride"],
    contact: "Questions or changes: open chat",
  },
} as const;

export default function SongcampCarpoolPage({
  locale,
  initialData = null,
}: {
  locale: SongcampLocale;
  initialData?: PublicCarpoolEvent | null;
}) {
  const copy = COPY[locale];
  const langHref = locale === "en" ? SONGCAMP_CARPOOL_KO_PATH : SONGCAMP_CARPOOL_EN_PATH;
  const backHref = locale === "en" ? SONGCAMP_EN_PATH : SONGCAMP_KO_PATH;

  return (
    <div className="min-h-screen bg-[#FFF8E8] text-[#111]">
      <section className="relative overflow-hidden bg-[#FFE24A] px-4 pb-12 pt-28 sm:px-6 sm:pb-14 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rotate-12 opacity-25"
          style={{
            backgroundImage: "radial-gradient(#111 1.25px, transparent 1.25px)",
            backgroundSize: "9px 9px",
          }}
        />
        <Sparkle className="songcamp-float absolute right-[12%] top-24 hidden h-9 w-9 lg:block" color="#FF4D8D" />
        <div className="relative mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={backHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#111] px-4 py-1.5 text-sm font-bold text-[#FFE24A] shadow-[3px_3px_0_0_#FF4D8D] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {copy.back}
            </Link>
            <Link
              href={langHref}
              hrefLang={locale === "ko" ? "en" : "ko"}
              className="inline-flex min-h-[40px] items-center rounded-full border-2 border-[#111] bg-[#FFF8E8] px-4 py-1.5 text-xs font-bold text-[#111] shadow-[3px_3px_0_0_#111] transition-colors hover:bg-[#5CE1E6]"
            >
              {copy.langLabel}
            </Link>
          </div>

          <p className="mt-8 inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-[#111] bg-[#111] px-3.5 py-1 font-punk-block text-xs tracking-[0.14em] text-[#FFE24A] shadow-[3px_3px_0_0_#FF4D8D] sm:text-base">
            <Sparkle className="h-3.5 w-3.5" color="#FF4D8D" />
            {copy.eyebrow}
          </p>
          <h1
            className={`mt-4 break-keep leading-[0.98] text-[#111] ${
              locale === "en"
                ? "font-punk-block text-[3.2rem] uppercase tracking-[0.01em] sm:text-[4.4rem]"
                : "font-punk-display text-5xl tracking-[-0.02em] sm:text-6xl"
            }`}
          >
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl break-keep text-[16px] font-medium leading-relaxed text-[#111]/85 sm:text-[17px]">
            {copy.lead}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {copy.facts.map((fact) => (
              <li
                key={fact}
                className="rounded-full border-2 border-[#111] bg-[#FFF8E8] px-3.5 py-1.5 text-sm font-bold text-[#111] shadow-[2px_2px_0_0_#111]"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <SongcampCarpoolBoard locale={locale} initialData={initialData} />

          <div className="relative mt-10 rounded-[24px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[6px_6px_0_0_#111] sm:p-6">
            <WashiTape tone="cyan" className="-top-3 left-7 h-5 w-20 -rotate-3" />
            <p className="break-keep text-sm font-medium leading-relaxed text-[#111]/75">
              {locale === "en"
                ? "This carpool is for Song Camp participants. If you haven’t applied to the camp yet, apply first."
                : "카풀은 송캠프 참가자를 위한 좌석입니다. 아직 캠프 신청 전이라면 먼저 참가 신청을 해주세요."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={backHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border-[3px] border-[#111] bg-[#FFE24A] px-5 py-2.5 text-sm font-bold text-[#111] shadow-[4px_4px_0_0_#111] transition-all hover:-translate-y-0.5"
              >
                {copy.back}
              </Link>
              <a
                href={SONGCAMP_OPEN_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-[3px] border-[#111] bg-[#111] px-5 py-2.5 text-sm font-bold text-[#FFE24A] shadow-[4px_4px_0_0_#FF4D8D] transition-all hover:-translate-y-0.5"
              >
                {copy.contact}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
