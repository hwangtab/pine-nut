import Link from "next/link";
import {
  SOLIDARITY_DATE_LABEL,
  SOLIDARITY_LINEUP,
  SOLIDARITY_PLACE,
  SOLIDARITY_TIME_LABEL,
} from "@/lib/concert";

/* 포스터의 먹색과 보랏빛 꽃. 이 히어로에서만 쓰는 값이라 전역 팔레트에 올리지 않는다.
   포스터를 보고 찾아온 사람이 같은 색과 같은 문장을 만나도록, 사진 대신 포스터의
   활자 배치를 그대로 옮겼다. */
const POSTER_INK = "#1C1916";
const POSTER_VIOLET = "#8E7BFF";
const POSTER_MAGENTA = "#B43C86";

// 흐릿한 꽃송이 — 포스터의 보랏빛 꽃을 CSS 블러로만 만든다. 이미지가 없어도
// 히어로가 온전히 서고, 첫 화면이 가볍다.
function BlurFlower({
  className,
  rotate = 0,
}: {
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute block ${className ?? ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span
        className="absolute inset-0 rounded-[45%] blur-2xl"
        style={{ background: `radial-gradient(circle at 40% 40%, ${POSTER_VIOLET}, ${POSTER_MAGENTA} 70%, transparent 78%)` }}
      />
      <span
        className="absolute left-[8%] top-[10%] h-[45%] w-[45%] rounded-full bg-white/45 blur-2xl"
      />
      <span
        className="absolute bottom-[8%] right-[6%] h-[48%] w-[48%] rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${POSTER_VIOLET}, transparent 70%)` }}
      />
    </span>
  );
}

export default function AliveForestHero() {
  return (
    <section
      className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-20 text-center text-white sm:px-6"
      style={{ backgroundColor: POSTER_INK }}
    >
      <BlurFlower className="-left-16 top-[6%] h-64 w-64 opacity-70 sm:left-[6%] sm:h-96 sm:w-96" rotate={-12} />
      <BlurFlower className="-right-20 top-[30%] h-72 w-72 opacity-60 sm:right-[4%] sm:h-[28rem] sm:w-[28rem]" rotate={18} />
      <BlurFlower className="bottom-[4%] left-[18%] h-56 w-56 opacity-50 sm:h-80 sm:w-80" rotate={8} />

      {/* 포스터의 십자 별 */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-[8%] top-[22%] hidden text-3xl sm:block"
        style={{ color: POSTER_VIOLET }}
      >
        ✦
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[26%] right-[10%] hidden text-2xl sm:block"
        style={{ color: POSTER_VIOLET }}
      >
        ✦
      </span>

      <div className="relative z-[1] mx-auto w-full max-w-4xl">
        <p className="rise-in mb-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold text-white/85 sm:text-base">
          <span>{SOLIDARITY_DATE_LABEL}</span>
          <span aria-hidden>·</span>
          <span>{SOLIDARITY_PLACE}</span>
          <span aria-hidden>·</span>
          <span>{SOLIDARITY_TIME_LABEL}</span>
        </p>

        <h1
          className="rise-in rise-in-1 text-4xl leading-[1.16] tracking-tight sm:text-6xl md:text-7xl"
          style={{ fontFamily: "var(--font-floral)", fontWeight: 400 }}
        >
          <span className="block">
            아직 <span className="text-[#B7AAFF]">살아남은</span>
          </span>
          <span className="block">
            <span className="text-[#B7AAFF]">풍천리</span> 숲을 위하여
          </span>
          <span className="mt-3 block text-[3.1rem] leading-[1.08] sm:text-7xl md:text-8xl">
            모여서 노래해
          </span>
        </h1>

        <p className="rise-in rise-in-2 mx-auto mt-7 max-w-2xl text-balance break-keep text-base leading-relaxed text-white/85 sm:text-lg">
          톱날이 숲에 닿은 날, 광화문에 천막이 섰습니다.
          <br className="hidden sm:block" />
          서로 다른 자리에서 시작된 두 싸움이 이틀 동안 한 무대에 섭니다.
          음악가 {SOLIDARITY_LINEUP.length}팀이 당신 곁에서 노래합니다.
        </p>

        <div className="rise-in rise-in-3 mx-auto mt-10 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
          <a
            href="#lineup"
            className="inline-flex min-h-[52px] items-center justify-center rounded-full px-8 py-3.5 text-base font-bold text-[#1C1916] transition-opacity hover:opacity-85 sm:text-lg"
            style={{ backgroundColor: "#F2EEFF" }}
          >
            이틀 라인업 보기
          </a>
          <Link
            href="/concert"
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-white/50 px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10 sm:text-lg"
          >
            다른 공연 보기
          </Link>
        </div>

        <p className="rise-in rise-in-3 mt-8 text-sm font-semibold tracking-wide text-white/70">
          12.22(화) – 12.23(수) · 매일 낮 12시
        </p>
      </div>
    </section>
  );
}
