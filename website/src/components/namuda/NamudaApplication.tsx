"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarDays, CheckCircle2, Clock, ExternalLink, MapPin, Send, Users } from "lucide-react";
import { Sparkle, WashiTape } from "@/components/songcamp/SongcampDoodles";
import {
  GENRE_OPTIONS,
  NAMUDA_DATA_RETENTION_END,
  NAMUDA_OPEN_CHAT_URL,
  genreLabel,
  type NamudaLineup,
  type NamudaOccurrence,
} from "@/lib/namuda";

type Locale = "ko" | "en";

const COPY = {
  ko: {
    scheduleEyebrow: "UPCOMING SATURDAYS",
    scheduleTitle: "다가오는 토요일",
    scheduleIntro:
      "매주 토요일 풍천리에서 열리는 문화제 ‘우리가 나무다’입니다. 회차마다 출연팀은 5팀까지 모십니다.",
    scheduleNote: "회차 일정과 장소는 사정에 따라 바뀔 수 있습니다. 확정된 라인업과 시간은 이 페이지에 올립니다.",
    teams: (n: number, cap: number) => `확정 ${n}팀 / 정원 ${cap}팀`,
    capacityOnly: (cap: number) => `정원 ${cap}팀 (라인업 공개 전)`,
    lineupReady: "확정 라인업",
    lineupPending: "라인업 공개 전",
    lineupEmpty: "라인업 준비 중",
    deadline: "출연 신청 마감",
    open: "신청 받는 중",
    notYetOpen: "신청 시작 전",
    closed: "신청 마감",
    applyThis: "이 날짜로 출연 신청",
    formTitle: "출연 신청",
    formIntro: "검토 후 확정된 팀은 라인업에 올라갑니다. 한 회차에 5팀까지 출연합니다.",
    occurrence: "신청할 토요일",
    occurrencePlaceholder: "날짜를 골라주세요",
    teamName: "팀 이름",
    teamNamePlaceholder: "예: 길가는밴드 장현호",
    contactName: "대표자 이름",
    contactNamePlaceholder: "예: 홍길동",
    phone: "휴대폰 번호",
    phonePlaceholder: "010-0000-0000",
    email: "이메일 (선택)",
    emailPlaceholder: "hello@example.com",
    genre: "공연 종류",
    genrePlaceholder: "가장 가까운 것을 골라주세요",
    memberCount: "팀 인원",
    mealCount: "식사 인원",
    mealHint: "식사가 필요 없으면 0을 적어주세요.",
    links: "활동 링크 (선택)",
    linksPlaceholder: "유튜브, 인스타그램, 사운드클라우드 등",
    intro: "팀 소개와 공연 계획",
    introPlaceholder: "어떤 팀인지, 이번 토요일에 무엇을 보여주고 싶은지 적어주세요.",
    needs: "무대·장비 요청 (선택)",
    needsPlaceholder: "필요한 악기, 마이크 수, 준비 시간 등",
    consentTitle: "개인정보 수집·이용 동의",
    consent: `팀 이름, 대표자 이름, 연락처, 이메일, 활동 링크, 소개 내용은 ‘우리가 나무다’ 출연 검토와 안내를 위해서만 사용합니다. 보관 기간은 ${NAMUDA_DATA_RETENTION_END}까지이며 이후 파기합니다. 중복 신청을 막기 위해 접속 IP를 해시값으로 저장합니다.`,
    agree: "위 내용을 확인했고, 개인정보 수집·이용에 동의합니다.",
    requiredHint: "표시된 항목은 필수입니다.",
    submit: "출연 신청 보내기",
    submitting: "보내는 중…",
    errorFallback: "신청을 보내지 못했습니다. 잠시 뒤 다시 시도해주세요.",
    noOccurrence: "출연 신청을 받는 회차가 없습니다. 다음 회차가 열리면 이 페이지에서 신청할 수 있습니다.",
    errorOccurrence: "신청할 토요일을 골라주세요.",
    successTitle: (team: string) => `${team}, 출연 신청이 접수되었습니다`,
    successBody:
      "관리자가 내용을 확인한 뒤 확정·대기 여부를 오픈채팅으로 알려드립니다. 확정된 팀은 이 페이지의 라인업에 올라갑니다.",
    successDate: "신청 회차",
    successStatus: "상태",
    successStatusValue: "검토 중",
    chatCta: "오픈채팅으로 이동",
    again: "다른 회차 신청하기",
    contactNote: "문의·변경은 오픈채팅으로 알려주세요.",
  },
  en: {
    scheduleEyebrow: "UPCOMING SATURDAYS",
    scheduleTitle: "Upcoming Saturdays",
    scheduleIntro:
      "‘We Are the Trees’ is a weekly Saturday cultural gathering in Pungcheon-ri. Each Saturday welcomes up to five performing teams.",
    scheduleNote: "Dates and venues may change. The confirmed lineup and times will be posted on this page.",
    teams: (n: number, cap: number) => `${n} confirmed / ${cap} teams max`,
    capacityOnly: (cap: number) => `Up to ${cap} teams (lineup not published yet)`,
    lineupReady: "Confirmed lineup",
    lineupPending: "Lineup not published yet",
    lineupEmpty: "Lineup coming soon",
    deadline: "Application deadline",
    open: "Open for applications",
    notYetOpen: "Not open yet",
    closed: "Closed",
    applyThis: "Apply to perform on this date",
    formTitle: "Apply to perform",
    formIntro: "We review each application and publish confirmed teams in the lineup. Up to five teams perform each Saturday.",
    occurrence: "Saturday to apply for",
    occurrencePlaceholder: "Choose a date",
    teamName: "Team name",
    teamNamePlaceholder: "e.g. Gilganeun Band Jang Hyunho",
    contactName: "Contact name",
    contactNamePlaceholder: "e.g. Hong Gildong",
    phone: "Phone number",
    phonePlaceholder: "+82 10-0000-0000",
    email: "Email (optional)",
    emailPlaceholder: "hello@example.com",
    genre: "Performance type",
    genrePlaceholder: "Choose the closest fit",
    memberCount: "Team members",
    mealCount: "Meals needed",
    mealHint: "Enter 0 if you don’t need meals.",
    links: "Links (optional)",
    linksPlaceholder: "YouTube, Instagram, SoundCloud, etc.",
    intro: "About your team and what you’ll perform",
    introPlaceholder: "Tell us who you are and what you’d like to share this Saturday.",
    needs: "Stage or equipment requests (optional)",
    needsPlaceholder: "Instruments, number of mics, setup time, etc.",
    consentTitle: "Consent to collection and use of personal information",
    consent: `Your team name, contact name, phone, email, links, and introduction are used only to review and coordinate ‘We Are the Trees’ performances. They are kept until ${NAMUDA_DATA_RETENTION_END} and then deleted. Your IP address is stored as a hash to prevent duplicate applications.`,
    agree: "I have read the above and agree to the collection and use of my personal information.",
    requiredHint: "Fields marked with * are required.",
    submit: "Send performance application",
    submitting: "Sending…",
    errorFallback: "We couldn’t send your application. Please try again in a moment.",
    noOccurrence: "No sessions are open for applications right now. Please check back when the next Saturday opens.",
    errorOccurrence: "Please choose a Saturday.",
    successTitle: (team: string) => `${team}, your application is in`,
    successBody:
      "We’ll review it and let you know by open chat whether you’re confirmed or waitlisted. Confirmed teams are added to the lineup on this page.",
    successDate: "Session",
    successStatus: "Status",
    successStatusValue: "Under review",
    chatCta: "Open the chat",
    again: "Apply for another Saturday",
    contactNote: "Questions or changes: please message us in the open chat.",
  },
} as const;

