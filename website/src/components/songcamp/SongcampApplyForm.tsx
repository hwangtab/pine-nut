"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CalendarX2, CheckCircle2, ExternalLink, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Raccoon, Sparkle, WashiTape } from "@/components/songcamp/SongcampDoodles";
import SongcampStamp from "@/components/songcamp/SongcampStamp";
import { SONGCAMP_COPY, SONGCAMP_FORM_COPY } from "@/lib/songcamp-copy";
import {
  CARPOOL_OPTIONS,
  INTEREST_OPTIONS,
  LODGING_OPTIONS,
  PARTICIPATION_TYPE_OPTIONS,
  ROLE_OPTIONS,
  SCHEDULE_OPTIONS,
  SONGCAMP_CARPOOL_EN_PATH,
  SONGCAMP_CARPOOL_KO_PATH,
  SONGCAMP_OPEN_CHAT_URL,
  SONGCAMP_ORG_URL,
  optionLabel,
  songcampError,
  type SongcampLocale,
} from "@/lib/songcamp";

const FIELD_CLASS =
  "w-full rounded-2xl border-2 border-[#111] bg-white px-4 py-3 text-base font-normal text-[#111] shadow-[3px_3px_0_0_#111] placeholder:text-[#111]/50 transition-shadow focus:outline-none focus:ring-4 focus:ring-[#5CE1E6] sm:text-[15px]";
