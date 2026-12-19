import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Megaphone,
  Ticket,
  Users,
} from "lucide-react";
import { OG_SITE, localeAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import {
  SOLIDARITY_DATE_LABEL,
  SOLIDARITY_DAY1_END,
  SOLIDARITY_DAY1_LABEL,
  SOLIDARITY_DAY1_LINEUP,
  SOLIDARITY_DAY1_TIMETABLE,
  SOLIDARITY_DAY2_END,
  SOLIDARITY_DAY2_LABEL,
  SOLIDARITY_DAY2_LINEUP,
  SOLIDARITY_DAY2_TIMETABLE,
  SOLIDARITY_EMAIL,
  SOLIDARITY_LINEUP,
  SOLIDARITY_PLACE,
  SOLIDARITY_START,
  SOLIDARITY_SUBTITLE,
  SOLIDARITY_TIME_LABEL,
  SOLIDARITY_TITLE,
  type ConcertArtist,
  type ConcertSlot,
} from "@/lib/concert";
import { PineConeIcon } from "@/components/visuals/ForestLetterMotifs";
import ShareButtons from "@/components/ShareButtons";
import AliveForestHero from "./AliveForestHero";

const PAGE_URL = `${SITE_URL}/concert/alive-forest`;
const TITLE = `${SOLIDARITY_TITLE} — ${SOLIDARITY_SUBTITLE}`;
const LINEUP_NAMES = SOLIDARITY_LINEUP.map((artist) => artist.name).join("·");

const DAY2_START = new Date("2026-12-23T12:00:00+09:00");

function makeEventJsonLd(
  dayLabel: string,
  start: Date,
  end: Date,
  lineup: ConcertArtist[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${TITLE} · ${dayLabel}`,
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: PAGE_URL,
    image: [`${SITE_URL}/images/concert/alive-forest-poster.png`],
    description: `${SOLIDARITY_DATE_LABEL} ${SOLIDARITY_TIME_LABEL}, ${SOLIDARITY_PLACE}. 풍천리 벌목 저지와 전국환경비상시국회의 농성에 연대하는 무료 공연.`,
    isAccessibleForFree: true,
    inLanguage: "ko",
    location: {
      "@type": "Place",
      name: SOLIDARITY_PLACE,
      address: {
        "@type": "PostalAddress",
        streetAddress: "사직로 161 경복궁 서십자각 앞",
        addressLocality: "종로구",
        addressRegion: "서울특별시",
        addressCountry: "KR",
      },
    },
    performer: lineup.map((artist) => ({
      "@type": "MusicGroup",
      name: artist.name,
    })),
    organizer: { "@type": "Organization", name: "예술해방전선" },
  };
}

const eventJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    makeEventJsonLd(
      SOLIDARITY_DAY1_LABEL,
      SOLIDARITY_START,
      SOLIDARITY_DAY1_END,
      SOLIDARITY_DAY1_LINEUP,
    ),
    makeEventJsonLd(
      SOLIDARITY_DAY2_LABEL,
      DAY2_START,
      SOLIDARITY_DAY2_END,
      SOLIDARITY_DAY2_LINEUP,
    ),
  ],
};

const POSTER_ALT = `${TITLE} 포스터 — ${SOLIDARITY_DATE_LABEL} ${SOLIDARITY_TIME_LABEL}, ${SOLIDARITY_PLACE}. 출연: ${LINEUP_NAMES}`;

export const metadata: Metadata = {
  alternates: localeAlternates("/concert/alive-forest"),
  title: `${TITLE} — 12·22~23 경복궁 서십자각`,
  description: `${SOLIDARITY_DATE_LABEL} ${SOLIDARITY_TIME_LABEL}, ${SOLIDARITY_PLACE}. 풍천리 벌목이 시작된 겨울, 전국환경비상시국회의 농성장에서 음악가 ${SOLIDARITY_LINEUP.length}팀이 이틀 동안 노래합니다. 관람료는 없습니다.`,
  openGraph: {
    ...OG_SITE,
    title: `${TITLE} — 12·22~23 경복궁 서십자각`,
    description: `${SOLIDARITY_DATE_LABEL} ${SOLIDARITY_TIME_LABEL}, ${SOLIDARITY_PLACE}. 아직 살아남은 숲을 위하여, 음악가 ${SOLIDARITY_LINEUP.length}팀이 모여서 노래합니다.`,
    url: PAGE_URL,
    images: [
      {
        // 정적 파일 + 버전 쿼리. 카드를 바꿀 때는 파일을 교체하고 v 숫자를 올린다 —
        // 카카오·텔레그램 등 링크 미리보기 크롤러가 같은 URL의 옛 이미지를 오래 캐시한다.
        url: `${SITE_URL}/images/concert/alive-forest-og.png?v=3`,
        width: 1200,
        height: 630,
        alt: POSTER_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} — 12·22~23 경복궁 서십자각`,
    description: `${SOLIDARITY_DATE_LABEL} ${SOLIDARITY_TIME_LABEL}, ${SOLIDARITY_PLACE}. 아직 살아남은 숲을 위하여, 음악가 ${SOLIDARITY_LINEUP.length}팀이 모여서 노래합니다.`,
    images: [`${SITE_URL}/images/concert/alive-forest-og.png?v=3`],
  },
};

const INFO_CARDS = [
  {
    icon: CalendarDays,
    label: "일시",
    value: "12.22(화)–23(수)",
    sub: "이틀 · 매일 오후 12시",
  },
  { icon: MapPin, label: "장소", value: "경복궁 서십자각", sub: "전국환경비상시국회의 농성장" },
  { icon: Ticket, label: "관람", value: "무료", sub: "예매 없이 열린 공연" },
  { icon: Users, label: "출연", value: `${SOLIDARITY_LINEUP.length}팀`, sub: "22일 6팀 · 23일 7팀" },
];

/* 지금 무슨 일이 벌어지고 있나 — 기사에서 확인된 사실만 적는다.
   수치는 출처마다 조금씩 달라 범위로 적고, 더 극적인 쪽을 고르지 않는다. */
const FACTS = [
  { value: "12·14", unit: "", label: "풍천리 기습 벌목 시작" },
  { value: "약 11만", unit: "그루", label: "벌채 예정 잣나무" },
  { value: "70여", unit: "단체", label: "전국환경비상시국회의" },
  { value: "690여", unit: "회", label: "주민들이 이어온 집회" },
];

const DEMANDS = [
  "'사업을 하지 않는 방안'을 포함한 범정부 통합 재검증 착수와 책임자·일정 공개",
  "재검증 기간 중 벌목·매립 등 돌이킬 수 없는 훼손 공사 즉시 중단",
  "주민과 독립 전문가가 참여하는 공동검증 보장",
  "대통령의 서면 직접 답변",
];

const SOURCES = [
  {
    label: "한겨레 — “대통령이 ‘개발 중단’ 답하라”… 환경·시민단체들, 청와대 앞 농성 (12.14)",
    href: "https://m.hani.co.kr/arti/society/environment/1291899.html",
  },
  {
    label: "전국환경비상시국회의 농성돌입 선포문 전문 (12.14)",
    href: "https://politicalmamas.kr/articles/6009/",
  },
  {
    label: "연합뉴스 — 홍천 양수발전소 ‘기습 벌목’…노동·농민단체 “공사 중단하라” (12.15)",
    href: "https://www.yna.co.kr/view/AKR20261215109800062",
  },
  {
    label: "경향신문 — 8년째 주민 반대에도 베어지는 숲…홍천 풍천리 벌목 재개 (12.15)",
    href: "https://www.khan.co.kr/article/202612151631001",
  },
];

const PHOTO_CREDITS = [
  ...new Set(SOLIDARITY_LINEUP.map((artist) => artist.photoCredit).filter(Boolean)),
].join(" · ");
const HAS_MISSING_PHOTO = SOLIDARITY_LINEUP.some((artist) => !artist.photo);

function LineupList({
  artists,
  timetable,
}: {
  artists: ConcertArtist[];
  timetable: ConcertSlot[];
}) {
  return (
    <ul className="mt-6 space-y-2">
      {artists.map((artist) => {
        const slot = timetable.find((entry) => entry.name === artist.name);
        if (!slot) {
          throw new Error(`타임테이블에 "${artist.name}"의 무대 시각이 없습니다.`);
        }
        const inner = (
          <>
            {/* 사진이 없는 팀도 같은 자리를 차지해야 이름 줄이 어긋나지 않는다. */}
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full sm:h-20 sm:w-20">
              {artist.photo ? (
                <Image
                  src={artist.photo}
                  alt={`${artist.name} 프로필 사진`}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                />
              ) : (
                <span
                  className="flex h-full w-full items-center justify-center bg-[var(--color-bg-warm)] text-[var(--color-forest)]/45"
                  aria-hidden
                >
                  <PineConeIcon className="h-8 w-8" />
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold tabular-nums text-[var(--color-forest)]">
                {slot.start} – {slot.end}
              </p>
              <h4 className="mt-0.5 break-keep text-lg font-bold leading-snug text-[var(--color-text)]">
                <span className={artist.link ? "underline decoration-transparent underline-offset-4 transition-colors group-hover:text-[var(--color-forest)] group-hover:decoration-[var(--color-forest)]/50" : undefined}>
                  {artist.name}
                </span>
                {artist.link ? (
                  <ExternalLink
                    className="ml-1.5 inline h-3.5 w-3.5 align-baseline text-[var(--color-forest)]/60"
                    aria-hidden
                  />
                ) : null}
              </h4>
              {artist.blurb ? (
                <p className="mt-1.5 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                  {artist.blurb}
                </p>
              ) : null}
            </div>
          </>
        );

        return (
          <li key={artist.name} className="paper">
            {artist.link ? (
              <a
                href={artist.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${artist.name} 공식 채널 (새 창)`}
                className="group relative z-[1] flex items-start gap-4 px-5 py-5"
              >
                {inner}
              </a>
            ) : (
              <div className="relative z-[1] flex items-start gap-4 px-5 py-5">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function AliveForestPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      <AliveForestHero />

      {/* 공연 안내 */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {INFO_CARDS.map((card) => (
            <div key={card.label} className="paper px-4 py-6 text-center">
              <div className="relative z-[1]">
                <card.icon className="mx-auto h-7 w-7 text-[var(--color-forest)]" aria-hidden />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {card.label}
                </p>
                <p className="mt-1 break-keep text-lg font-bold text-[var(--color-text)]">
                  {card.value}
                </p>
                <p className="mt-0.5 break-keep text-xs text-[var(--color-text-muted)]">
                  {card.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 왜 지금 이 자리인가 — 다크 밴드 */}
      <section className="relative overflow-hidden bg-[var(--color-deep)] px-6 py-16 sm:py-20">
        <div className="relative z-[1] mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--color-earth-light)]">
            What&apos;s Happening
          </p>
          <h2 className="mt-3 text-balance break-keep font-serif-display text-2xl font-bold text-white sm:text-3xl">
            숲이 베어지기 시작한 주, 광화문에 천막이 섰습니다
          </h2>
          <p className="mt-4 max-w-2xl break-keep text-base leading-relaxed text-white/75">
            이 공연이 왜 서울 한복판 농성장에서 열리는지, 세 가지 사실만 먼저 알아두시면 됩니다.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse text-center">
                <dt className="mt-3 break-keep text-sm text-white/75 sm:text-base">{fact.label}</dt>
                <dd className="font-serif-display text-4xl font-bold leading-none text-[var(--color-earth-light)] sm:text-5xl">
                  {fact.value}
                  {fact.unit ? (
                    <span className="ml-1 text-xl font-bold sm:text-2xl">{fact.unit}</span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <div>
              <h3 className="break-keep text-lg font-bold text-white">풍천리 — 12월 14일 새벽, 벌목이 시작됐습니다</h3>
              <p className="mt-2 break-keep text-[15px] leading-relaxed text-white/75">
                한국수력원자력은 12월 14일 오전 6시 30분부터 풍천리 양수발전소 하부댐 인근
                도로변에서 기습적인 벌목을 시작했습니다. 15일에는 상부댐 예정지에서도 벌목이
                이어졌습니다. 주민들은 8년째 반대해왔고, 그동안 690여 차례 넘게 거리에 섰습니다.
                베어질 잣나무는 11만 그루가 넘습니다.
              </p>
            </div>
            <div>
              <h3 className="break-keep text-lg font-bold text-white">전국환경비상시국회의 — 서십자각 천막농성</h3>
              <p className="mt-2 break-keep text-[15px] leading-relaxed text-white/75">
                환경운동연합·녹색연합·종교환경회의 등 70여 개 단체로 이뤄진 전국환경비상시국회의가
                12월 14일 광화문 서십자각터에서 무기한 농성에 돌입했습니다. 경찰이 천막을 철거했지만
                농성과 행진은 계속되고 있습니다. 풍천리 공대위도 이 연대에 함께하고 있습니다.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-[var(--radius-panel)] border-l-4 border-[var(--color-earth-light)] bg-white/5 px-6 py-8 sm:px-10">
            <p className="break-keep text-lg font-bold leading-relaxed text-white">
              전국환경비상시국회의가 정부에 요구하는 것
            </p>
            <ul className="mt-4 space-y-2.5">
              {DEMANDS.map((demand, index) => (
                <li key={demand} className="flex gap-3 break-keep text-[15px] leading-relaxed text-white/80">
                  <span className="shrink-0 font-serif-display text-lg font-bold leading-none text-[var(--color-earth-light)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{demand}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 rounded-[var(--radius-panel)] border-l-4 border-[var(--color-warm)] bg-white/5 px-6 py-8 sm:px-10">
            <p className="font-hand break-keep text-2xl leading-relaxed text-[var(--color-earth-light)] sm:text-3xl">
              “한 번 훼손된 숲과 갯벌은 되돌릴 수 없습니다.
              <br />
              공사를 멈추지 않는 논의는 훼손이 끝나기를 기다려 주는 절차일 뿐입니다.”
            </p>
            <p className="mt-4 text-sm text-white/60">
              — 전국환경비상시국회의 농성돌입 선포문, 2026년 12월 14일
            </p>
          </div>

          <p className="mt-10 break-keep text-base leading-loose text-white/85 sm:text-lg">
            한 번 베인 숲은 되돌아오지 않습니다. 그래서 이틀 동안, 음악가들이 농성장 곁에
            섭니다. 목소리를 높이기 위해서가 아니라, 아직 서 있는 나무와 그 곁에 남은 사람들이
            혼자가 아니라는 것을 서로에게 알려주기 위해서입니다.
          </p>

          <div className="mt-8 space-y-2">
            {SOURCES.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 break-keep text-sm leading-relaxed text-white/65 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{source.label}</span>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Link href="/story" className="letter-btn letter-btn--outline">
              풍천리 이야기 자세히 보기 →
            </Link>
            <Link href="/timeline" className="letter-btn letter-btn--outline">
              8년의 기록 보기 →
            </Link>
          </div>
        </div>
      </section>

      {/* 왜 노래인가 */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--color-forest)]">
            Why We Sing
          </p>
          <h2 className="mt-3 text-balance break-keep font-serif-display text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl">
            나무 앞에서 사람들이 노래를 불러왔습니다
          </h2>

          <p className="mt-8 break-keep text-lg leading-loose text-[var(--color-text)] sm:text-xl">
            풍천리 사람들은 8년을 거리에서 보냈습니다. 예순에서 여든의 손들이 플래카드를 들고
            여름에는 땀을 흘리고 겨울에는 어깨를 맞대며 집으로 돌아가지 않았습니다. 그 시간
            동안 마을은 조금씩 비었고, 숲은 조금씩 그 가장자리부터 잃어갔습니다.
          </p>

          <p className="mt-8 break-keep text-lg leading-loose text-[var(--color-text)] sm:text-xl">
            음악가들이 풍천리 곁에 선 것은 어제오늘의 일이 아닙니다. 풍천리 사람들과 그들의
            삶을 향한 애정을 품고, 여러 차례 공연을 열어 연대해 왔습니다. 8월 1일 청와대
            앞에서, 9월 5일 마을회관 앞마당에서, 10월 10일 베어지기 직전의 잣나무 숲
            앞에서도 그 노래가 이어졌습니다. 이번에는 그 마음이 서울 한복판, 광화문
            농성장으로 이어집니다.
          </p>

          <div className="mt-10 rounded-[var(--radius-panel)] border-l-4 border-[var(--color-warm)] bg-[var(--color-bg-warm)] px-6 py-8 sm:px-10">
            <p className="font-hand break-keep text-2xl leading-relaxed text-[var(--color-warm)] sm:text-3xl">
              “아직 살아남은 숲이 있습니다.
              <br />
              우리는 그 숲을 위하여 모여서 노래합니다.”
            </p>
            <p className="mt-4 text-sm text-[var(--color-text-muted)]">— 이틀의 공연을 열며</p>
          </div>

          <p className="mt-10 break-keep text-lg leading-loose text-[var(--color-text)] sm:text-xl">
            큰 소리가 나무를 다시 세우지는 못합니다. 하지만 노래는 지친 사람을 일으켜 세우고,
            혼자 서 있는 것처럼 느껴지는 자리 곁에 다른 사람을 불러 모읍니다. 이틀 동안의
            노래가 그 일을 합니다.
          </p>

          <p className="mt-10 break-keep text-xl font-bold text-[var(--color-forest)] sm:text-2xl">
            당신이 그 자리에 함께해 주세요.
          </p>
        </div>
      </section>

      {/* 라인업 — 일자별 */}
      <section id="lineup" className="scroll-mt-20 bg-[var(--color-bg-moss)] px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--color-forest)]">
            Line-up
          </p>
          <h2 className="mt-3 text-balance break-keep font-serif-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            이틀 동안 함께하는 음악가 {SOLIDARITY_LINEUP.length}팀
          </h2>
          <p className="mt-3 break-keep text-sm leading-relaxed text-[var(--color-text-muted)]">
            포스터에 적힌 순서 그대로입니다. 양일 모두 낮 12시에 시작해, 한 팀이 15분씩
            전환 시간 없이 이어서 노래합니다.
          </p>

          <div className="mt-12">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-serif-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                {SOLIDARITY_DAY1_LABEL}
              </h3>
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-forest)]">
                <Clock className="h-4 w-4" aria-hidden />
                12:00 – 13:30 · {SOLIDARITY_DAY1_LINEUP.length}팀
              </p>
            </div>
            <LineupList artists={SOLIDARITY_DAY1_LINEUP} timetable={SOLIDARITY_DAY1_TIMETABLE} />
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-serif-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                {SOLIDARITY_DAY2_LABEL}
              </h3>
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-forest)]">
                <Clock className="h-4 w-4" aria-hidden />
                12:00 – 13:45 · {SOLIDARITY_DAY2_LINEUP.length}팀
              </p>
            </div>
            <LineupList artists={SOLIDARITY_DAY2_LINEUP} timetable={SOLIDARITY_DAY2_TIMETABLE} />
          </div>

          <p className="mt-6 break-keep text-xs leading-relaxed text-[var(--color-text-muted)]">
            {PHOTO_CREDITS ? `프로필 사진 출처: ${PHOTO_CREDITS}. ` : ""}
            {HAS_MISSING_PHOTO ? "사진이 확인되지 않은 팀은 잣송이 그림으로 대신했습니다." : ""}
          </p>
        </div>
      </section>

      {/* 오시는 길 · 문의 */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="paper px-6 py-8 sm:px-8">
            <div className="relative z-[1]">
              <MapPin className="h-7 w-7 text-[var(--color-forest)]" aria-hidden />
              <h2 className="mt-4 font-serif-display text-2xl font-bold text-[var(--color-text)]">
                오시는 길
              </h2>
              <p className="mt-3 break-keep text-lg font-bold text-[var(--color-text)]">
                {SOLIDARITY_PLACE}
              </p>
              <p className="mt-1 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                서울 종로구 사직로 161, 경복궁 서쪽 담장 끝 서십자각 앞. 광화문광장에서
                경복궁역 방향으로 걸어오시면 됩니다.
              </p>
              <ul className="mt-4 space-y-1.5 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                <li>· 지하철 3호선 경복궁역 6번 출구에서 도보 약 5분</li>
                <li>· 지하철 5호선 광화문역 2번 출구에서 도보 약 8분</li>
                <li>· 실내 대기 공간이 없는 야외 농성장입니다. 따뜻하게 입고 와주세요.</li>
              </ul>
            </div>
          </div>

          <div className="paper px-6 py-8 sm:px-8">
            <div className="relative z-[1]">
              <Mail className="h-7 w-7 text-[var(--color-forest)]" aria-hidden />
              <h2 className="mt-4 font-serif-display text-2xl font-bold text-[var(--color-text)]">
                문의
              </h2>
              <p className="mt-3 break-keep text-lg font-bold text-[var(--color-text)]">
                <a
                  href="https://alf.seoul.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--color-forest)]/40 underline-offset-4 transition-colors hover:text-[var(--color-forest)]"
                >
                  예술해방전선
                </a>
              </p>
              <p className="mt-1 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                함께 무대에 서고 싶은 분, 응원과 연대의 마음을 보내고 싶은 분은 아래로
                연락해 주세요.
              </p>
              <a
                href={`mailto:${SOLIDARITY_EMAIL}`}
                className="mt-4 inline-flex items-center gap-2 break-all text-base font-bold text-[var(--color-forest)] underline underline-offset-4"
              >
                {SOLIDARITY_EMAIL}
              </a>
              <p className="mt-4 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                공연은 누구나 무료로 볼 수 있습니다. 농성장을 찾아 연대의 인사를 건네주셔도
                좋습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 포스터 */}
      <section id="poster" className="scroll-mt-20 bg-[var(--color-bg-moss)] px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[var(--color-forest)]">
            Poster
          </p>
          <h2 className="mt-3 text-balance break-keep font-serif-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            이틀의 포스터
          </h2>
          <p className="mt-3 break-keep text-base text-[var(--color-text-muted)]">
            SNS와 단체방, 농성장에 걸린 포스터입니다. 저장해서 널리 알려주세요.
          </p>

          <div className="photo-frame mt-8">
            <Image
              src="/images/concert/alive-forest-poster.png"
              alt={POSTER_ALT}
              width={1587}
              height={2245}
              sizes="(max-width: 768px) 100vw, 672px"
              className="h-auto w-full rounded-[2px]"
            />
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="/images/concert/alive-forest-poster.png"
              download="아직-살아남은-숲을-위하여-포스터.png"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-forest)] px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-[var(--color-forest-light)]"
            >
              포스터 저장하기
            </a>
          </div>

          <div className="mt-10 flex justify-center">
            <ShareButtons
              title={`${TITLE} — ${SOLIDARITY_DATE_LABEL} ${SOLIDARITY_PLACE}`}
              url={PAGE_URL}
              page="concert-alive-forest"
              section="poster"
              contentPrefix="concert.aliveForest.share"
            />
          </div>
        </div>
      </section>

      {/* 마무리 CTA */}
      <section className="ridge-tail relative overflow-hidden bg-[var(--color-deep-raised)] px-6 text-center">
        <div className="mx-auto max-w-3xl">
          <Megaphone className="mx-auto h-10 w-10 text-[var(--color-earth-light)]" aria-hidden />
          <h2 className="mx-auto mt-5 max-w-[20ch] text-balance break-keep font-serif-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            오지 못해도 괜찮습니다. 잊지 않으면 좋겠습니다
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance break-keep text-base text-white/80 sm:text-lg">
            서명 한 번, 응원 한 줄, 농성장에 전해지는 인사 한마디가 아직 서 있는 숲을 지키는
            힘이 됩니다. 혼자가 아니라는 것을, 그곳에 닿게 해주세요.
          </p>
          <div className="mx-auto mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/petition" className="letter-btn letter-btn--primary">
              서명하기
            </Link>
            <Link href="/board" className="letter-btn letter-btn--outline">
              게시판에 응원 남기기
            </Link>
            <Link href="/donate" className="letter-btn letter-btn--outline">
              후원하기
            </Link>
            <Link href="/concert" className="letter-btn letter-btn--outline">
              예술연대 공연 모두 보기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
