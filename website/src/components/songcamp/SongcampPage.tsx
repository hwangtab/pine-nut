import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, ExternalLink, Plus } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";
import SongcampApplyForm from "@/components/songcamp/SongcampApplyForm";
import {
  DoodleIcon,
  Flower,
  MusicNote,
  Raccoon,
  Sparkle,
  WashiTape,
  type DoodleIconName,
} from "@/components/songcamp/SongcampDoodles";
import SongcampPoster from "@/components/songcamp/SongcampPoster";
import SongcampStamp from "@/components/songcamp/SongcampStamp";
import { SONGCAMP_COPY } from "@/lib/songcamp-copy";
import {
  SONGCAMP_CARPOOL_EN_PATH,
  SONGCAMP_CARPOOL_KO_PATH,
  SONGCAMP_OPEN_CHAT_URL,
  SONGCAMP_ORG_URL,
  SONGCAMP_STUDIO_URL,
  type SongcampLocale,
} from "@/lib/songcamp";
import { SITE_URL } from "@/lib/site-config";

const PROGRAM_DOODLES: DoodleIconName[] = ["site", "interview", "write", "collab", "record", "choir", "clip"];
const PRACTICAL_DOODLES: DoodleIconName[] = ["free", "stay", "carpool", "partial"];
const STICKER_COLORS = ["bg-[#FFE24A]", "bg-[#5CE1E6]", "bg-[#FF8FB8]", "bg-[#FFF8E8]"];
const BADGE_STYLES = [
  "bg-[#111] text-[#FFE24A] -rotate-2",
  "bg-[#FF4D8D] text-[#111] rotate-1",
  "bg-[#FFF8E8] text-[#111] -rotate-1",
  "bg-[#5CE1E6] text-[#111] rotate-2",
];
const PANEL_SHADOWS = [
  "shadow-[8px_8px_0_0_#FF4D8D]",
  "shadow-[8px_8px_0_0_#5CE1E6]",
  "shadow-[8px_8px_0_0_#FFE24A]",
];
const BTN_DARK =
  "inline-flex min-h-[52px] items-center justify-center gap-2 border-[3px] border-[#111] bg-[#111] px-6 py-3 text-base font-bold text-[#FFE24A] shadow-[5px_5px_0_0_#FF4D8D] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#FF4D8D] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#FF4D8D]";
const BTN_LIGHT =
  "inline-flex min-h-[52px] items-center justify-center gap-2 border-[3px] border-[#111] bg-[#FFF8E8] px-6 py-3 text-base font-bold text-[#111] shadow-[5px_5px_0_0_#111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#111]";