const PILL_CLASS =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-[#111] bg-white px-4 py-2 text-center text-[15px] font-semibold leading-snug text-[#111] shadow-[2px_2px_0_0_#111] transition-all hover:bg-[#FFF3B0] peer-checked:bg-[#FFE24A] peer-checked:text-[#111] peer-checked:shadow-[3px_3px_0_0_#FF4D8D] peer-focus-visible:ring-4 peer-focus-visible:ring-[#5CE1E6]";
const BTN_PRIMARY =
  "inline-flex min-h-[48px] items-center justify-center gap-2 border-[3px] border-[#111] bg-[#FFE24A] px-6 py-3 text-base font-bold text-[#111] shadow-[5px_5px_0_0_#111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#111]";
const BTN_SECONDARY =
  "inline-flex min-h-[48px] items-center justify-center gap-2 border-[3px] border-[#111] bg-[#FFFDF7] px-6 py-3 text-base font-bold text-[#111] shadow-[5px_5px_0_0_#111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#111]";
const CARD_CLASS =
  "relative rounded-[28px] border-[3px] border-[#111] bg-[#FFFDF7] p-5 shadow-[8px_8px_0_0_#111] sm:p-8";
const LABEL_CLASS = "mb-1.5 block text-[15px] font-bold text-[#111]";
const LEGEND_CLASS = "text-[16px] font-bold text-[#111]";
const HINT_CLASS = "mt-1 text-sm leading-relaxed text-[#111]/65";

export default function SongcampApplyForm({
  locale,
  initialClosed,
}: {
  locale: SongcampLocale;
  initialClosed: boolean;
}) {
  const copy = SONGCAMP_FORM_COPY[locale];
  const display = locale === "en" ? "font-punk-block uppercase" : "font-punk-display";
  const [closed, setClosed] = useState(initialClosed);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");
  const [schedule, setSchedule] = useState("");
  const startedRef = useRef(false);

  function trackStart() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("songcamp_apply_start", "conversion", locale);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const roles = data.getAll("roles").filter((v): v is string => typeof v === "string");
    const consent = data.get("consent") === "on";
    const selectedSchedule = String(data.get("schedule") ?? "");
    const partialSchedule = String(data.get("partialSchedule") ?? "").trim();

    if (roles.length === 0) {
      setError(songcampError(locale, "roles"));
      return;
    }
    if (selectedSchedule === "partial" && partialSchedule.length === 0) {
      setError(songcampError(locale, "partialSchedule"));
      return;
    }
    if (!consent) {
      setError(songcampError(locale, "consent"));
      return;
    }

    setError(null);
    setStatus("submitting");

    const body = {
      locale,
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      roles,
      participationType: data.get("participationType"),
      schedule: selectedSchedule,
      partialSchedule,
      carpool: data.get("carpool"),
      lodging: data.get("lodging"),
      existingSongUrl: data.get("existingSongUrl"),
      instruments: data.get("instruments"),
      interests: data.getAll("interests").filter((v): v is string => typeof v === "string"),
      intro: data.get("intro"),
      consent: true,
      website: data.get("website"),
    };

    try {
      const res = await fetch("/api/songcamp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.status === 410) {
        setClosed(true);
        setStatus("idle");
        return;
      }
      const json = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setError(json?.error ?? copy.errorFallback);
        setStatus("idle");
        return;
      }
      setSubmittedName(String(data.get("name") ?? "").trim());
      setStatus("success");
      trackEvent("songcamp_apply_complete", "conversion", locale);
    } catch {
      setError(copy.errorFallback);
      setStatus("idle");
    }
  }

  if (closed) {
    return (
      <div className={CARD_CLASS} role="status">
        <Sparkle className="pointer-events-none absolute right-7 top-5 h-8 w-8 rotate-12" color="#FF8FB8" />
        <div className="relative z-[1]">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-[#111] bg-[#FFF3B0] shadow-[3px_3px_0_0_#111]">
            <CalendarX2 className="h-7 w-7 text-[#111]" aria-hidden="true" />
          </span>
          <h3 className={`mt-4 break-keep ${display} text-3xl leading-tight text-[#111]`}>
            {SONGCAMP_COPY[locale].apply.closedTitle}
          </h3>
          <p className="mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/75">
            {SONGCAMP_COPY[locale].apply.closedBody}
          </p>
          <a
            href={SONGCAMP_OPEN_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN_PRIMARY} mt-6`}
          >
            {copy.chatCta}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className={CARD_CLASS} role="status">
        <SongcampStamp
          locale={locale}
          className={`absolute -right-3 -top-7 z-20 h-20 w-20 -rotate-6 shadow-[4px_4px_0_0_#FF4D8D] sm:-right-5 sm:-top-9 sm:h-24 sm:w-24 ${
            locale === "en" ? "text-[10px] sm:text-xs" : "text-xs sm:text-sm"
          }`}
        />
        <div className="relative z-[1]">
          <div className="-mx-5 -mt-5 mb-5 flex items-center justify-between gap-3 rounded-t-[25px] border-b-[3px] border-[#111] bg-[#111] px-5 py-3 pr-16 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pr-20">
            <p className="flex items-center gap-2 font-punk-display text-xl uppercase tracking-[0.06em] text-[#FFE24A] sm:text-2xl">
              <CheckCircle2 className="h-6 w-6 text-[#FF4D8D]" aria-hidden="true" />
              {copy.successEyebrow}
            </p>
          </div>

          <div className="songcamp-float pointer-events-none -mt-1 mb-2 flex justify-center sm:justify-start">
            <Raccoon pose="cheer" className="h-auto w-28 -rotate-3 sm:w-32" />
          </div>

          <h3 className={`break-keep ${display} text-3xl leading-[1.15] text-[#111] sm:text-4xl`}>
            {copy.successTitle(submittedName)}
          </h3>
          <p className="mt-3 break-keep text-[16px] font-medium leading-relaxed text-[#111]/80">
            {copy.successBody}
          </p>

          <dl className="mt-6 grid gap-2 rounded-2xl border-2 border-[#111] bg-[#FFE24A] p-4 shadow-[4px_4px_0_0_#111] sm:grid-cols-3">
            {copy.successFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-punk-marker text-xs text-[#111]/70">{fact.label}</dt>
                <dd className="mt-0.5 break-keep text-sm font-bold text-[#111]">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <h4 className={`mt-7 ${display} text-xl text-[#111]`}>{copy.nextTitle}</h4>
          <ol className="mt-3 space-y-3">
            {copy.nextSteps.map((step, index) => (
              <li
                key={step}
                className="flex gap-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#111] bg-[#FF8FB8] text-xs font-bold text-[#111] shadow-[2px_2px_0_0_#111]">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SONGCAMP_OPEN_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={BTN_PRIMARY}
            >
              {copy.chatCta}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={locale === "en" ? SONGCAMP_CARPOOL_EN_PATH : SONGCAMP_CARPOOL_KO_PATH}
              className={BTN_SECONDARY}
            >
              {locale === "en" ? "Book a carpool seat" : "카풀 좌석 신청"}
            </Link>
            <a
              href={SONGCAMP_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={BTN_SECONDARY}
            >
              {copy.orgCta}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChangeCapture={trackStart}
      className={CARD_CLASS}
      aria-label={locale === "en" ? "Song Camp application" : "송캠프 참가 신청"}
    >
      <SongcampStamp
        locale={locale}
        className={`absolute -right-3 -top-7 z-20 h-20 w-20 -rotate-6 shadow-[4px_4px_0_0_#FF4D8D] sm:-right-5 sm:-top-9 sm:h-24 sm:w-24 ${
          locale === "en" ? "text-[10px] sm:text-xs" : "text-xs sm:text-sm"
        }`}
      />
      <WashiTape tone="pink" className="-top-3 left-8 hidden h-6 w-24 -rotate-3 sm:block" />
      <div className="pointer-events-none absolute -left-4 -top-12 z-30 hidden w-20 -rotate-6 sm:block lg:-left-6 lg:-top-14 lg:w-24">
        <Raccoon pose="peek" className="songcamp-float h-auto w-full drop-shadow-[3px_3px_0_#111]" />
      </div>
      <div className="relative z-[1]">
        <div className="-mx-5 -mt-5 mb-6 flex items-center justify-between gap-3 rounded-t-[25px] border-b-[3px] border-[#111] bg-[#111] px-5 py-3 pr-16 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pr-20">
          <Sparkle className="h-4 w-4 shrink-0" color="#FF4D8D" />
          <h3 className={`${display} text-2xl leading-none text-[#FFE24A] sm:text-3xl`}>
            {copy.formTitle}
          </h3>
        </div>

        <p className="text-sm font-medium text-[#111]/65">
          <span className="text-[#D6003C]">*</span> {copy.requiredHint}
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border-2 border-[#111] bg-[#FFD9E6] px-4 py-3 text-[15px] font-bold text-[#111] shadow-[4px_4px_0_0_#111]"
          >
            {error}
          </div>
        )}

        <div className="mt-6 space-y-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className={LABEL_CLASS}>
                {copy.name} <span className="text-[#D6003C]">*</span>
              </span>
              <input
                name="name"
                required
                maxLength={40}
                autoComplete="name"
                placeholder={copy.namePlaceholder}
                className={FIELD_CLASS}
              />
            </label>
            <label className="block">
              <span className={LABEL_CLASS}>
                {copy.phone} <span className="text-[#D6003C]">*</span>
              </span>
              <input
                name="phone"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={copy.phonePlaceholder}
                className={FIELD_CLASS}
              />
            </label>
          </div>

          <label className="block">
            <span className={LABEL_CLASS}>
              {copy.email} <span className="text-[#D6003C]">*</span>
            </span>
            <input
              name="email"
              required
              type="email"
              maxLength={120}
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              className={FIELD_CLASS}
            />
          </label>

          <fieldset>
            <legend className={LEGEND_CLASS}>
              {copy.roles} <span className="text-[#D6003C]">*</span>
            </legend>
            <p className={HINT_CLASS}>{copy.rolesHint}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ROLE_OPTIONS.map((option) => (
                <label key={option.value}>
                  <input type="checkbox" name="roles" value={option.value} className="peer sr-only" />
                  <span className={PILL_CLASS}>{optionLabel(ROLE_OPTIONS, option.value, locale)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={LEGEND_CLASS}>
              {copy.participationType} <span className="text-[#D6003C]">*</span>
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {PARTICIPATION_TYPE_OPTIONS.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    name="participationType"
                    value={option.value}
                    required
                    className="peer sr-only"
                  />
                  <span className={`${PILL_CLASS} w-full`}>
                    {optionLabel(PARTICIPATION_TYPE_OPTIONS, option.value, locale)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={LEGEND_CLASS}>
              {copy.schedule} <span className="text-[#D6003C]">*</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {SCHEDULE_OPTIONS.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    name="schedule"
                    value={option.value}
                    required
                    checked={schedule === option.value}
                    onChange={() => setSchedule(option.value)}
                    className="peer sr-only"
                  />
                  <span className={PILL_CLASS}>
                    {optionLabel(SCHEDULE_OPTIONS, option.value, locale)}
                  </span>
                </label>
              ))}
            </div>
            {schedule === "partial" && (
              <label className="mt-4 block">
                <span className={LABEL_CLASS}>
                  {copy.partialSchedule} <span className="text-[#D6003C]">*</span>
                </span>
                <input
                  name="partialSchedule"
                  required
                  maxLength={200}
                  placeholder={copy.partialSchedulePlaceholder}
                  className={FIELD_CLASS}
                />
              </label>
            )}
          </fieldset>

          <div className="grid gap-7 sm:grid-cols-2">
            <fieldset>
              <legend className={LEGEND_CLASS}>
                {copy.carpool}
                {"\u00A0"}
                <span className="text-[#D6003C]">*</span>
              </legend>
              <p className={HINT_CLASS}>{copy.carpoolHint}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CARPOOL_OPTIONS.map((option) => (
                  <label key={option.value}>
                    <input type="radio" name="carpool" value={option.value} required className="peer sr-only" />
                    <span className={PILL_CLASS}>{optionLabel(CARPOOL_OPTIONS, option.value, locale)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className={LEGEND_CLASS}>
                {copy.lodging} <span className="text-[#D6003C]">*</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {LODGING_OPTIONS.map((option) => (
                  <label key={option.value}>
                    <input type="radio" name="lodging" value={option.value} required className="peer sr-only" />
                    <span className={PILL_CLASS}>{optionLabel(LODGING_OPTIONS, option.value, locale)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <label className="block">
            <span className={LABEL_CLASS}>{copy.existingSongUrl}</span>
            <input
              name="existingSongUrl"
              type="url"
              inputMode="url"
              maxLength={500}
              placeholder={copy.existingSongUrlPlaceholder}
              className={FIELD_CLASS}
            />
            <span className={`${HINT_CLASS} block`}>{copy.existingSongUrlHint}</span>
          </label>

          <label className="block">
            <span className={LABEL_CLASS}>{copy.instruments}</span>
            <input
              name="instruments"
              maxLength={300}
              placeholder={copy.instrumentsPlaceholder}
              className={FIELD_CLASS}
            />
          </label>

          <fieldset>
            <legend className={LEGEND_CLASS}>{copy.interests}</legend>
            <p className={HINT_CLASS}>{copy.interestsHint}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((option) => (
                <label key={option.value}>
                  <input type="checkbox" name="interests" value={option.value} className="peer sr-only" />
                  <span className={PILL_CLASS}>{optionLabel(INTEREST_OPTIONS, option.value, locale)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className={LABEL_CLASS}>{copy.intro}</span>
            <span className={`${HINT_CLASS} mb-2 block`}>{copy.introHint}</span>
            <textarea
              name="intro"
              rows={5}
              maxLength={1000}
              placeholder={copy.introPlaceholder}
              className={`${FIELD_CLASS} resize-y`}
            />
          </label>

          <div className="relative rounded-2xl border-2 border-[#111] bg-[#FFF3B0] p-4 shadow-[4px_4px_0_0_#111] sm:p-5">
            <Sparkle className="pointer-events-none absolute right-4 top-4 h-6 w-6 rotate-12" color="#FF8FB8" />
            <h3 className="pr-8 text-[16px] font-bold text-[#111]">{copy.privacyTitle}</h3>
            <p className="mt-2 break-keep text-sm font-normal leading-relaxed text-[#111]/80">
              {copy.privacyBody}{" "}
              <a href={copy.privacyHref} className="font-bold text-[#111] underline decoration-2 underline-offset-2">
                {copy.privacyLinkLabel}
              </a>
            </p>
            <label className="mt-4 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-1 h-5 w-5 shrink-0 accent-[#111]"
              />
              <span className="break-keep text-[15px] font-medium leading-relaxed text-[#111]">
                {copy.agree} <span className="text-[#D6003C]">*</span>
              </span>
            </label>
          </div>

          {/* 허니팟 — 사람에게는 보이지 않는다 */}
          <div className="sr-only" aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className={`${BTN_PRIMARY} mt-8 w-full disabled:cursor-wait disabled:opacity-60`}
        >
          {status === "submitting" ? (
            copy.submitting
          ) : (
            <>
              <Sparkle className="h-4 w-4" color="#FF4D8D" />
              {copy.submit}
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
