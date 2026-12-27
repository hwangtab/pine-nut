import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Music2, Users } from "lucide-react";
import SubHero from "@/components/SubHero";
import { Raccoon, Sparkle, WashiTape } from "@/components/songcamp/SongcampDoodles";
import { OG_SITE, localeAlternates } from "@/lib/seo-alternates";
import { SITE_URL } from "@/lib/site-config";
import { pastConcerts, upcomingConcert, type ConcertEntry } from "@/lib/concert";

const SHARE_TITLE = "예술연대 — 풍천리를 지키는 공연들";
const SHARE_DESCRIPTION = "숲이 베어지기 전에, 음악가와 예술가들이 풍천리 곁에 섭니다.";

export const metadata: Metadata = {
  alternates: localeAlternates("/concert"),
  title: SHARE_TITLE,
  description:
    "숲이 베어지기 전에, 음악가와 예술가들이 풍천리 곁에 섭니다. 마을에서, 거리에서, 청와대 앞에서 이어져온 예술연대를 이 페이지에 기록합니다.",
  openGraph: {
    ...OG_SITE,
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: `${SITE_URL}/concert`,
    images: [
      {
        url: `${SITE_URL}/images/concert/poster-og.jpg`,
        width: 1200,
        height: 630,
        alt: "풍천리 예술연대",
      },
    ],
  },
  // twitter:card 이 없으면 X 는 og:image 를 작은 정사각 썸네일로 줄여 붙인다.
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [`${SITE_URL}/images/concert/poster-og.jpg`],
  },
};

function ConcertCard({ concert }: { concert: ConcertEntry }) {
  return (
    <Link
      href={`/concert/${concert.slug}`}
      className="paper group block overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative z-[1] grid gap-6 p-5 sm:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] sm:p-6">
        <div className="photo-frame">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px]">
            <Image
              src={concert.posterImage}
              alt={concert.posterAlt}
              fill
              sizes="(max-width: 640px) 100vw, 320px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <span
            className={`self-start rounded-full px-3 py-1 text-xs font-bold ${
              concert.upcoming
                ? "bg-[var(--color-warm)]/15 text-[var(--color-warm)]"
                : "bg-[var(--color-forest)]/10 text-[var(--color-forest)]"
            }`}
          >
            {concert.upcoming ? "예정된 공연" : "지난 공연"}
          </span>

          <h3 className="mt-3 text-balance break-keep font-serif-display text-2xl font-bold leading-tight text-[var(--color-text)] sm:text-3xl">
            {concert.title}
          </h3>

          <dl className="mt-4 space-y-1.5 text-sm text-[var(--color-text-muted)]">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0 text-[var(--color-forest)]" aria-hidden />
              <dt className="sr-only">일시</dt>
              <dd>
                {concert.dateLabel} · {concert.timeLabel}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--color-forest)]" aria-hidden />
              <dt className="sr-only">장소</dt>
              <dd>{concert.place}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 shrink-0 text-[var(--color-forest)]" aria-hidden />
              <dt className="sr-only">출연</dt>
              <dd>{concert.lineupCount}팀</dd>
            </div>
          </dl>

          <p className="mt-4 break-keep text-base leading-relaxed text-[var(--color-text-muted)]">
            {concert.summary}
          </p>

          <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[var(--color-forest)]">
            공연 보기
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ArtSolidarityPage() {
  const upcoming = upcomingConcert();
  const past = pastConcerts();

  return (
    <div>
      <SubHero
        imageUrl="/images/concert/real-rally.jpg"
        imageAlt="풍천리를 지키기 위해 모인 사람들"
        eyebrow="예술연대"
        title="숲이 베어지기 전에, 노래가 먼저 도착합니다"
        subtitle="음악가와 예술가들이 풍천리 곁에 섭니다. 한 번으로 끝나지 않습니다."
      />

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/songcamp"
            className="group relative mb-10 flex flex-col gap-4 overflow-hidden rounded-[26px] border-[3px] border-[#111] bg-[#FFE24A] px-6 py-6 text-[#111] shadow-[8px_8px_0_0_#111] transition-transform duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:pr-36"
          >
            <WashiTape tone="pink" className="-top-2 left-8 h-5 w-20 -rotate-3" />
            <Sparkle className="absolute right-5 top-4 h-5 w-5 rotate-12" color="#5CE1E6" />
            <div className="pointer-events-none absolute -bottom-3 right-5 hidden w-24 md:block">
              <Raccoon pose="peek" className="h-auto w-full drop-shadow-[3px_3px_0_#111]" />
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border-[3px] border-[#111] bg-[#111] text-[#FFE24A] shadow-[3px_3px_0_0_#FF4D8D]">
                <Music2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-black tracking-[0.06em] text-[#111]/75">
                  2027.1.9(토)–10(일) · 참가 신청 받는 중
                </p>
                <h2 className="mt-1 break-keep font-punk-display text-2xl leading-[1.12] sm:text-3xl">
                  풍천리 송캠프 — 함께 노래할 뮤지션을 찾습니다
                </h2>
                <p className="mt-2 break-keep text-sm font-semibold leading-relaxed text-[#111]/80">
                  벌목 현장 방문, 주민 인터뷰, 작곡·편곡, 현장 레코딩, 라이브 클립까지. 참가비 없음·숙식 제공·서울 카풀.
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 self-start border-b-2 border-[#111] pb-0.5 text-sm font-black sm:self-center">
              송캠프 보기
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>

          {upcoming ? (
            <>
              <h2 className="font-serif-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                다음 공연
              </h2>
              <div className="mt-6">
                <ConcertCard concert={upcoming} />
              </div>
            </>
          ) : (
            <div className="paper px-6 py-8 text-center">
              <div className="relative z-[1]">
                <p className="break-keep text-lg font-bold text-[var(--color-text)]">
                  다음 공연을 준비하고 있습니다
                </p>
                <p className="mt-2 break-keep text-base leading-relaxed text-[var(--color-text-muted)]">
                  날짜가 정해지면 이곳과 소식 페이지에 가장 먼저 올립니다. 함께 무대에 서고 싶은
                  분, 공연장을 내어주실 분 모두 환영합니다.
                </p>
                <Link
                  href="/board"
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-forest)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-light)]"
                >
                  함께하고 싶어요
                </Link>
              </div>
            </div>
          )}

          {past.length > 0 && (
            <>
              <h2 className="mt-16 font-serif-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                지난 공연
              </h2>
              {/* 이 목록이 곧 연대의 시작은 아니다. 기록을 남기기 시작한 시점이 여기일 뿐,
                  그 전에도 마을과 거리에서 여러 차례 있었다. */}
              <p className="mt-3 break-keep text-sm leading-relaxed text-[var(--color-text-muted)]">
                이 목록은 사이트에 기록을 남기기 시작한 이후의 공연입니다. 그 전에도 마을과
                거리에서 여러 차례 연대의 자리가 있었습니다.
              </p>
              <div className="mt-6 space-y-8">
                {past.map((concert) => (
                  <ConcertCard key={concert.slug} concert={concert} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
