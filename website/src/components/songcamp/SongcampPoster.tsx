import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { SongcampLocale } from "@/lib/songcamp";

const POSTER_CANDIDATES = ["poster.png", "poster.jpg", "poster.jpeg", "poster.webp"] as const;

/** 공식 포스터가 public/images/songcamp/ 에 있으면 그 경로를, 없으면 null. */
export function findSongcampPoster(): string | null {
  for (const filename of POSTER_CANDIDATES) {
    const diskPath = path.join(process.cwd(), "public", "images", "songcamp", filename);
    if (existsSync(diskPath)) return `/images/songcamp/${filename}`;
  }
  return null;
}

const FALLBACK_COPY: Record<
  SongcampLocale,
  {
    top: string;
    titleLines: [string, string];
    date: string;
    place: string;
    bottom: string;
    stickers: string[];
    titleClass: string;
  }
> = {
  ko: {
    top: "PUNGCHEON-RI SONG CAMP",
    titleLines: ["풍천리", "송캠프"],
    date: "2027.1.9–10",
    place: "강원 홍천 풍천리",
    bottom: "신청하면 다 함께!",
    stickers: ["FREE", "NO AUDITION", "ALL IN"],
    titleClass: "text-[3.8rem] sm:text-[4.6rem]",
  },
  en: {
    top: "PUNGCHEON-RI SONG CAMP",
    titleLines: ["Pungcheon-ri", "Song Camp"],
    date: "JAN 9–10, 2027",
    place: "Pungcheon-ri, Hongcheon",
    bottom: "EVERYONE'S IN!",
    stickers: ["FREE", "NO AUDITION", "ALL IN"],
    titleClass: "text-[2rem] sm:text-[2.3rem]",
  },
};

function FallbackPoster({ locale }: { locale: SongcampLocale }) {
  const copy = FALLBACK_COPY[locale];
  return (
    <div className="relative flex aspect-[3/4] w-full flex-col overflow-hidden bg-[#FFE24A] text-[#111]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: "radial-gradient(#111 1.15px, transparent 1.15px)",
          backgroundSize: "8px 8px",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 42%, #000 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 42%, #000 100%)",
        }}
      />

      <div className="relative flex items-center justify-between gap-2 border-b-[3px] border-[#111] bg-[#111] px-3 py-2 text-[#FFE24A]">
        <span className="truncate font-punk-display text-[11px] tracking-[0.12em] sm:text-xs">
          {copy.top}
        </span>
        <span className="shrink-0 font-punk-marker text-sm text-[#FF4D8D]">2027</span>
      </div>

      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5">
        <p className={`font-punk-display leading-[0.88] tracking-[-0.02em] ${copy.titleClass}`}>
          <span className="block whitespace-nowrap">{copy.titleLines[0]}</span>
          <span className="block whitespace-nowrap text-[#FFF8E8] [text-shadow:4px_4px_0_#111]">
            {copy.titleLines[1]}
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="-rotate-2 border-[3px] border-[#111] bg-[#FF4D8D] px-3 py-1 font-punk-display text-xl leading-none shadow-[4px_4px_0_#111] sm:text-2xl">
            {copy.date}
          </span>
          <span
            className={`leading-tight text-[#111] ${
              locale === "ko"
                ? "font-hand text-xl sm:text-2xl"
                : "font-punk-marker text-base sm:text-lg"
            }`}
          >
            {copy.place}
          </span>
        </div>

        <div className="relative mt-2 flex min-h-0 flex-1 items-end">
          <svg viewBox="0 0 300 150" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
            {/* 삐져나온 별 */}
            <path
              d="M54 12 L67 36 L94 31 L76 51 L92 72 L66 67 L53 93 L44 66 L17 68 L36 48 L20 25 L46 36 Z"
              fill="#5CE1E6"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* 해 */}
            <circle cx="226" cy="55" r="43" fill="#FF4D8D" stroke="#111" strokeWidth="6" />
            <path d="M198 55 L210 67 L232 39" fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* 산 */}
            <path
              d="M0 140 L48 96 L86 122 L140 70 L186 116 L230 92 L300 140 Z"
              fill="#1F5B2B"
              stroke="#111"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* 잣나무 세 그루 */}
            <path d="M54 140 L54 112 M38 118 L54 86 L70 118 Z M42 101 L54 73 L66 101 Z M57 140 L57 116 M45 122 L57 96 L69 122 Z" fill="#111" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            <path d="M258 140 L258 108 M240 114 L258 77 L276 114 Z M243 95 L258 60 L273 95 Z" fill="#111" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            {/* 음표 */}
            <g fill="#111">
              <circle cx="122" cy="43" r="6" />
              <rect x="126" y="14" width="4" height="29" />
              <path d="M130 14 L146 19 L146 26 L130 21 Z" />
            </g>
          </svg>

          <div className="absolute right-0 top-0 flex flex-col items-end gap-1.5">
            {copy.stickers.map((sticker, index) => (
              <span
                key={sticker}
                className={`border-2 border-[#111] px-2 py-0.5 font-punk-marker text-xs leading-none shadow-[2px_2px_0_#111] sm:text-sm ${
                  index === 0
                    ? "-rotate-3 bg-[#111] text-[#FFE24A]"
                    : index === 1
                      ? "rotate-2 bg-[#FFF8E8] text-[#111]"
                      : "-rotate-1 bg-[#5CE1E6] text-[#111]"
                }`}
              >
                {sticker}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-3 border-t-[3px] border-[#111] bg-[#111] px-3 py-2 text-[#FFF8E8] sm:px-4">
        <span
          className={`text-[#FFE24A] ${
            locale === "ko"
              ? "font-hand text-2xl leading-none sm:text-[1.7rem]"
              : "font-punk-marker text-base sm:text-lg"
          }`}
        >
          {copy.bottom}
        </span>
        <span className="font-punk-display text-base tracking-[0.08em] text-[#FF4D8D] sm:text-lg">2027</span>
      </div>
    </div>
  );
}

/**
 * 공식 포스터가 public/images/songcamp/ 에 들어오면 자동으로 그 이미지를 먼저 보여준다.
 * 아직 파일이 없으면 같은 자리에 코드로 그린 임시 펑크 포스터를 보여준다.
 */
export default function SongcampPoster({
  locale,
  alt,
  priority = false,
}: {
  locale: SongcampLocale;
  alt: string;
  priority?: boolean;
}) {
  const official = findSongcampPoster();

  if (official) {
    return (
      <div className="relative aspect-[3/4] w-full bg-[#111]">
        <Image
          src={official}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 82vw, 430px"
          className="object-contain"
        />
      </div>
    );
  }

  return <FallbackPoster locale={locale} />;
}
