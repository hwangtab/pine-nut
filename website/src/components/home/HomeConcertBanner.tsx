"use client";

import Link from "next/link";
import { Sparkle } from "@/components/songcamp/SongcampDoodles";
import { upcomingConcert } from "@/lib/concert";
import { isSongcampOver } from "@/lib/songcamp";
import { useDday } from "@/lib/use-concert-status";

// 홈 히어로의 공연·캠프 안내 필.
// 어느 공연을 가리킬지는 예술연대 레지스트리(CONCERTS)가 정한다 — 배너가 특정
// 공연을 하드코딩하면 다음 공연이 열려도 지난 공연을 계속 가리킨다.
export default function HomeConcertBanner() {
  const concert = upcomingConcert();
  const status = useDday(concert?.startAt ?? new Date());
  const showConcert = Boolean(concert && status && !status.over);
  const showSongcamp = !isSongcampOver();

  if (!showConcert && !showSongcamp) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
      {showSongcamp && (
        <Link
          href="/songcamp"
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 border-2 border-[#111] bg-[#FFE24A] px-2 py-1 text-xs font-black text-[#111] shadow-[3px_3px_0_0_#FF4D8D] transition-transform hover:-translate-y-0.5 sm:text-sm"
        >
          <Sparkle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" color="#FF4D8D" />
          <span className="bg-[#111] px-2 py-0.5 font-punk-display text-[11px] tracking-[0.06em] text-[#FFE24A] sm:text-sm">
            송캠프
          </span>
          <span className="break-keep">
            2027.1.9–10 풍천리, 함께 노래할 뮤지션 모집 →
          </span>
        </Link>
      )}
      {showConcert && concert && status && (
        <Link
          href={`/concert/${concert.slug}`}
          className="ink-chip max-w-full flex-wrap justify-center transition-[filter] hover:brightness-125"
        >
          <span className="rounded-full bg-[var(--color-forest-light)] px-2.5 py-0.5 text-xs font-black sm:text-sm">
            {status.label}
          </span>
          <span className="break-keep">
            {concert.dateLabel} {concert.place} 「{concert.title}」 →
          </span>
        </Link>
      )}
    </div>
  );
}
