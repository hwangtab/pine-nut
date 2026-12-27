"use client";

import { useRef, useState, type FormEvent } from "react";
import { CalendarX2, CheckCircle2, ExternalLink, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { SONGCAMP_COPY, SONGCAMP_FORM_COPY } from "@/lib/songcamp-copy";
import {
  CARPOOL_OPTIONS,
  INTEREST_OPTIONS,
  LODGING_OPTIONS,
  PARTICIPATION_TYPE_OPTIONS,
  ROLE_OPTIONS,
  SCHEDULE_OPTIONS,
  SONGCAMP_OPEN_CHAT_URL,
  SONGCAMP_ORG_URL,
  optionLabel,
  songcampError,
  type SongcampLocale,
} from "@/lib/songcamp";

const FIELD_CLASS =
  "paper-field focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)]/40";
const PILL_CLASS =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-center text-[15px] font-semibold leading-snug text-[var(--color-text)] transition-colors hover:border-[var(--color-forest)]/50 peer-checked:border-[var(--color-forest)] peer-checked:bg-[var(--color-forest)] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-warm)] peer-focus-visible:ring-offset-2";

export default function SongcampApplyForm({
  locale,
  initialClosed,
}: {
  locale: SongcampLocale;
  initialClosed: boolean;
}) {
  const copy = SONGCAMP_FORM_COPY[locale];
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
      <div className="paper p-6 sm:p-8" role="status">
        <div className="relative z-[1]">
          <CalendarX2 className="h-9 w-9 text-[var(--color-warm)]" aria-hidden="true" />
          <h3 className="mt-4 break-keep font-serif-display text-2xl font-bold text-[var(--color-text)]">
            {SONGCAMP_COPY[locale].apply.closedTitle}
          </h3>
          <p className="mt-3 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
            {SONGCAMP_COPY[locale].apply.closedBody}
          </p>
          <a
            href={SONGCAMP_OPEN_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="letter-btn letter-btn--primary mt-6"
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
      <div className="paper p-6 sm:p-8" role="status">
        <div className="relative z-[1]">
          <CheckCircle2 className="h-10 w-10 text-[var(--color-forest)]" aria-hidden="true" />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-warm)]">
            {copy.successEyebrow}
          </p>
          <h3 className="mt-2 break-keep font-serif-display text-2xl font-bold leading-snug text-[var(--color-text)] sm:text-3xl">
            {copy.successTitle(submittedName)}
          </h3>
          <p className="mt-3 break-keep text-[16px] leading-relaxed text-[var(--color-text)]">
            {copy.successBody}
          </p>

          <dl className="mt-6 grid gap-2 rounded-2xl bg-[var(--color-bg-moss)] p-4 sm:grid-cols-3">
            {copy.successFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-bold text-[var(--color-text-muted)]">{fact.label}</dt>
                <dd className="mt-0.5 break-keep text-sm font-bold text-[var(--color-text)]">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <h4 className="mt-7 text-base font-bold text-[var(--color-text)]">{copy.nextTitle}</h4>
          <ol className="mt-3 space-y-3">
            {copy.nextSteps.map((step, index) => (
              <li key={step} className="flex gap-3 break-keep text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-forest)] text-xs font-black text-white">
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
              className="letter-btn letter-btn--primary"
            >
              {copy.chatCta}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SONGCAMP_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="letter-btn letter-btn--outline-light"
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
      className="paper p-5 sm:p-8"
      aria-label={locale === "en" ? "Song Camp application" : "송캠프 참가 신청"}
    >
      <div className="relative z-[1]">
        <p className="text-sm font-semibold text-[var(--color-text-muted)]">
          <span className="text-[var(--color-warm)]">*</span> {copy.requiredHint}
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-4 py-3 text-[15px] font-semibold text-[var(--color-danger)]"
          >
            {error}
          </div>
        )}

        <div className="mt-5 space-y-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">
                {copy.name} <span className="text-[var(--color-warm)]">*</span>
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
              <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">
                {copy.phone} <span className="text-[var(--color-warm)]">*</span>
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
            <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">
              {copy.email} <span className="text-[var(--color-warm)]">*</span>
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
            <legend className="text-[15px] font-bold text-[var(--color-text)]">
              {copy.roles} <span className="text-[var(--color-warm)]">*</span>
            </legend>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">{copy.rolesHint}</p>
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
            <legend className="text-[15px] font-bold text-[var(--color-text)]">
              {copy.participationType} <span className="text-[var(--color-warm)]">*</span>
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
            <legend className="text-[15px] font-bold text-[var(--color-text)]">
              {copy.schedule} <span className="text-[var(--color-warm)]">*</span>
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
                <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">
                  {copy.partialSchedule} <span className="text-[var(--color-warm)]">*</span>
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
              <legend className="text-[15px] font-bold text-[var(--color-text)]">
                {copy.carpool} <span className="text-[var(--color-warm)]">*</span>
              </legend>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">{copy.carpoolHint}</p>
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
              <legend className="text-[15px] font-bold text-[var(--color-text)]">
                {copy.lodging} <span className="text-[var(--color-warm)]">*</span>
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
            <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">
              {copy.existingSongUrl}
            </span>
            <input
              name="existingSongUrl"
              type="url"
              inputMode="url"
              maxLength={500}
              placeholder={copy.existingSongUrlPlaceholder}
              className={FIELD_CLASS}
            />
            <span className="mt-1.5 block text-sm leading-relaxed text-[var(--color-text-muted)]">
              {copy.existingSongUrlHint}
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">
              {copy.instruments}
            </span>
            <input
              name="instruments"
              maxLength={300}
              placeholder={copy.instrumentsPlaceholder}
              className={FIELD_CLASS}
            />
          </label>

          <fieldset>
            <legend className="text-[15px] font-bold text-[var(--color-text)]">{copy.interests}</legend>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">{copy.interestsHint}</p>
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
            <span className="mb-1.5 block text-[15px] font-bold text-[var(--color-text)]">{copy.intro}</span>
            <span className="mb-2 block text-sm leading-relaxed text-[var(--color-text-muted)]">
              {copy.introHint}
            </span>
            <textarea
              name="intro"
              rows={5}
              maxLength={1000}
              placeholder={copy.introPlaceholder}
              className={`${FIELD_CLASS} resize-y`}
            />
          </label>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:p-5">
            <h3 className="text-[15px] font-bold text-[var(--color-text)]">{copy.privacyTitle}</h3>
            <p className="mt-2 break-keep text-sm leading-relaxed text-[var(--color-text-muted)]">
              {copy.privacyBody}{" "}
              <a href={copy.privacyHref} className="font-semibold text-[var(--color-forest)] underline">
                {copy.privacyLinkLabel}
              </a>
            </p>
            <label className="mt-4 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-forest)]"
              />
              <span className="break-keep text-[15px] font-semibold leading-relaxed text-[var(--color-text)]">
                {copy.agree} <span className="text-[var(--color-warm)]">*</span>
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
          className="letter-btn letter-btn--primary mt-7 w-full text-base disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? copy.submitting : copy.submit}
          {status === "submitting" ? null : <Send className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
