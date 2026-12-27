import { SONGCAMP_STAMP, type SongcampLocale } from "@/lib/songcamp";

/**
 * 공식 포스터의 “누구나 참여 가능” 원형 스탬프를 웹용으로 옮긴 것.
 * 크기·기울기·글자 크기는 쓰는 곳에서 className 으로 정하고, 글자체만 언어에 맞춰 바꾼다.
 */
export default function SongcampStamp({
  locale,
  className = "",
}: {
  locale: SongcampLocale;
  className?: string;
}) {
  const [line1, line2] = SONGCAMP_STAMP[locale];
  return (
    <span
      aria-label={`${line1} ${line2}`}
      className={`pointer-events-none inline-flex select-none flex-col items-center justify-center whitespace-nowrap rounded-full bg-[#FFFDF7] text-center leading-[1.05] text-[#0D5B4C] shadow-[4px_4px_0_0_#111] ${
        locale === "en" ? "font-punk-block uppercase" : "font-punk-display"
      } ${className}`}
    >
      <span className="whitespace-nowrap">{line1}</span>
      <span className="whitespace-nowrap">{line2}</span>
    </span>
  );
}
