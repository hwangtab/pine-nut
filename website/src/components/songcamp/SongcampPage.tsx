import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarClock,
  Car,
  Check,
  Clock,
  ExternalLink,
  MessagesSquare,
  Mic2,
  Music2,
  PenLine,
  Plus,
  Ticket,
  Trees,
  UsersRound,
  Video,
} from "lucide-react";
import ShareButtons from "@/components/ShareButtons";
import SongcampApplyForm from "@/components/songcamp/SongcampApplyForm";
import SongcampPoster from "@/components/songcamp/SongcampPoster";
import SongcampStamp from "@/components/songcamp/SongcampStamp";
import { SONGCAMP_COPY } from "@/lib/songcamp-copy";
import {
  SONGCAMP_OPEN_CHAT_URL,
  SONGCAMP_ORG_URL,
  SONGCAMP_STUDIO_URL,
  type SongcampLocale,
} from "@/lib/songcamp";
import { SITE_URL } from "@/lib/site-config";

const PROGRAM_ICONS = [Trees, MessagesSquare, PenLine, UsersRound, Mic2, Music2, Video];
const PRACTICAL_ICONS = [Ticket, BedDouble, Car, CalendarClock];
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
  "inline-flex min-h-[52px] items-center justify-center gap-2 border-[3px] border-[#111] bg-[#111] px-6 py-3 text-base font-black text-[#FFE24A] shadow-[5px_5px_0_0_#FF4D8D] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#FF4D8D] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#FF4D8D]";