function Halftone({
  className = "",
  color = "#111111",
  size = 9,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: `radial-gradient(${color} 1.25px, transparent 1.25px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}

function Eyebrow({
  children,
  ink = false,
}: {
  children: React.ReactNode;
  ink?: boolean;
}) {
  return (
    <p
      className={`inline-flex -rotate-1 items-center gap-1.5 rounded-full border-2 border-[#111] px-3.5 py-1 font-punk-block text-xs tracking-[0.14em] shadow-[3px_3px_0_0_#111] sm:text-base ${
        ink ? "bg-[#111] text-[#FFE24A]" : "bg-[#FFE24A] text-[#111]"
      }`}
    >
      <Sparkle className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" color={ink ? "#FFE24A" : "#FF4D8D"} />
      {children}
    </p>
  );
}

function displayFont(locale: SongcampLocale): string {
  return locale === "en" ? "font-punk-block uppercase" : "font-punk-display";
}

function SectionTitle({
  children,
  locale = "ko",
  light = false,
  shadow = false,
  className = "",
}: {
  children: React.ReactNode;
  locale?: SongcampLocale;
  light?: boolean;
  shadow?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`mt-4 whitespace-pre-line text-balance break-keep ${
        locale === "en"
          ? "font-punk-block text-[2.6rem] uppercase leading-[0.95] tracking-[0.005em] sm:text-[3.4rem] md:text-[4rem]"
          : "font-punk-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-5xl md:text-[3.6rem]"
      } ${light ? "text-[#FFF8E8]" : "text-[#111]"} ${
        shadow ? "[text-shadow:4px_4px_0_#FF4D8D]" : ""
      } ${className}`}
    >
      {children}
    </h2>
  );
}

function Ticker({ items, locale }: { items: string[]; locale: SongcampLocale }) {
  const itemColors = ["text-[#FFE24A]", "text-[#FFF8E8]", "text-[#FF9BC2]", "text-[#8BF2F5]"];
  const group = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={`${key}-${index}`} className="flex shrink-0 items-center">
          <span
            className={`whitespace-nowrap text-base tracking-[0.03em] sm:text-xl ${
              locale === "en" ? "font-punk-block uppercase" : "font-punk-display"
            } ${itemColors[index % itemColors.length]}`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="mx-3 flex items-center gap-2.5 sm:mx-4">
            {index % 3 === 0 ? (
              <Sparkle className="h-4 w-4 sm:h-5 sm:w-5" color="#FF4D8D" />
            ) : index % 3 === 1 ? (
              <MusicNote className="h-4 w-4 sm:h-5 sm:w-5" color="#5CE1E6" />
            ) : (
              <Flower className="h-5 w-5 sm:h-6 sm:w-6" color="#FF8FB8" />
            )}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y-[3px] border-[#111] bg-[#111] py-2.5"
    >
      <div className="songcamp-ticker-track">
        {group("a")}
        {group("b")}
      </div>
    </div>
  );
}

export default function SongcampPage({
  locale,
  closed,
}: {
  locale: SongcampLocale;
  closed: boolean;
}) {
  const t = SONGCAMP_COPY[locale];
  const pageUrl = `${SITE_URL}${t.path}`;
  const titleLines = t.hero.title.split("\n");
  const tickerItems = [
    t.hero.title.replace("\n", " "),
    t.hero.eyebrow,
    ...t.hero.badges,
  ];
  const posterAlt =
    locale === "en"
      ? "Pungcheon-ri Song Camp official poster"
      : "풍천리 송캠프 공식 포스터";

  return (
    <article className="overflow-hidden bg-[#FFF8E8] text-[#111]">
      {/* ── 히어로 ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#FFE24A] px-4 pb-12 pt-24 text-[#111] sm:px-6 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32">
        <Halftone className="-right-24 top-6 h-[480px] w-[480px] rotate-12 opacity-25" />
        <div
          aria-hidden="true"
          className="absolute left-[2.5%] top-28 hidden h-24 w-24 rotate-12 rounded-[28px] border-[4px] border-[#111] bg-[#5CE1E6] shadow-[6px_6px_0_0_#111] lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-24 left-[47%] hidden h-16 w-16 rounded-full border-[4px] border-[#111] bg-[#FF4D8D] lg:block"
        />
        <Sparkle className="songcamp-float absolute right-[43%] top-24 hidden h-11 w-11 lg:block" color="#FF4D8D" />
        <Flower className="songcamp-float absolute bottom-28 left-[2%] hidden h-14 w-14 lg:block" color="#FF8FB8" />
        <MusicNote className="absolute bottom-32 right-[5%] hidden h-10 w-10 rotate-12 lg:block" color="#111111" />
        <Sparkle className="absolute left-[45%] bottom-36 hidden h-7 w-7 rotate-12 xl:block" color="#5CE1E6" />
        <Halftone
          className="bottom-0 left-0 h-44 w-full opacity-25 [mask-image:linear-gradient(0deg,#000,transparent)]"
          size={8}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex -rotate-1 items-center gap-2 rounded-full border-[3px] border-[#111] bg-[#111] px-3.5 py-1.5 font-punk-display text-[11px] tracking-[0.08em] text-[#FFE24A] shadow-[3px_3px_0_0_#FF4D8D] sm:text-sm">
                <Sparkle className="h-3 w-3 shrink-0" color="#FF4D8D" />
                {t.hero.eyebrow}
              </p>
              <Link
                href={t.langSwitch.href}
                hrefLang={locale === "ko" ? "en" : "ko"}
                className="inline-flex min-h-[40px] rotate-1 items-center rounded-full border-2 border-[#111] bg-[#FFF8E8] px-4 py-1.5 text-xs font-bold text-[#111] shadow-[3px_3px_0_0_#111] transition-colors hover:bg-[#5CE1E6]"
              >
                {t.langSwitch.label}
              </Link>
            </div>

            <h1
              className={`mt-6 leading-[0.86] ${
                locale === "en"
                  ? "font-punk-block text-[2.75rem] uppercase tracking-[-0.01em] sm:text-[4.1rem] lg:text-[5.1rem]"
                  : "font-punk-display text-[4.5rem] tracking-[-0.02em] sm:text-[6.2rem] lg:text-[7.2rem]"
              }`}
            >
              <span className="block whitespace-nowrap text-[#111]">{titleLines[0]}</span>
              <span className="block whitespace-nowrap text-[#FFF8E8] [-webkit-text-stroke:2px_#111] [text-shadow:5px_5px_0_#111] sm:[text-shadow:7px_7px_0_#111]">
                {titleLines[1]}
              </span>
            </h1>

            <p
              className={`relative mt-6 inline-block max-w-full -rotate-1 whitespace-pre-line rounded-[22px] border-[3px] border-[#111] bg-[#FFF8E8] px-5 py-3.5 break-keep text-lg leading-[1.35] shadow-[5px_5px_0_0_#111] sm:text-2xl ${
                locale === "en" ? "font-punk-block uppercase tracking-[0.01em]" : "font-punk-display"
              }`}
            >
              {t.hero.tagline}
            </p>

            <p className="mt-6 max-w-xl break-keep text-[16px] font-medium leading-relaxed text-[#111]/85 sm:text-[17px]">
              {t.hero.lead}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {t.hero.badges.map((badge, index) => (
                <li
                  key={badge}
                  className={`songcamp-wiggle rounded-full border-2 border-[#111] px-4 py-1.5 text-sm font-bold shadow-[3px_3px_0_0_#111] ${
                    BADGE_STYLES[index % BADGE_STYLES.length]
                  }`}
                >
                  {badge}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a href="#apply" className={BTN_DARK}>
                {t.hero.primaryCta}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href="#about" className={BTN_LIGHT}>
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]">
            <WashiTape tone="cream" className="-left-6 -top-4 h-8 w-24 -rotate-[28deg]" />
            <WashiTape tone="cyan" className="-right-5 -bottom-4 h-8 w-24 rotate-[-24deg]" />
            <div className="relative rotate-[1.5deg] rounded-[8px] border-[3px] border-[#111] bg-[#111] p-2 shadow-[10px_10px_0_0_#111] sm:p-3">
              <SongcampPoster locale={locale} alt={posterAlt} priority />
            </div>
            <SongcampStamp
              locale={locale}
              className={`absolute -left-5 -top-5 z-10 h-20 w-20 -rotate-[10deg] shadow-[4px_4px_0_0_#111] sm:-left-7 sm:-top-7 sm:h-28 sm:w-28 sm:shadow-[5px_5px_0_0_#111] ${
                locale === "en" ? "text-[9px] sm:text-[13px]" : "text-[12px] sm:text-[17px]"
              }`}
            />
            <div className="songcamp-float pointer-events-none absolute -right-5 -top-12 z-30 w-24 sm:-right-7 sm:-top-14 sm:w-28">
              <Raccoon pose="peek" className="h-auto w-full drop-shadow-[4px_4px_0_#111]" />
            </div>
            <Sparkle className="absolute -right-8 bottom-16 z-20 hidden h-9 w-9 sm:block" color="#5CE1E6" />
            <Sparkle className="absolute -left-6 bottom-10 z-0 h-6 w-6" color="#FF4D8D" />
          </div>
        </div>

        <p className="relative mx-auto mt-12 max-w-6xl border-t-[3px] border-[#111] pt-4 text-sm font-medium tracking-[0.01em] text-[#111]/80 sm:mt-14">
          {t.hero.posterLine}
        </p>
      </section>

      <Ticker items={tickerItems} locale={locale} />

      {/* ── 왜 풍천리인가 ───────────────────────────────────────── */}
      <section
        id="about"
        className="relative scroll-mt-24 overflow-hidden border-b-[3px] border-[#111] bg-[#FFF8E8] px-4 py-16 sm:px-6 md:py-24"
      >
        <Halftone className="-left-24 bottom-0 h-72 w-72 opacity-20" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
            <div>
              <Eyebrow>{t.about.eyebrow}</Eyebrow>
              <SectionTitle locale={locale}>{t.about.title}</SectionTitle>
            </div>
            <div className="relative rounded-[28px] border-[3px] border-[#111] bg-white p-5 pt-11 shadow-[7px_7px_0_0_#111] sm:p-7 sm:pt-12 lg:rotate-[0.4deg]">
              <WashiTape tone="pink" className="-top-3 left-6 h-6 w-24 -rotate-3" />
              <div className="pointer-events-none absolute -top-12 right-4 w-20 sm:-top-14 sm:right-6 sm:w-24">
                <Raccoon pose="wave" className="h-auto w-full drop-shadow-[3px_3px_0_#111]" />
              </div>
              <div className="space-y-4 text-[16px] font-normal leading-[1.85] text-[#111]/85 sm:text-[17px]">
                {t.about.body.map((paragraph) => (
                  <p key={paragraph} className="break-keep">
                    {paragraph}
                  </p>
                ))}
                <Link
                  href={t.about.linkHref}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#FFF8E8] px-4 py-1.5 text-[15px] font-bold text-[#111] shadow-[3px_3px_0_0_#111] transition-all hover:-translate-y-0.5 hover:bg-[#FFE24A]"
                >
                  {t.about.linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {t.about.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`relative flex flex-col overflow-hidden rounded-[24px] border-[3px] border-[#111] p-4 shadow-[5px_5px_0_0_#111] sm:p-5 ${
                  ["bg-[#FFE24A]", "bg-[#5CE1E6]", "bg-[#FFB3D1]", "bg-white"][index % 4]
                } ${index % 2 === 0 ? "md:-rotate-1" : "md:rotate-1"}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full border-[3px] border-[#111]/15 bg-white/35"
                />
                <Sparkle
                  className="absolute right-3 top-3 h-4 w-4 sm:h-5 sm:w-5"
                  color={index % 2 === 0 ? "#111111" : "#FFF8E8"}
                />
                <dt className="order-2 mt-1 text-sm font-semibold text-[#111]/75">{stat.label}</dt>
                <dd
                  className={`order-1 break-keep ${displayFont(locale)} text-2xl leading-none text-[#111] sm:text-3xl`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 캠프에서 하는 일 ─────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b-[3px] border-[#111] bg-[#FF4D8D] px-4 py-16 sm:px-6 md:py-24">
        <Halftone className="-right-20 top-10 h-80 w-80 rotate-12 opacity-25" />
        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>{t.program.eyebrow}</Eyebrow>
            <SectionTitle locale={locale}>{t.program.title}</SectionTitle>
            <p className="mt-5 max-w-2xl break-keep text-[16px] font-medium leading-relaxed text-[#111]/85 sm:text-[17px]">
              {t.program.intro}
            </p>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {t.program.items.map((item, index) => {
              const isLast = index === t.program.items.length - 1;
              const tapeTones = ["pink", "yellow", "cyan", "cream"] as const;
              return (
                <li
                  key={item.title}
                  className={`relative rounded-[26px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 pt-8 shadow-[7px_7px_0_0_#111] transition-transform hover:-translate-y-1.5 hover:rotate-0 sm:p-6 sm:pt-9 ${
                    isLast ? "md:col-span-2" : ""
                  } ${index % 2 === 0 ? "md:-rotate-[0.5deg]" : "md:rotate-[0.5deg]"}`}
                >
                  <WashiTape
                    tone={tapeTones[index % tapeTones.length]}
                    className="-top-3 left-7 h-6 w-20 -rotate-3"
                  />
                  <Sparkle
                    className="absolute right-5 top-4 h-5 w-5 sm:h-6 sm:w-6"
                    color={index % 2 === 0 ? "#FF4D8D" : "#5CE1E6"}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-[#111] font-punk-block text-2xl leading-none shadow-[3px_3px_0_0_#111] ${
                        STICKER_COLORS[index % STICKER_COLORS.length]
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] border-[3px] border-[#111] p-2 shadow-[3px_3px_0_0_#111] ${
                        ["bg-white", "bg-[#FFE24A]", "bg-[#D5F8F8]", "bg-[#FFD9E6]"][index % 4]
                      }`}
                    >
                      <DoodleIcon
                        name={PROGRAM_DOODLES[index] ?? "write"}
                        className="h-full w-full"
                      />
                    </span>
                    <h3
                      className={`min-w-0 break-keep ${displayFont(locale)} text-2xl leading-tight text-[#111]`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80 sm:text-base">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 inline-block border-l-4 border-[#111] pl-3 break-keep text-sm font-medium leading-relaxed text-[#111]/85 sm:text-[15px]">
            {t.program.note}
          </p>
        </div>
      </section>

      {/* ── 참여 방식 ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b-[3px] border-[#111] bg-[#5CE1E6] px-4 py-16 sm:px-6 md:py-24">
        <Halftone className="-left-24 top-12 h-72 w-72 opacity-20" />
        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>{t.how.eyebrow}</Eyebrow>
            <SectionTitle locale={locale}>{t.how.title}</SectionTitle>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {t.how.cards.map((card, index) => (
              <div
                key={card.title}
                className={`relative rounded-[28px] border-[3px] border-[#111] p-6 pt-10 shadow-[8px_8px_0_0_#111] sm:p-8 sm:pt-11 ${
                  index === 0 ? "bg-[#FFE24A] md:-rotate-[0.6deg]" : "bg-[#FFF8E8] md:rotate-[0.6deg]"
                }`}
              >
                <WashiTape
                  tone={index === 0 ? "cyan" : "pink"}
                  className="-top-3 left-7 h-6 w-24 -rotate-2"
                />
                <DoodleIcon
                  name={index === 0 ? "write" : "collab"}
                  className="pointer-events-none absolute right-5 top-3 h-14 w-14 sm:right-6 sm:top-4 sm:h-16 sm:w-16"
                />
                <p
                  className={`inline-flex max-w-[75%] -rotate-1 items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#111] px-3.5 py-1 text-xs tracking-[0.06em] text-[#FFE24A] sm:text-sm ${displayFont(locale)}`}
                >
                  <Sparkle className="h-3 w-3 shrink-0" color="#FF4D8D" />
                  {card.label}
                </p>
                <h3
                  className={`mt-4 break-keep ${displayFont(locale)} text-3xl leading-[1.1] text-[#111] sm:text-4xl`}
                >
                  {card.title}
                </h3>
                <p className="mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80 sm:text-base">
                  {card.body}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {card.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 break-keep text-[15px] font-medium text-[#111]"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#111] ${
                          index === 0 ? "bg-[#5CE1E6] text-[#111]" : "bg-[#FF8FB8] text-[#111]"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={4} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="relative mt-6 overflow-hidden rounded-[28px] border-[3px] border-[#111] bg-[#111] px-6 py-7 text-[#FFF8E8] shadow-[8px_8px_0_0_#FF4D8D] sm:px-8 sm:py-8">
            <Halftone
              className="right-0 top-0 h-32 w-56 opacity-40"
              color="#FF4D8D"
              size={8}
            />
            <Sparkle className="absolute right-6 top-5 h-6 w-6 rotate-12 sm:h-7 sm:w-7" color="#5CE1E6" />
            <div className="pointer-events-none absolute -bottom-4 right-4 hidden w-28 sm:block">
              <Raccoon pose="wave" className="h-auto w-full" />
            </div>
            <div className="relative sm:pr-28">
              <h3
                className={`break-keep ${displayFont(locale)} text-2xl leading-snug text-[#FFE24A] sm:text-3xl`}
              >
                {t.how.bannerTitle}
              </h3>
              <p className="mt-3 max-w-3xl break-keep text-[15px] font-normal leading-relaxed text-[#FFF8E8]/85 sm:text-base">
                {t.how.bannerBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 이틀의 흐름 + 참가 안내 ──────────────────────────────── */}
      <section className="relative overflow-hidden border-b-[3px] border-[#111] bg-[#FFF8E8] px-4 py-16 sm:px-6 md:py-24">
        <Halftone className="-right-16 top-16 h-64 w-64 rotate-12 opacity-20" />
        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>{t.flow.eyebrow}</Eyebrow>
            <SectionTitle locale={locale}>{t.flow.title}</SectionTitle>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {t.flow.days.map((day, index) => (
              <li
                key={day.label}
                className={`relative rounded-[28px] border-[3px] border-[#111] bg-white shadow-[7px_7px_0_0_#111] ${
                  index === 0 ? "md:-rotate-[0.4deg]" : "md:rotate-[0.4deg]"
                }`}
              >
                <WashiTape
                  tone={index === 0 ? "yellow" : "pink"}
                  className="-top-3 left-7 h-6 w-24 -rotate-2"
                />
                <div
                  className={`flex items-center justify-between gap-3 rounded-t-[24px] border-b-[3px] border-[#111] px-5 py-3.5 sm:px-6 ${
                    index === 0 ? "bg-[#5CE1E6]" : "bg-[#FF8FB8]"
                  }`}
                >
                  <p
                    className={`inline-flex items-center gap-2 ${displayFont(locale)} text-sm tracking-[0.06em] text-[#111] sm:text-base`}
                  >
                    <Sparkle className="h-4 w-4 shrink-0" color="#FFF8E8" />
                    {day.label}
                  </p>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 rotate-6 items-center justify-center rounded-full border-[3px] border-[#111] bg-[#FFF8E8] font-punk-block text-2xl leading-none shadow-[3px_3px_0_0_#111]"
                  >
                    {index + 1}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3
                    className={`break-keep ${displayFont(locale)} text-2xl leading-[1.15] text-[#111] sm:text-3xl`}
                  >
                    {day.title}
                  </h3>
                  <p className="mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80">
                    {day.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {day.tags.map((tag, tagIndex) => (
                      <li
                        key={tag}
                        className={`rounded-full border-2 border-[#111] px-3 py-1 text-sm font-bold shadow-[2px_2px_0_0_#111] ${
                          ["bg-[#FFE24A]", "bg-[#FFF8E8]", "bg-[#BFF7F9]"][tagIndex % 3]
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 break-keep border-l-4 border-[#111] pl-3 text-sm font-medium leading-relaxed text-[#111]/75">
            {t.flow.note}
          </p>

          <div className="mt-16 md:mt-20">
            <div className="max-w-3xl">
              <Eyebrow>{t.practical.eyebrow}</Eyebrow>
              <SectionTitle locale={locale}>{t.practical.title}</SectionTitle>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.practical.cards.map((card, index) => (
                <div
                  key={card.title}
                  className={`relative rounded-[24px] border-[3px] border-[#111] bg-white p-5 shadow-[5px_5px_0_0_#111] ${
                    index % 2 === 0 ? "lg:-rotate-[0.6deg]" : "lg:rotate-[0.6deg]"
                  }`}
                >
                  <Sparkle
                    className="absolute right-4 top-4 h-5 w-5"
                    color={index % 2 === 0 ? "#FF8FB8" : "#5CE1E6"}
                  />
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-[18px] border-[3px] border-[#111] p-2 shadow-[3px_3px_0_0_#111] ${
                      ["bg-[#FFF3B0]", "bg-[#D5F8F8]", "bg-[#FFD9E6]", "bg-[#FFF8E8]"][index % 4]
                    }`}
                  >
                    <DoodleIcon
                      name={PRACTICAL_DOODLES[index] ?? "free"}
                      className="h-full w-full"
                    />
                  </span>
                  <h3
                    className={`mt-4 break-keep ${displayFont(locale)} text-xl leading-tight text-[#111]`}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-2 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative mt-6 flex flex-col gap-2 rounded-[26px] border-[3px] border-[#111] bg-[#111] px-6 py-5 text-[#FFF8E8] shadow-[7px_7px_0_0_#FF4D8D] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8">
              <span
                aria-hidden="true"
                className="absolute -left-3.5 top-1/2 hidden h-6 w-6 -translate-y-1/2 rounded-full border-[3px] border-[#111] bg-[#FFF8E8] sm:block"
              />
              <span
                aria-hidden="true"
                className="absolute -right-3.5 top-1/2 hidden h-6 w-6 -translate-y-1/2 rounded-full border-[3px] border-[#111] bg-[#FFF8E8] sm:block"
              />
              <Sparkle className="absolute right-8 top-3 h-4 w-4 rotate-12" color="#5CE1E6" />
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#FFE24A] text-[#FFE24A]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-punk-display text-sm tracking-[0.08em] text-[#FFE24A] sm:text-base">
                  {t.practical.deadlineLabel}
                </p>
              </div>
              <div className="sm:border-l-2 sm:border-dashed sm:border-[#FFF8E8]/30 sm:pl-8 sm:text-right">
                <p className="font-punk-display text-2xl leading-tight text-[#FFE24A] sm:text-3xl">
                  {t.practical.deadlineValue}
                </p>
                <p className="mt-1 break-keep text-sm font-normal text-[#FFF8E8]/75">
                  {t.practical.deadlineNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 캠프 이후 ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b-[3px] border-[#111] bg-[#111] px-4 py-16 text-[#FFF8E8] sm:px-6 md:py-24">
        <Halftone
          className="-left-20 bottom-0 h-80 w-80 rotate-12 opacity-40"
          color="#FF4D8D"
          size={10}
        />
        <Halftone
          className="-right-16 top-8 h-64 w-64 -rotate-12 opacity-35"
          color="#FFE24A"
          size={9}
        />
        <Sparkle className="songcamp-float absolute left-[46%] top-24 hidden h-8 w-8 xl:block" color="#5CE1E6" />
        <div className="pointer-events-none absolute right-4 top-10 hidden w-32 lg:block xl:right-12 xl:w-36">
          <Raccoon pose="cheer" className="songcamp-float h-auto w-full drop-shadow-[4px_4px_0_#FF4D8D]" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>{t.after.eyebrow}</Eyebrow>
            <SectionTitle locale={locale} light shadow>
              {t.after.title}
            </SectionTitle>
            <p className="mt-5 max-w-2xl break-keep text-[16px] font-normal leading-relaxed text-[#FFF8E8]/80 sm:text-[17px]">
              {t.after.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-7">
            {t.after.cards.map((card, index) => (
              <div
                key={card.title}
                className={`relative flex flex-col overflow-hidden rounded-[28px] border-[3px] border-[#111] p-6 text-[#111] sm:p-7 ${[
                  "bg-[#FFE24A]",
                  "bg-[#FFF8E8]",
                  "bg-[#FF8FB8]",
                ][index % 3]} ${PANEL_SHADOWS[index % PANEL_SHADOWS.length]} ${
                  index === 0 ? "md:-rotate-[0.6deg]" : index === 1 ? "md:rotate-[0.4deg]" : "md:-rotate-[0.3deg]"
                }`}
              >
                <WashiTape
                  tone={(["cyan", "pink", "cream"] as const)[index % 3]}
                  className="-top-1 left-7 h-5 w-20 -rotate-2"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-7 -top-7 h-20 w-20 rounded-full border-[3px] border-[#111]/15 bg-white/35"
                />
                <Sparkle
                  className="absolute right-5 top-5 h-5 w-5 sm:h-6 sm:w-6"
                  color={index === 0 ? "#FF4D8D" : index === 1 ? "#5CE1E6" : "#FFE24A"}
                />
                <p className="relative font-punk-marker text-sm leading-none text-[#111]/75">{card.tag}</p>
                <h3 className={`relative mt-3 break-keep ${displayFont(locale)} text-3xl leading-[1.1]`}>
                  {card.title}
                </h3>
                <p className="relative mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80">
                  {card.body}
                </p>
                {card.meta && (
                  <p className="relative mt-4 break-keep border-t-2 border-dashed border-[#111]/60 pt-3 text-sm font-normal leading-relaxed text-[#111]/70">
                    {card.meta}
                  </p>
                )}
                {card.linkLabel && (
                  <a
                    href={SONGCAMP_STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-5 inline-flex items-center gap-1.5 self-start rounded-full border-2 border-[#111] bg-[#FFF8E8] px-4 py-1.5 text-sm font-bold text-[#111] shadow-[3px_3px_0_0_#111] transition-all hover:-translate-y-0.5 hover:bg-[#FFE24A]"
                  >
                    {card.linkLabel}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="mt-7 break-keep text-sm font-normal leading-relaxed text-[#FFF8E8]/65">
            {t.after.note}
          </p>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b-[3px] border-[#111] bg-[#5CE1E6] px-4 py-16 sm:px-6 md:py-24">
        <Halftone className="-left-20 bottom-0 h-72 w-72 opacity-20" />
        <div className="relative mx-auto grid max-w-6xl gap-9 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <SectionTitle locale={locale}>{t.faq.title}</SectionTitle>
            <div className="relative mt-6 inline-flex items-center gap-3">
              <span className="inline-block rotate-[-4deg] rounded-[18px] border-[3px] border-[#111] bg-[#FFE24A] px-4 py-2 font-punk-marker text-xl leading-none text-[#111] shadow-[4px_4px_0_0_#111] sm:text-2xl">
                ASK US!
              </span>
              <Sparkle className="h-8 w-8 -rotate-12" color="#FF8FB8" />
            </div>
            <div className="songcamp-float pointer-events-none mt-3 w-24 sm:w-28">
              <Raccoon pose="wave" className="h-auto w-full drop-shadow-[4px_4px_0_#111]" />
            </div>
          </div>
          <div className="space-y-5">
            {t.faq.items.map((item) => (
              <details
                key={item.q}
                className="group relative rounded-[22px] border-[3px] border-[#111] bg-[#FFF8E8] shadow-[5px_5px_0_0_#111] open:bg-[#FFE24A]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 left-7 h-4 w-4 rotate-45 border-b-2 border-r-2 border-[#111] bg-[#FFF8E8] group-open:bg-[#FFE24A]"
                />
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden sm:px-5">
                  <span className="break-keep text-[16px] font-bold leading-snug text-[#111] sm:text-[17px]">
                    {item.q}
                  </span>
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#111] bg-[#111] text-[#FFE24A] transition-transform group-open:rotate-45">
                    <Plus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                </summary>
                <div className="mx-4 border-t-2 border-dashed border-[#111]/45 pb-4 pt-3 sm:mx-5">
                  <p className="break-keep pr-4 text-[15px] font-normal leading-relaxed text-[#111]/80">
                    {item.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 신청 ───────────────────────────────────────────────── */}
      <section
        id="apply"
        className="relative scroll-mt-20 overflow-hidden border-b-[3px] border-[#111] bg-[#FFE24A] px-4 py-16 sm:px-6 md:py-24"
      >
        <Halftone className="-right-24 top-24 h-80 w-80 rotate-12 opacity-25" />
        <Sparkle className="songcamp-float absolute left-[3%] top-16 hidden h-10 w-10 lg:block" color="#FF4D8D" />
        <Flower className="absolute bottom-14 left-[4%] hidden h-12 w-12 rotate-12 lg:block" color="#FF8FB8" />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-12">
          <div>
            <Eyebrow ink>{t.apply.eyebrow}</Eyebrow>
            <SectionTitle locale={locale}>{t.apply.title}</SectionTitle>
            <p className="mt-5 break-keep text-[16px] font-medium leading-relaxed text-[#111]/85 sm:text-[17px]">
              {t.apply.intro}
            </p>

            <p className="mt-6 inline-flex -rotate-1 items-center gap-2 rounded-full border-[3px] border-[#111] bg-[#FF8FB8] px-4 py-2.5 text-sm font-bold text-[#111] shadow-[4px_4px_0_0_#111]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {t.apply.deadline}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {t.apply.facts.map((fact) => (
                <li
                  key={fact}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#111] bg-[#FFF8E8] px-3.5 py-1.5 text-sm font-bold text-[#111] shadow-[2px_2px_0_0_#111]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#111] bg-[#FF8FB8] text-[#111]">
                    <Check className="h-3 w-3" strokeWidth={4} aria-hidden="true" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>

            <div className="relative mt-8 rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 pt-12 shadow-[7px_7px_0_0_#111] sm:p-6 sm:pt-14 lg:-rotate-[0.5deg]">
              <WashiTape tone="cyan" className="-top-3 left-7 h-6 w-24 -rotate-3" />
              <div className="pointer-events-none absolute -top-12 right-4 w-20 sm:-top-14 sm:right-6 sm:w-24">
                <Raccoon pose="wave" className="h-auto w-full drop-shadow-[3px_3px_0_#111]" />
              </div>
              <Sparkle className="absolute right-24 top-4 h-5 w-5 sm:right-28" color="#FF4D8D" />
              <h3 className={`break-keep ${displayFont(locale)} text-2xl leading-tight text-[#111]`}>
                {t.apply.contactTitle}
              </h3>
              <p className="mt-2 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80">
                {t.apply.contactBody}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={SONGCAMP_OPEN_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN_DARK} min-h-[46px] px-4 py-2 text-sm`}
                >
                  {t.apply.chatCta}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={locale === "en" ? SONGCAMP_CARPOOL_EN_PATH : SONGCAMP_CARPOOL_KO_PATH}
                  className={`${BTN_LIGHT} min-h-[46px] px-4 py-2 text-sm`}
                >
                  {locale === "en" ? "Carpool seats" : "카풀 좌석 신청"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SONGCAMP_ORG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN_LIGHT} min-h-[46px] px-4 py-2 text-sm`}
                >
                  {t.apply.orgCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div id="apply-form" className="scroll-mt-24">
            <SongcampApplyForm locale={locale} initialClosed={closed} />
          </div>
        </div>
      </section>

      {/* ── 공유 ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#FFF8E8] px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="relative rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-6 shadow-[9px_9px_0_0_#111] [&_button]:rounded-full [&_button]:border-2 [&_button]:border-[#111] [&_button]:font-bold [&_button]:shadow-[3px_3px_0_0_#111] sm:p-8 md:p-10">
            <WashiTape tone="yellow" className="-top-3 left-8 h-6 w-24 -rotate-3" />
            <WashiTape tone="pink" className="-top-3 right-10 h-6 w-24 rotate-2" />
            <Sparkle className="songcamp-float absolute right-8 top-8 h-7 w-7 rotate-12" color="#5CE1E6" />
            <Flower className="pointer-events-none absolute -bottom-4 right-32 hidden h-10 w-10 rotate-12 sm:block" color="#FF8FB8" />
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div>
                <Eyebrow>{t.share.eyebrow}</Eyebrow>
                <SectionTitle locale={locale} className="!mt-4 !text-[2rem] sm:!text-[2.5rem]">
                  {t.share.title}
                </SectionTitle>
                <p className="mt-4 max-w-2xl break-keep text-[15px] font-normal leading-relaxed text-[#111]/80 sm:text-base">
                  {t.share.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {t.share.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#FFF8E8] px-4 py-1.5 text-sm font-bold text-[#111] shadow-[3px_3px_0_0_#111] transition-all hover:-translate-y-0.5 hover:bg-[#FFE24A]"
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
              <div className="min-w-0 md:pb-1">
                <ShareButtons
                  title={t.ogTitle}
                  url={pageUrl}
                  locale={locale === "en" ? "en" : "ko"}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
