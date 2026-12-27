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
import SongcampMotif from "@/components/songcamp/SongcampMotif";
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

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.26em] ${
        light ? "text-[#F0B56A]" : "text-[var(--color-warm)]"
      }`}
    >
      {children}
    </p>
  );
}

function SectionTitle({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`mt-3 whitespace-pre-line text-balance break-keep font-serif-display text-3xl font-bold leading-[1.28] sm:text-4xl md:text-[2.6rem] ${
        light ? "text-[#FFFDF7]" : "text-[var(--color-text)]"
      } ${className}`}
    >
      {children}
    </h2>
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

  return (
    <article className="bg-[var(--color-bg)]">
      {/* ── 히어로 ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-deep)] px-4 pb-16 pt-28 text-[#FFFDF7] sm:px-6 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 78% 38%, rgba(212,168,67,0.18) 0%, rgba(212,168,67,0.04) 32%, transparent 58%), linear-gradient(180deg, #1E3317 0%, #182A12 100%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F0B56A] sm:text-xs sm:tracking-[0.26em]">
                {t.hero.eyebrow}
              </p>
              <Link
                href={t.langSwitch.href}
                className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-bold text-[#FFFDF7]/90 transition-colors hover:border-white/60 hover:text-white"
                hrefLang={locale === "ko" ? "en" : "ko"}
              >
                {t.langSwitch.label}
              </Link>
            </div>

            <h1 className="mt-6 whitespace-pre-line font-serif-display text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.4rem]">
              {t.hero.title}
            </h1>

            <p className="mt-6 whitespace-pre-line break-keep font-serif-display text-xl leading-[1.55] text-[#F6E7CB] sm:text-2xl">
              {t.hero.tagline}
            </p>
            <p className="mt-4 max-w-xl break-keep text-[15px] leading-relaxed text-[#FFFDF7]/78 sm:text-base">
              {t.hero.lead}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {t.hero.badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-sm font-semibold text-[#FFFDF7]/92"
                >
                  {badge}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#apply" className="letter-btn letter-btn--primary min-h-[52px] px-7 text-base">
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#about" className="letter-btn letter-btn--outline min-h-[52px] px-7 text-base">
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="mt-2 lg:mt-0">
            <SongcampMotif
              top={t.hero.motifTop}
              center={t.hero.motifCenter}
              bottom={t.hero.motifBottom}
            />
          </div>
        </div>

        <div className="relative mx-auto mt-12 max-w-6xl border-t border-white/12 pt-5 lg:mt-16">
          <p className="text-sm font-semibold tracking-[0.02em] text-[#FFFDF7]/62">{t.hero.posterLine}</p>
        </div>
      </section>

      {/* ── 왜 풍천리인가 ───────────────────────────────────────── */}
      <section id="about" className="scroll-mt-24 bg-[var(--color-bg)] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
            <div>
              <Eyebrow>{t.about.eyebrow}</Eyebrow>
              <SectionTitle>{t.about.title}</SectionTitle>
            </div>
            <div className="space-y-5 text-[16px] leading-[1.85] text-[var(--color-text-muted)] sm:text-[17px]">
              {t.about.body.map((paragraph) => (
                <p key={paragraph} className="break-keep">
                  {paragraph}
                </p>
              ))}
              <Link
                href={t.about.linkHref}
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-forest)] underline decoration-[var(--color-forest)]/35 underline-offset-4 hover:decoration-[var(--color-forest)]"
              >
                {t.about.linkLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 border-y border-[var(--color-border)] py-8 sm:gap-x-8 md:grid-cols-4 md:py-10">
            {t.about.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col text-center md:text-left">
                <dt className="order-2 mt-1.5 break-keep text-sm font-semibold text-[var(--color-text-muted)]">
                  {stat.label}
                </dt>
                <dd className="order-1 break-keep font-serif-display text-2xl font-bold leading-tight text-[var(--color-forest)] sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 캠프에서 하는 일 ─────────────────────────────────────── */}
      <section className="bg-[var(--color-bg-warm)] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <Eyebrow>{t.program.eyebrow}</Eyebrow>
            <SectionTitle>{t.program.title}</SectionTitle>
            <p className="mt-4 break-keep text-[16px] leading-relaxed text-[var(--color-text-muted)] sm:text-[17px]">
              {t.program.intro}
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
            {t.program.items.map((item, index) => {
              const Icon = PROGRAM_ICONS[index] ?? Music2;
              const isLast = index === t.program.items.length - 1;
              return (
                <li
                  key={item.title}
                  className={`paper p-5 sm:p-6 ${isLast ? "md:col-span-2" : ""}`}
                >
                  <div className="relative z-[1] flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg-moss)] text-[var(--color-forest)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-xs font-black tracking-[0.16em] text-[var(--color-warm)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="break-keep text-lg font-bold text-[var(--color-text)] sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 break-keep text-sm leading-relaxed text-[var(--color-text-muted)]">
            {t.program.note}
          </p>
        </div>
      </section>

      {/* ── 참여 방식 ───────────────────────────────────────────── */}
      <section className="bg-[var(--color-bg)] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <Eyebrow>{t.how.eyebrow}</Eyebrow>
            <SectionTitle>{t.how.title}</SectionTitle>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {t.how.cards.map((card, index) => (
              <div key={card.title} className="paper p-6 sm:p-8">
                <div className="relative z-[1]">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-warm)]">
                    {card.label}
                  </p>
                  <h3 className="mt-3 break-keep font-serif-display text-2xl font-bold leading-snug text-[var(--color-text)] sm:text-[1.7rem]">
                    {card.title}
                  </h3>
                  <p className="mt-3 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                    {card.body}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 break-keep text-[15px] text-[var(--color-text)]">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            index === 0
                              ? "bg-[var(--color-forest)] text-white"
                              : "bg-[var(--color-warm)] text-white"
                          }`}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 overflow-hidden rounded-[var(--radius-panel)] bg-[var(--color-forest)] px-6 py-7 text-white sm:px-8 sm:py-8">
            <h3 className="break-keep font-serif-display text-2xl font-bold leading-snug">
              {t.how.bannerTitle}
            </h3>
            <p className="mt-2 max-w-3xl break-keep text-[15px] leading-relaxed text-white/82 sm:text-base">
              {t.how.bannerBody}
            </p>
          </div>
        </div>
      </section>

      {/* ── 이틀의 흐름 + 참가 안내 ──────────────────────────────── */}
      <section className="bg-[var(--color-bg-moss)] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <Eyebrow>{t.flow.eyebrow}</Eyebrow>
            <SectionTitle>{t.flow.title}</SectionTitle>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {t.flow.days.map((day, index) => (
              <li key={day.label} className="paper p-6 sm:p-7">
                <div className="relative z-[1]">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-warm)]">
                      {day.label}
                    </p>
                    <span className="font-serif-display text-4xl font-bold text-[var(--color-forest)]/20" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-2 break-keep font-serif-display text-2xl font-bold leading-snug text-[var(--color-text)]">
                    {day.title}
                  </h3>
                  <p className="mt-3 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                    {day.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {day.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-[var(--color-bg-moss)] px-3 py-1 text-sm font-semibold text-[var(--color-forest)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 break-keep text-sm leading-relaxed text-[var(--color-text-muted)]">
            {t.flow.note}
          </p>

          <div className="mt-16 md:mt-20">
            <div className="max-w-2xl">
              <Eyebrow>{t.practical.eyebrow}</Eyebrow>
              <SectionTitle>{t.practical.title}</SectionTitle>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.practical.cards.map((card, index) => {
                const Icon = PRACTICAL_ICONS[index] ?? Check;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[var(--color-forest)]/12 bg-[#FFFDF7]/72 p-5"
                  >
                    <Icon className="h-6 w-6 text-[var(--color-forest)]" aria-hidden="true" />
                    <h3 className="mt-3 break-keep text-lg font-bold text-[var(--color-text)]">{card.title}</h3>
                    <p className="mt-2 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-1 rounded-2xl bg-[var(--color-deep)] px-5 py-5 text-[#FFFDF7] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#F0B56A]" aria-hidden="true" />
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#F0B56A]">
                  {t.practical.deadlineLabel}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="font-serif-display text-xl font-bold sm:text-2xl">{t.practical.deadlineValue}</p>
                <p className="mt-1 break-keep text-sm text-[#FFFDF7]/70">{t.practical.deadlineNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 캠프 이후 ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-deep)] px-4 py-20 text-[#FFFDF7] sm:px-6 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(212,168,67,0.12) 0%, transparent 42%), radial-gradient(circle at 86% 85%, rgba(199,80,0,0.14) 0%, transparent 46%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <Eyebrow light>{t.after.eyebrow}</Eyebrow>
            <SectionTitle light>{t.after.title}</SectionTitle>
            <p className="mt-4 break-keep text-[16px] leading-relaxed text-[#FFFDF7]/76 sm:text-[17px]">
              {t.after.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
            {t.after.cards.map((card, index) => (
              <div
                key={card.title}
                className={`flex flex-col rounded-[var(--radius-panel)] border p-6 sm:p-7 ${
                  index === 0
                    ? "border-[#F0B56A]/35 bg-[#F0B56A]/[0.08]"
                    : "border-white/12 bg-white/[0.05]"
                }`}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F0B56A]">{card.tag}</p>
                <h3 className="mt-3 break-keep font-serif-display text-2xl font-bold leading-snug">
                  {card.title}
                </h3>
                <p className="mt-3 break-keep text-[15px] leading-relaxed text-[#FFFDF7]/78">{card.body}</p>
                {card.meta && (
                  <p className="mt-4 break-keep border-t border-white/10 pt-3 text-sm leading-relaxed text-[#FFFDF7]/60">
                    {card.meta}
                  </p>
                )}
                {card.linkLabel && (
                  <a
                    href={SONGCAMP_STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-[15px] font-bold text-[#F6E7CB] underline decoration-[#F0B56A]/45 underline-offset-4 transition-colors hover:text-white"
                  >
                    {card.linkLabel}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="mt-6 break-keep text-sm leading-relaxed text-[#FFFDF7]/58">{t.after.note}</p>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <section className="bg-[var(--color-bg)] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <SectionTitle>{t.faq.title}</SectionTitle>
          </div>
          <div className="border-t border-[var(--color-border)]">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group border-b border-[var(--color-border)] py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="break-keep text-[17px] font-bold leading-snug text-[var(--color-text)]">
                    {item.q}
                  </span>
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg-moss)] text-[var(--color-forest)] transition-transform group-open:rotate-45">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl break-keep pr-10 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 신청 ───────────────────────────────────────────────── */}
      <section id="apply" className="scroll-mt-20 bg-[var(--color-bg-warm)] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
          <div>
            <Eyebrow>{t.apply.eyebrow}</Eyebrow>
            <SectionTitle>{t.apply.title}</SectionTitle>
            <p className="mt-4 break-keep text-[16px] leading-relaxed text-[var(--color-text-muted)] sm:text-[17px]">
              {t.apply.intro}
            </p>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-forest)] px-4 py-2 text-sm font-bold text-white">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {t.apply.deadline}
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {t.apply.facts.map((fact) => (
                <li key={fact} className="flex items-center gap-2 text-[15px] font-semibold text-[var(--color-text)]">
                  <Check className="h-4 w-4 shrink-0 text-[var(--color-warm)]" strokeWidth={3} aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>

            <div className="paper mt-8 p-5 sm:p-6">
              <div className="relative z-[1]">
                <h3 className="break-keep font-serif-display text-xl font-bold text-[var(--color-text)]">
                  {t.apply.contactTitle}
                </h3>
                <p className="mt-2 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                  {t.apply.contactBody}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={SONGCAMP_OPEN_CHAT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="letter-btn letter-btn--primary px-5 text-sm"
                  >
                    {t.apply.chatCta}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={SONGCAMP_ORG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="letter-btn letter-btn--outline-light px-5 text-sm"
                  >
                    {t.apply.orgCta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div id="apply-form" className="scroll-mt-24">
            <SongcampApplyForm locale={locale} initialClosed={closed} />
          </div>
        </div>
      </section>

      {/* ── 공유 ───────────────────────────────────────────────── */}
      <section className="bg-[var(--color-bg)] px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="paper overflow-hidden p-6 sm:p-8 md:p-10">
            <div className="relative z-[1] grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div>
                <Eyebrow>{t.share.eyebrow}</Eyebrow>
                <SectionTitle className="!text-[1.9rem] sm:!text-3xl">{t.share.title}</SectionTitle>
                <p className="mt-4 max-w-2xl break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                  {t.share.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {t.share.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-forest)] underline decoration-[var(--color-forest)]/35 underline-offset-4 hover:decoration-[var(--color-forest)]"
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