const BTN_LIGHT =
  "inline-flex min-h-[52px] items-center justify-center gap-2 border-[3px] border-[#111] bg-[#FFF8E8] px-6 py-3 text-base font-black text-[#111] shadow-[5px_5px_0_0_#111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#111]";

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
      className={`inline-flex -rotate-1 items-center border-2 border-[#111] px-3 py-1 font-punk-display text-[11px] tracking-[0.12em] shadow-[3px_3px_0_0_#111] sm:text-sm ${
        ink ? "bg-[#111] text-[#FFE24A]" : "bg-[#FFE24A] text-[#111]"
      }`}
    >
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
  const group = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={`${key}-${index}`} className="flex shrink-0 items-center">
          <span
            className={`whitespace-nowrap text-base tracking-[0.03em] sm:text-xl ${
              locale === "en" ? "font-punk-block uppercase" : "font-punk-display"
            }`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="mx-4 text-[#FF4D8D] sm:mx-5">
            ★
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y-[3px] border-[#111] bg-[#111] py-2.5 text-[#FFE24A]"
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
          className="absolute left-[3%] top-28 hidden h-24 w-24 rotate-12 border-[4px] border-[#111] bg-[#5CE1E6] shadow-[6px_6px_0_0_#111] lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-24 left-[47%] hidden h-16 w-16 rounded-full border-[4px] border-[#111] bg-[#FF4D8D] lg:block"
        />
        <Halftone
          className="bottom-0 left-0 h-44 w-full opacity-25 [mask-image:linear-gradient(0deg,#000,transparent)]"
          size={8}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex -rotate-1 items-center border-[3px] border-[#111] bg-[#111] px-3 py-1.5 font-punk-display text-[11px] tracking-[0.08em] text-[#FFE24A] shadow-[3px_3px_0_0_#FF4D8D] sm:text-sm">
                {t.hero.eyebrow}
              </p>
              <Link
                href={t.langSwitch.href}
                hrefLang={locale === "ko" ? "en" : "ko"}
                className="inline-flex min-h-[40px] rotate-1 items-center border-2 border-[#111] bg-[#FFF8E8] px-3 py-1.5 text-xs font-black text-[#111] shadow-[3px_3px_0_0_#111] transition-colors hover:bg-[#5CE1E6]"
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
              className={`mt-6 inline-block max-w-full -rotate-1 whitespace-pre-line border-[3px] border-[#111] bg-[#FFF8E8] px-4 py-3 break-keep text-lg leading-[1.35] shadow-[5px_5px_0_0_#111] sm:text-2xl ${
                locale === "en" ? "font-punk-block uppercase tracking-[0.01em]" : "font-punk-display"
              }`}
            >
              {t.hero.tagline}
            </p>

            <p className="mt-6 max-w-xl break-keep text-[16px] font-bold leading-relaxed text-[#111]/85 sm:text-[17px]">
              {t.hero.lead}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {t.hero.badges.map((badge, index) => (
                <li
                  key={badge}
                  className={`border-2 border-[#111] px-3 py-1.5 text-sm font-black shadow-[3px_3px_0_0_#111] ${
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
            <span
              aria-hidden="true"
              className="absolute -left-6 -top-4 z-10 h-8 w-24 -rotate-[28deg] border-2 border-[#111]/20 bg-[#FFF8E8]/80"
            />
            <span
              aria-hidden="true"
              className="absolute -right-5 -top-3 z-10 h-8 w-24 rotate-[24deg] border-2 border-[#111]/20 bg-[#5CE1E6]/80"
            />
            <div className="relative rotate-[1.5deg] border-[3px] border-[#111] bg-[#111] p-2 shadow-[10px_10px_0_0_#111] sm:p-3">
              <SongcampPoster locale={locale} alt={posterAlt} priority />
            </div>
            <SongcampStamp
              locale={locale}
              className={`absolute -left-4 -top-6 z-10 h-24 w-24 -rotate-[10deg] shadow-[5px_5px_0_0_#111] sm:-left-7 sm:-top-7 sm:h-28 sm:w-28 ${
                locale === "en" ? "text-[11px] sm:text-[13px]" : "text-[15px] sm:text-[17px]"
              }`}
            />
          </div>
        </div>

        <p className="relative mx-auto mt-12 max-w-6xl border-t-[3px] border-[#111] pt-4 text-sm font-bold tracking-[0.01em] text-[#111]/80 sm:mt-14">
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
            <div className="border-[3px] border-[#111] bg-white p-5 shadow-[7px_7px_0_0_#111] sm:p-7 lg:rotate-[0.4deg]">
              <div className="space-y-4 text-[16px] font-semibold leading-[1.85] text-[#111]/85 sm:text-[17px]">
                {t.about.body.map((paragraph) => (
                  <p key={paragraph} className="break-keep">
                    {paragraph}
                  </p>
                ))}
                <Link
                  href={t.about.linkHref}
                  className="inline-flex items-center gap-1.5 border-b-2 border-[#111] pb-0.5 text-[15px] font-black text-[#111] transition-colors hover:bg-[#FFE24A]"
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
                className={`flex flex-col border-[3px] border-[#111] p-4 shadow-[5px_5px_0_0_#111] sm:p-5 ${
                  ["bg-[#FFE24A]", "bg-[#5CE1E6]", "bg-[#FF4D8D]", "bg-white"][index % 4]
                } ${index % 2 === 0 ? "md:-rotate-1" : "md:rotate-1"}`}
              >
                <dt className="order-2 mt-1 text-sm font-black text-[#111]/75">{stat.label}</dt>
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
            <p className="mt-5 max-w-2xl break-keep text-[16px] font-bold leading-relaxed text-[#111]/85 sm:text-[17px]">
              {t.program.intro}
            </p>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {t.program.items.map((item, index) => {
              const Icon = PROGRAM_ICONS[index] ?? Music2;
              const isLast = index === t.program.items.length - 1;
              return (
                <li
                  key={item.title}
                  className={`relative border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[7px_7px_0_0_#111] transition-transform hover:-translate-y-1 sm:p-6 ${
                    isLast ? "md:col-span-2" : ""
                  } ${index % 2 === 0 ? "md:-rotate-[0.5deg]" : "md:rotate-[0.5deg]"}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-[#111] bg-[#FFE24A] font-punk-display text-lg leading-none shadow-[3px_3px_0_0_#111]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-[#111] bg-[#111] text-[#FFE24A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3
                      className={`min-w-0 break-keep ${displayFont(locale)} text-2xl leading-tight text-[#111]`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80 sm:text-base">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 inline-block border-l-4 border-[#111] pl-3 break-keep text-sm font-bold leading-relaxed text-[#111]/85 sm:text-[15px]">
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
                className={`border-[3px] border-[#111] p-6 shadow-[8px_8px_0_0_#111] sm:p-8 ${
                  index === 0 ? "bg-[#FFE24A] md:-rotate-[0.6deg]" : "bg-[#FFF8E8] md:rotate-[0.6deg]"
                }`}
              >
                <p
                  className={`inline-block -rotate-1 border-2 border-[#111] bg-[#111] px-3 py-1 text-xs tracking-[0.06em] text-[#FFE24A] sm:text-sm ${displayFont(locale)}`}
                >
                  {card.label}
                </p>
                <h3
                  className={`mt-4 break-keep ${displayFont(locale)} text-3xl leading-[1.1] text-[#111] sm:text-4xl`}
                >
                  {card.title}
                </h3>
                <p className="mt-3 break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80 sm:text-base">
                  {card.body}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {card.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 break-keep text-[15px] font-bold text-[#111]"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-[#111] ${
                          index === 0 ? "bg-[#111] text-[#FFE24A]" : "bg-[#FF4D8D] text-[#111]"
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

          <div className="relative mt-6 overflow-hidden border-[3px] border-[#111] bg-[#111] px-6 py-7 text-[#FFF8E8] shadow-[8px_8px_0_0_#FF4D8D] sm:px-8 sm:py-8">
            <Halftone
              className="right-0 top-0 h-32 w-56 opacity-40"
              color="#FF4D8D"
              size={8}
            />
            <h3
              className={`relative break-keep ${displayFont(locale)} text-2xl leading-snug text-[#FFE24A] sm:text-3xl`}
            >
              {t.how.bannerTitle}
            </h3>
            <p className="relative mt-3 max-w-3xl break-keep text-[15px] font-semibold leading-relaxed text-[#FFF8E8]/85 sm:text-base">
              {t.how.bannerBody}
            </p>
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
                className={`relative overflow-hidden border-[3px] border-[#111] bg-white shadow-[7px_7px_0_0_#111] ${
                  index === 0 ? "md:-rotate-[0.4deg]" : "md:rotate-[0.4deg]"
                }`}
              >
                <div
                  className={`flex items-center justify-between gap-3 border-b-[3px] border-[#111] px-5 py-3 sm:px-6 ${
                    index === 0 ? "bg-[#5CE1E6]" : "bg-[#FF4D8D]"
                  }`}
                >
                  <p className={`${displayFont(locale)} text-sm tracking-[0.06em] text-[#111] sm:text-base`}>
                    {day.label}
                  </p>
                  <span
                    aria-hidden="true"
                    className="font-punk-display text-4xl leading-none text-[#111]/20"
                  >
                    0{index + 1}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3
                    className={`break-keep ${displayFont(locale)} text-2xl leading-[1.15] text-[#111] sm:text-3xl`}
                  >
                    {day.title}
                  </h3>
                  <p className="mt-3 break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80">
                    {day.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {day.tags.map((tag, tagIndex) => (
                      <li
                        key={tag}
                        className={`border-2 border-[#111] px-2.5 py-1 text-sm font-black ${
                          tagIndex % 2 === 0 ? "bg-[#FFE24A]" : "bg-[#FFF8E8]"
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
          <p className="mt-5 break-keep border-l-4 border-[#111] pl-3 text-sm font-bold leading-relaxed text-[#111]/75">
            {t.flow.note}
          </p>

          <div className="mt-16 md:mt-20">
            <div className="max-w-3xl">
              <Eyebrow>{t.practical.eyebrow}</Eyebrow>
              <SectionTitle locale={locale}>{t.practical.title}</SectionTitle>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.practical.cards.map((card, index) => {
                const Icon = PRACTICAL_ICONS[index] ?? Check;
                return (
                  <div
                    key={card.title}
                    className={`border-[3px] border-[#111] bg-white p-5 shadow-[5px_5px_0_0_#111] ${
                      index % 2 === 0 ? "lg:-rotate-[0.6deg]" : "lg:rotate-[0.6deg]"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center border-[3px] border-[#111] shadow-[3px_3px_0_0_#111] ${
                        ["bg-[#FFE24A]", "bg-[#5CE1E6]", "bg-[#FF4D8D]", "bg-[#FFF8E8]"][index % 4]
                      }`}
                    >
                      <Icon className="h-5 w-5 text-[#111]" aria-hidden="true" />
                    </span>
                    <h3
                      className={`mt-4 break-keep ${displayFont(locale)} text-xl leading-tight text-[#111]`}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-2 break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-2 border-[3px] border-[#111] bg-[#111] px-5 py-5 text-[#FFF8E8] shadow-[7px_7px_0_0_#FF4D8D] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 shrink-0 text-[#FF4D8D]" aria-hidden="true" />
                <p className="font-punk-display text-sm tracking-[0.08em] text-[#FFE24A] sm:text-base">
                  {t.practical.deadlineLabel}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="font-punk-display text-2xl leading-tight text-[#FFE24A] sm:text-3xl">
                  {t.practical.deadlineValue}
                </p>
                <p className="mt-1 break-keep text-sm font-semibold text-[#FFF8E8]/75">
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
        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow>{t.after.eyebrow}</Eyebrow>
            <SectionTitle locale={locale} light shadow>
              {t.after.title}
            </SectionTitle>
            <p className="mt-5 break-keep text-[16px] font-semibold leading-relaxed text-[#FFF8E8]/80 sm:text-[17px]">
              {t.after.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-7">
            {t.after.cards.map((card, index) => (
              <div
                key={card.title}
                className={`flex flex-col border-[3px] border-[#111] p-6 text-[#111] sm:p-7 ${[
                  "bg-[#FFE24A]",
                  "bg-[#FFF8E8]",
                  "bg-[#FF4D8D]",
                ][index % 3]} ${PANEL_SHADOWS[index % PANEL_SHADOWS.length]} ${
                  index === 0 ? "md:-rotate-[0.6deg]" : index === 1 ? "md:rotate-[0.4deg]" : "md:-rotate-[0.3deg]"
                }`}
              >
                <p className="font-punk-marker text-sm leading-none text-[#111]/75">{card.tag}</p>
                <h3 className={`mt-3 break-keep ${displayFont(locale)} text-3xl leading-[1.1]`}>
                  {card.title}
                </h3>
                <p className="mt-3 break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80">
                  {card.body}
                </p>
                {card.meta && (
                  <p className="mt-4 break-keep border-t-2 border-[#111] pt-3 text-sm font-semibold leading-relaxed text-[#111]/70">
                    {card.meta}
                  </p>
                )}
                {card.linkLabel && (
                  <a
                    href={SONGCAMP_STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start border-b-2 border-[#111] pb-0.5 text-[15px] font-black text-[#111] transition-colors hover:bg-[#FFF8E8]"
                  >
                    {card.linkLabel}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="mt-7 break-keep text-sm font-semibold leading-relaxed text-[#FFF8E8]/65">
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
            <span className="mt-6 inline-block rotate-[-4deg] border-[3px] border-[#111] bg-[#FFE24A] px-4 py-2 font-punk-marker text-xl leading-none text-[#111] shadow-[4px_4px_0_0_#111] sm:text-2xl">
              ASK US!
            </span>
          </div>
          <div className="space-y-4">
            {t.faq.items.map((item) => (
              <details
                key={item.q}
                className="group border-[3px] border-[#111] bg-[#FFF8E8] shadow-[5px_5px_0_0_#111] open:bg-[#FFE24A]"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden sm:px-5">
                  <span className="break-keep text-[16px] font-black leading-snug text-[#111] sm:text-[17px]">
                    {item.q}
                  </span>
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#111] bg-[#111] text-[#FFE24A] transition-transform group-open:rotate-45">
                    <Plus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                </summary>
                <div className="mx-4 border-t-2 border-[#111] pb-4 pt-3 sm:mx-5">
                  <p className="break-keep pr-4 text-[15px] font-semibold leading-relaxed text-[#111]/80">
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
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-12">
          <div>
            <Eyebrow ink>{t.apply.eyebrow}</Eyebrow>
            <SectionTitle locale={locale}>{t.apply.title}</SectionTitle>
            <p className="mt-5 break-keep text-[16px] font-bold leading-relaxed text-[#111]/85 sm:text-[17px]">
              {t.apply.intro}
            </p>

            <p className="mt-6 inline-flex -rotate-1 items-center gap-2 border-[3px] border-[#111] bg-[#FF4D8D] px-4 py-2.5 text-sm font-black text-[#111] shadow-[4px_4px_0_0_#111]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {t.apply.deadline}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {t.apply.facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-center gap-2 border-b-2 border-[#111]/25 pb-1.5 text-[15px] font-black text-[#111]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center border-2 border-[#111] bg-[#111] text-[#FFE24A]">
                    <Check className="h-3 w-3" strokeWidth={4} aria-hidden="true" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[7px_7px_0_0_#111] sm:p-6 lg:-rotate-[0.5deg]">
              <h3 className={`break-keep ${displayFont(locale)} text-2xl leading-tight text-[#111]`}>
                {t.apply.contactTitle}
              </h3>
              <p className="mt-2 break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80">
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
          <div className="relative border-[3px] border-[#111] bg-[#FFF8E8] p-6 shadow-[9px_9px_0_0_#111] [&_button]:rounded-none [&_button]:border-2 [&_button]:border-[#111] [&_button]:font-black [&_button]:shadow-[3px_3px_0_0_#111] sm:p-8 md:p-10">
            <span
              aria-hidden="true"
              className="absolute -top-3 left-8 h-6 w-24 -rotate-3 border-2 border-[#111]/20 bg-[#FFE24A]/90"
            />
            <span
              aria-hidden="true"
              className="absolute -top-3 right-10 h-6 w-24 rotate-2 border-2 border-[#111]/20 bg-[#5CE1E6]/90"
            />
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div>
                <Eyebrow>{t.share.eyebrow}</Eyebrow>
                <SectionTitle locale={locale} className="!mt-4 !text-[2rem] sm:!text-[2.5rem]">
                  {t.share.title}
                </SectionTitle>
                <p className="mt-4 max-w-2xl break-keep text-[15px] font-semibold leading-relaxed text-[#111]/80 sm:text-base">
                  {t.share.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {t.share.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 border-b-2 border-[#111] pb-0.5 text-[15px] font-black text-[#111] transition-colors hover:bg-[#FFE24A]"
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