function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date(iso));
}

function formatTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function formatDeadline(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function displayVenue(name: string, locale: Locale): string {
  if (locale === "en" && name.includes("풍천리 마을회관")) return "Pungcheon-ri Village Hall";
  return name;
}

const FIELD_CLASS =
  "w-full rounded-2xl border-2 border-[#111] bg-white px-4 py-3 text-base font-normal text-[#111] shadow-[3px_3px_0_0_#111] placeholder:text-[#111]/50 focus:outline-none focus:ring-4 focus:ring-[#5CE1E6] sm:text-[15px]";
const LABEL_CLASS = "mb-1.5 block text-[15px] font-bold text-[#111]";

type OccurrenceState = "open" | "closed" | "notYet";

function occurrenceState(occurrence: NamudaOccurrence, now: number): OccurrenceState {
  if (now < new Date(occurrence.applicationOpensAt).getTime()) return "notYet";
  if (now >= new Date(occurrence.applicationClosesAt).getTime()) return "closed";
  return "open";
}

export default function NamudaApplication({
  locale,
  occurrences,
  lineups,
}: {
  locale: Locale;
  occurrences: NamudaOccurrence[];
  lineups: NamudaLineup[];
}) {
  const copy = COPY[locale];
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);
  const openOccurrences = occurrences.filter((occurrence) => occurrenceState(occurrence, now) === "open");
  const [selectedId, setSelectedId] = useState<number | "">(openOccurrences[0]?.id ?? "");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{ teamName: string; occurrence: NamudaOccurrence } | null>(
    null,
  );
  const formRef = useRef<HTMLDivElement>(null);

  function selectAndScroll(id: number) {
    setSelectedId(id);
    setStatus("idle");
    setError(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const occurrence =
      typeof selectedId === "number" ? occurrences.find((item) => item.id === selectedId) : undefined;
    if (!occurrence) {
      setError(copy.errorOccurrence);
      return;
    }

    setError(null);
    setStatus("submitting");
    try {
      const res = await fetch("/api/performance-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          occurrenceId: occurrence.id,
          teamName: formData.get("teamName"),
          contactName: formData.get("contactName"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          genre: formData.get("genre"),
          memberCount: Number(formData.get("memberCount")),
          mealCount: Number(formData.get("mealCount")),
          links: formData.get("links"),
          intro: formData.get("intro"),
          needs: formData.get("needs"),
          consent: formData.get("consent") === "on",
          website: formData.get("website"),
        }),
      });
      const json = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setError(json?.error ?? copy.errorFallback);
        setStatus("idle");
        return;
      }
      setConfirmed({
        teamName: String(formData.get("teamName") ?? "").trim(),
        occurrence,
      });
      setStatus("success");
    } catch {
      setError(copy.errorFallback);
      setStatus("idle");
    }
  }

  return (
    <div className="space-y-12">
      <section aria-labelledby="namuda-saturdays-title">
        <p className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#FFE24A] px-3.5 py-1 font-punk-block text-xs tracking-[0.14em] text-[#111] shadow-[3px_3px_0_0_#111] sm:text-base">
          <Sparkle className="h-3.5 w-3.5" color="#FF4D8D" />
          {copy.scheduleEyebrow}
        </p>
        <h2
          id="namuda-saturdays-title"
          className={`mt-3 break-keep text-[#111] ${
            locale === "en"
              ? "font-punk-block text-4xl uppercase leading-[0.95] sm:text-5xl"
              : "font-punk-display text-4xl leading-tight sm:text-5xl"
          }`}
        >
          {copy.scheduleTitle}
        </h2>
        <p className="mt-3 max-w-2xl break-keep text-[16px] font-normal leading-relaxed text-[#111]/80">
          {copy.scheduleIntro}
        </p>

        {occurrences.length === 0 ? (
          <p className="mt-6 rounded-2xl border-2 border-[#111] bg-[#FFF8E8] px-5 py-6 text-[15px] font-medium text-[#111]/75 shadow-[5px_5px_0_0_#111]">
            {copy.noOccurrence}
          </p>
        ) : (
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {occurrences.map((occurrence, index) => {
              const state = occurrenceState(occurrence, now);
              const lineup = lineups.filter((item) => item.occurrenceId === occurrence.id);
              const isSelected = selectedId === occurrence.id;
              return (
                <li
                  key={occurrence.id}
                  className={`relative rounded-[26px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[7px_7px_0_0_#111] sm:p-6 ${
                    index % 2 === 0 ? "md:-rotate-[0.3deg]" : "md:rotate-[0.3deg]"
                  } ${state === "closed" ? "opacity-80" : ""}`}
                >
                  <WashiTape
                    tone={index % 2 === 0 ? "cyan" : "pink"}
                    className="-top-3 left-7 h-6 w-24 -rotate-2"
                  />
                  <Sparkle
                    className="absolute right-5 top-4 h-5 w-5"
                    color={index % 2 === 0 ? "#FF4D8D" : "#5CE1E6"}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#5CE1E6] px-3 py-1 text-xs font-bold text-[#111]">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatDate(occurrence.startsAt, locale)} · {formatTime(occurrence.startsAt, locale)}
                    </span>
                    <span
                      className={`rounded-full border-2 border-[#111] px-3 py-1 text-xs font-bold ${
                        state === "open"
                          ? "bg-[#FFE24A] text-[#111]"
                          : "bg-[#111] text-white"
                      }`}
                    >
                      {state === "open" ? copy.open : state === "notYet" ? copy.notYetOpen : copy.closed}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 break-keep text-[#111] ${
                      locale === "en"
                        ? "font-punk-block text-3xl uppercase leading-none sm:text-4xl"
                        : "font-punk-display text-3xl leading-tight"
                    }`}
                  >
                    {formatDate(occurrence.startsAt, locale)}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[15px] font-medium text-[#111]/80">
                    <li className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-keep">{displayVenue(occurrence.venueName, locale)}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {copy.deadline}: {formatDeadline(occurrence.applicationClosesAt, locale)}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {occurrence.lineupPublished
                          ? copy.teams(lineup.length, occurrence.capacity)
                          : copy.capacityOnly(occurrence.capacity)}
                      </span>
                    </li>
                  </ul>

                  <div className="mt-4 rounded-2xl border-2 border-dashed border-[#111]/35 bg-white/70 p-3">
                    <p className="text-xs font-bold text-[#111]/60">{copy.lineupReady}</p>
                    {occurrence.lineupPublished ? (
                      lineup.length > 0 ? (
                        <ul className="mt-2 space-y-1.5">
                          {lineup.map((item) => (
                            <li key={`${item.teamName}-${item.slotLabel ?? ""}`} className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-[#111]">
                              {item.slotLabel && (
                                <span className="rounded-full border-2 border-[#111] bg-[#FFE24A] px-2.5 py-0.5 text-xs font-bold">
                                  {item.slotLabel}
                                </span>
                              )}
                              <span className="break-keep">{item.teamName}</span>
                              <span className="text-xs font-medium text-[#111]/55">
                                {genreLabel(item.genre, locale)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-sm font-medium text-[#111]/55">{copy.lineupEmpty}</p>
                      )
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[#111]/55">{copy.lineupPending}</p>
                    )}
                  </div>

                  {state === "open" && (
                    <button
                      type="button"
                      onClick={() => selectAndScroll(occurrence.id)}
                      className={`mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-[3px] border-[#111] px-5 py-2.5 text-sm font-bold shadow-[4px_4px_0_0_#111] transition-all hover:-translate-y-0.5 ${
                        isSelected ? "bg-[#111] text-[#FFE24A]" : "bg-[#FFE24A] text-[#111]"
                      }`}
                    >
                      {copy.applyThis}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        )}
        <p className="mt-5 break-keep border-l-4 border-[#111] pl-3 text-sm font-medium leading-relaxed text-[#111]/70">
          {copy.scheduleNote}
        </p>
      </section>

      <div ref={formRef} className="scroll-mt-24">
        {status === "success" && confirmed ? (
          <div className="relative rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-6 shadow-[8px_8px_0_0_#111] sm:p-8" role="status">
            <WashiTape tone="pink" className="-top-3 left-8 h-6 w-24 -rotate-3" />
            <CheckCircle2 className="h-10 w-10 text-[#111]" aria-hidden="true" />
            <h2 className="mt-4 break-keep font-punk-display text-3xl leading-tight text-[#111] sm:text-4xl">
              {copy.successTitle(confirmed.teamName)}
            </h2>
            <p className="mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80 sm:text-base">
              {copy.successBody}
            </p>
            <dl className="mt-6 grid gap-3 rounded-2xl border-2 border-[#111] bg-[#FFE24A] p-4 shadow-[4px_4px_0_0_#111] sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold text-[#111]/65">{copy.successDate}</dt>
                <dd className="mt-1 text-[15px] font-bold text-[#111]">
                  {formatDate(confirmed.occurrence.startsAt, locale)} ·{" "}
                  {formatTime(confirmed.occurrence.startsAt, locale)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#111]/65">{copy.successStatus}</dt>
                <dd className="mt-1 text-[15px] font-bold text-[#111]">{copy.successStatusValue}</dd>
              </div>
            </dl>
            <p className="mt-4 break-keep text-sm leading-relaxed text-[#111]/70">{copy.contactNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  setStatus("idle");
                  setSelectedId(openOccurrences[0]?.id ?? "");
                }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border-[3px] border-[#111] bg-[#FFF8E8] px-5 py-2.5 text-sm font-bold text-[#111] shadow-[4px_4px_0_0_#111] transition-all hover:-translate-y-0.5 hover:bg-[#FFE24A]"
              >
                {copy.again}
              </button>
              <a
                href={NAMUDA_OPEN_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border-[3px] border-[#111] bg-[#111] px-5 py-2.5 text-sm font-bold text-[#FFE24A] shadow-[4px_4px_0_0_#FF4D8D] transition-all hover:-translate-y-0.5"
              >
                {copy.chatCta}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : openOccurrences.length === 0 ? (
          <div className="rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-6 shadow-[8px_8px_0_0_#111] sm:p-8">
            <p className="break-keep text-[15px] font-medium leading-relaxed text-[#111]/80">
              {copy.noOccurrence}
            </p>
            <a
              href={NAMUDA_OPEN_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border-[3px] border-[#111] bg-[#111] px-5 py-2.5 text-sm font-bold text-[#FFE24A] shadow-[4px_4px_0_0_#FF4D8D]"
            >
              {copy.chatCta}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[8px_8px_0_0_#111] sm:p-8"
            aria-label={copy.formTitle}
          >
            <WashiTape tone="yellow" className="-top-3 left-8 h-6 w-24 -rotate-3" />
            <h2 className="break-keep font-punk-display text-3xl text-[#111] sm:text-4xl">
              {copy.formTitle}
            </h2>
            <p className="mt-2 break-keep text-sm font-normal leading-relaxed text-[#111]/70">
              {copy.formIntro}
            </p>
            <p className="mt-4 text-sm font-medium text-[#111]/60">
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

            <div className="mt-6 space-y-6">
              <label className="block">
                <span className={LABEL_CLASS}>
                  {copy.occurrence} <span className="text-[#D6003C]">*</span>
                </span>
                <select
                  name="occurrenceId"
                  value={selectedId}
                  onChange={(event) =>
                    setSelectedId(event.target.value ? Number(event.target.value) : "")
                  }
                  className={FIELD_CLASS}
                  required
                >
                  <option value="">{copy.occurrencePlaceholder}</option>
                  {openOccurrences.map((occurrence) => (
                    <option key={occurrence.id} value={occurrence.id}>
                      {formatDate(occurrence.startsAt, locale)} · {formatTime(occurrence.startsAt, locale)} ·{" "}
                      {displayVenue(occurrence.venueName, locale)}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={LABEL_CLASS}>
                    {copy.teamName} <span className="text-[#D6003C]">*</span>
                  </span>
                  <input
                    name="teamName"
                    required
                    maxLength={80}
                    placeholder={copy.teamNamePlaceholder}
                    className={FIELD_CLASS}
                  />
                </label>
                <label className="block">
                  <span className={LABEL_CLASS}>
                    {copy.contactName} <span className="text-[#D6003C]">*</span>
                  </span>
                  <input
                    name="contactName"
                    required
                    maxLength={40}
                    autoComplete="name"
                    placeholder={copy.contactNamePlaceholder}
                    className={FIELD_CLASS}
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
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
                <label className="block">
                  <span className={LABEL_CLASS}>{copy.email}</span>
                  <input
                    name="email"
                    type="email"
                    maxLength={120}
                    autoComplete="email"
                    placeholder={copy.emailPlaceholder}
                    className={FIELD_CLASS}
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <label className="block">
                  <span className={LABEL_CLASS}>
                    {copy.genre} <span className="text-[#D6003C]">*</span>
                  </span>
                  <select name="genre" required defaultValue="" className={FIELD_CLASS}>
                    <option value="" disabled>
                      {copy.genrePlaceholder}
                    </option>
                    {GENRE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {genreLabel(option.value, locale)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className={LABEL_CLASS}>
                    {copy.memberCount} <span className="text-[#D6003C]">*</span>
                  </span>
                  <input
                    name="memberCount"
                    required
                    type="number"
                    min={1}
                    max={30}
                    defaultValue={1}
                    className={FIELD_CLASS}
                  />
                </label>
                <label className="block">
                  <span className={LABEL_CLASS}>
                    {copy.mealCount} <span className="text-[#D6003C]">*</span>
                  </span>
                  <input
                    name="mealCount"
                    required
                    type="number"
                    min={0}
                    max={30}
                    defaultValue={1}
                    className={FIELD_CLASS}
                  />
                  <span className="mt-1.5 block text-sm font-normal leading-relaxed text-[#111]/60">
                    {copy.mealHint}
                  </span>
                </label>
              </div>

              <label className="block">
                <span className={LABEL_CLASS}>{copy.links}</span>
                <input
                  name="links"
                  maxLength={500}
                  placeholder={copy.linksPlaceholder}
                  className={FIELD_CLASS}
                />
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>
                  {copy.intro} <span className="text-[#D6003C]">*</span>
                </span>
                <textarea
                  name="intro"
                  required
                  rows={4}
                  maxLength={1000}
                  placeholder={copy.introPlaceholder}
                  className={`${FIELD_CLASS} resize-y`}
                />
              </label>

              <label className="block">
                <span className={LABEL_CLASS}>{copy.needs}</span>
                <textarea
                  name="needs"
                  rows={3}
                  maxLength={500}
                  placeholder={copy.needsPlaceholder}
                  className={`${FIELD_CLASS} resize-y`}
                />
              </label>

              <div className="rounded-2xl border-2 border-[#111] bg-[#FFF3B0] p-4 shadow-[4px_4px_0_0_#111]">
                <h3 className="text-[16px] font-bold text-[#111]">{copy.consentTitle}</h3>
                <p className="mt-2 break-keep text-sm font-normal leading-relaxed text-[#111]/80">
                  {copy.consent}
                </p>
                <label className="mt-3 flex cursor-pointer items-start gap-3">
                  <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-[#111]" />
                  <span className="break-keep text-[15px] font-medium leading-relaxed text-[#111]">
                    {copy.agree} <span className="text-[#D6003C]">*</span>
                  </span>
                </label>
              </div>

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
              className="mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-[3px] border-[#111] bg-[#FFE24A] px-6 py-3 text-base font-bold text-[#111] shadow-[5px_5px_0_0_#111] transition-all hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111] disabled:cursor-wait disabled:opacity-60"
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
          </form>
        )}
      </div>
    </div>
  );
}
