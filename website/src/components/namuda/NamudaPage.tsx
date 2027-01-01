import Link from "next/link";
import { ExternalLink } from "lucide-react";
import NamudaApplication from "@/components/namuda/NamudaApplication";
import { Flower, MusicNote, Sparkle } from "@/components/songcamp/SongcampDoodles";
import { getNamudaPublicData } from "@/lib/data/namuda";
import {
  NAMUDA_EN_PATH,
  NAMUDA_KO_PATH,
  NAMUDA_OPEN_CHAT_URL,
  type NamudaOccurrence,
} from "@/lib/namuda";
import { SONGCAMP_ORG_URL } from "@/lib/songcamp";

type Locale = "ko" | "en";

const COPY = {
  ko: {
    back: "예술연대",
    lang: "English",
    eyebrow: "매주 토요일 · 풍천리 마을회관 앞",
    title: "우리가 나무다",
    subtitle: "매주 토요일, 풍천리에서 열리는 문화제",
    lead: "점심을 먹고, 공연을 보고, 숲으로 함께 걷습니다. 노래와 춤, 연극, 시 낭독까지 — 이 토요일에 무엇을 보여주고 싶다면 함께해주세요. 회차마다 출연팀은 5팀까지 모십니다.",
    facts: ["매주 토요일 오후 12시 30분", "풍천리 마을회관 앞", "회차당 출연 5팀"],
    contactTitle: "공연 문의",
    contactBody: "출연 신청이나 일정에 대해 궁금한 점은 오픈채팅으로 알려주세요. 확정·대기 안내도 오픈채팅으로 드립니다.",
    chatCta: "오픈채팅으로 문의",
    orgCta: "예술해방전선",
    loadFailed: "공연 일정을 불러오지 못했습니다. 잠시 뒤 다시 확인해주세요.",
  },
  en: {
    back: "Arts & Solidarity",
    lang: "한국어",
    eyebrow: "EVERY SATURDAY · PUNGCHEON-RI VILLAGE HALL",
    title: "We Are the Trees",
    subtitle: "A weekly Saturday cultural gathering in Pungcheon-ri",
    lead: "We share lunch, watch performances, and walk into the forest together. Songs, dance, theatre, poetry — whatever you’d like to share this Saturday, you’re welcome. Each Saturday welcomes up to five performing teams.",
    facts: ["Saturdays at 12:30 PM", "Pungcheon-ri Village Hall", "Up to 5 teams each week"],
    contactTitle: "Performance questions",
    contactBody: "Ask us in the open chat about performing or the schedule. We’ll also share confirmed or waitlisted updates there.",
    chatCta: "Ask in the open chat",
    orgCta: "Art Liberation Front",
    loadFailed: "We couldn’t load the performance schedule. Please check again in a moment.",
  },
} as const;

function upcomingOnly(occurrences: NamudaOccurrence[]): NamudaOccurrence[] {
  // 당일 공연은 하루가 지나기 전까지 남긴다.
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  return occurrences
    .filter((occurrence) => new Date(occurrence.startsAt).getTime() > cutoff)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export default async function NamudaPage({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const data = await getNamudaPublicData();
  const occurrences = upcomingOnly(data.occurrences);
  const languageHref = locale === "en" ? NAMUDA_KO_PATH : NAMUDA_EN_PATH;
  const backHref = locale === "en" ? "/en" : "/concert";

  return (
    <article className="bg-[#FFF8E8] text-[#111]">
      <section className="relative overflow-hidden bg-[#1E3317] px-4 pb-14 pt-28 text-[#FFF8E8] sm:px-6 sm:pb-16 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 82% 28%, rgba(255,226,74,0.2) 0%, transparent 42%), radial-gradient(circle at 12% 88%, rgba(255,77,141,0.18) 0%, transparent 46%)",
          }}
        />
        <Sparkle className="songcamp-float absolute right-[10%] top-24 hidden h-10 w-10 lg:block" color="#FFE24A" />
        <Flower className="songcamp-float absolute bottom-12 left-[5%] hidden h-12 w-12 lg:block" color="#FF8FB8" />
        <MusicNote className="absolute right-[6%] bottom-16 hidden h-10 w-10 rotate-12 lg:block" color="#5CE1E6" />

        <div className="relative mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={backHref}
              className="inline-flex min-h-[40px] items-center rounded-full border-2 border-[#FFF8E8]/70 px-4 py-1.5 text-sm font-bold text-[#FFF8E8] transition-colors hover:bg-white/10"
            >
              ← {copy.back}
            </Link>
            <Link
              href={languageHref}
              hrefLang={locale === "ko" ? "en" : "ko"}
              className="inline-flex min-h-[40px] items-center rounded-full border-2 border-[#111] bg-[#FFF8E8] px-4 py-1.5 text-xs font-bold text-[#111] shadow-[3px_3px_0_0_#FF4D8D] transition-colors hover:bg-[#5CE1E6]"
            >
              {copy.lang}
            </Link>
          </div>

          <p className="mt-8 inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-[#FFF8E8] px-3.5 py-1 font-punk-block text-xs tracking-[0.14em] text-[#FFE24A] sm:text-base">
            <Sparkle className="h-3.5 w-3.5" color="#FF4D8D" />
            {copy.eyebrow}
          </p>

          <h1
            className={`mt-4 break-keep leading-[0.98] ${
              locale === "en"
                ? "font-punk-block text-[3.4rem] uppercase tracking-[0.01em] sm:text-[5rem]"
                : "font-punk-display text-5xl sm:text-6xl md:text-7xl"
            }`}
          >
            {copy.title}
          </h1>
          <p
            className={`mt-3 break-keep text-[#FFF8E8]/90 ${
              locale === "en"
                ? "font-punk-block text-xl uppercase tracking-[0.02em] sm:text-2xl"
                : "font-punk-display text-xl sm:text-2xl"
            }`}
          >
            {copy.subtitle}
          </p>
          <p className="mt-5 max-w-2xl break-keep text-[16px] font-normal leading-relaxed text-[#FFF8E8]/80 sm:text-[17px]">
            {copy.lead}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {copy.facts.map((fact) => (
              <li
                key={fact}
                className="rounded-full border-2 border-[#111] bg-[#FFE24A] px-3.5 py-1.5 text-sm font-bold text-[#111] shadow-[3px_3px_0_0_#FF4D8D]"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          {data.failed && (
            <div className="mb-6 rounded-2xl border-2 border-[#111] bg-[#FFD9E6] px-5 py-4 text-[15px] font-bold text-[#111] shadow-[4px_4px_0_0_#111]">
              {copy.loadFailed}
            </div>
          )}
          <NamudaApplication locale={locale} occurrences={occurrences} lineups={data.lineups} />

          <div className="relative mt-10 rounded-[24px] border-[3px] border-[#111] bg-[#FFE24A] p-5 shadow-[6px_6px_0_0_#111] sm:p-7">
            <Sparkle className="absolute right-6 top-5 h-6 w-6 rotate-12" color="#FF4D8D" />
            <h2
              className={`break-keep text-[#111] ${
                locale === "en"
                  ? "font-punk-block text-2xl uppercase sm:text-3xl"
                  : "font-punk-display text-2xl sm:text-3xl"
              }`}
            >
              {copy.contactTitle}
            </h2>
            <p className="mt-2 max-w-2xl break-keep text-[15px] font-normal leading-relaxed text-[#111]/80">
              {copy.contactBody}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={NAMUDA_OPEN_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border-[3px] border-[#111] bg-[#111] px-5 py-2.5 text-sm font-bold text-[#FFE24A] shadow-[4px_4px_0_0_#FF4D8D] transition-all hover:-translate-y-0.5"
              >
                {copy.chatCta}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SONGCAMP_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border-[3px] border-[#111] bg-[#FFF8E8] px-5 py-2.5 text-sm font-bold text-[#111] shadow-[4px_4px_0_0_#111] transition-all hover:-translate-y-0.5"
              >
                {copy.orgCta}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
