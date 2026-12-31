"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Clock, MapPin, Users } from "lucide-react";
import { Sparkle, WashiTape } from "@/components/songcamp/SongcampDoodles";
import {
  SONGCAMP_CARPOOL_EVENT_KEY,
  SONGCAMP_OPEN_CHAT_URL,
  type SongcampLocale,
} from "@/lib/songcamp";

interface CarpoolTrip {
  id: string;
  name: string;
  direction: "outbound" | "return";
  departurePlace: string;
  departureAt: string;
  departureTimeLabel: string;
  closesAt: string;
  capacity: number;
  openSeats: number;
  boardedNames: string[];
  notes: string | null;
  takenSeats: number[];
  riderNames: string[];
  closed: boolean;
  full: boolean;
}

interface CarpoolResponse {
  eventKey: string;
  closed: boolean;
  trips: CarpoolTrip[];
}

interface Confirmed {
  trip: CarpoolTrip;
  seatNo: number;
  name: string;
}

const COPY = {
  ko: {
    loading: "카풀 좌석 정보를 불러오는 중입니다…",
    loadError: "카풀 정보를 불러오지 못했습니다.",
    retry: "다시 불러오기",
    closed: "카풀 신청이 마감되었습니다. 좌석 변경은 오픈채팅으로 문의해주세요.",
    allFull: "모든 차량이 만석입니다. 빈자리가 나면 오픈채팅에서 안내합니다.",
    seatsLeft: (n: number) => `${n}자리 남음`,
    full: "만석",
    tripClosed: "신청 마감",
    deadline: "신청 마감",
    boarded: "탑승 확정",
    booked: "신청한 좌석",
    seatsTitle: "좌석 선택",
    takenSeat: "신청 완료",
    formTitle: "내 좌석 신청",
    formHint: "이름·연락처와 좌석을 확인한 뒤 신청해주세요. 한 번호로 한 방향에 한 자리만 신청할 수 있습니다.",
    noSelection: "먼저 위에서 차량과 좌석을 골라주세요.",
    selected: "선택한 좌석",
    name: "이름",
    namePlaceholder: "예: 홍길동",
    phone: "휴대폰 번호",
    phonePlaceholder: "010-0000-0000",
    consent:
      "이름, 휴대폰 번호, 선택한 좌석, 접속 IP 해시는 송캠프 카풀 좌석 배정과 연락을 위해서만 사용하며, 2027년 2월 28일까지 보관 후 파기합니다.",
    agree: "위 내용을 확인했고, 개인정보 수집·이용에 동의합니다.",
    submit: "좌석 신청하기",
    submitting: "신청 중…",
    errorFallback: "신청하지 못했습니다. 잠시 뒤 다시 시도해주세요.",
    successTitle: (name: string) => `${name}님, 좌석을 잡았습니다`,
    successBody: "신청이 접수되었습니다. 출발 전에 오픈채팅에서 세부 안내를 확인해주세요.",
    successTrip: "차량",
    successSeat: "좌석",
    successTime: "출발",
    backToList: "좌석 목록으로",
    chatCta: "오픈채팅으로 이동",
    contactNote: "좌석 변경·취소는 오픈채팅으로 알려주세요.",
    returnNote: "1월 10일(일) 귀환 카풀은 운행이 정해지면 오픈채팅에서 안내합니다.",
    headsUp: "카풀은 1월 9일(토) 서울 출발 편입니다.",
  },
  en: {
    loading: "Loading carpool seats…",
    loadError: "We couldn’t load the carpool information.",
    retry: "Try again",
    closed: "Carpool sign-ups are closed. Please ask in the open chat to change a seat.",
    allFull: "All vehicles are full. We’ll share any openings in the open chat.",
    seatsLeft: (n: number) => `${n} ${n === 1 ? "seat" : "seats"} left`,
    full: "Full",
    tripClosed: "Closed",
    deadline: "Deadline",
    boarded: "Confirmed riders",
    booked: "Booked seats",
    seatsTitle: "Choose a seat",
    takenSeat: "Booked",
    formTitle: "Book my seat",
    formHint: "Check your name, phone number, and seat, then send the form. One phone number can book one seat per direction.",
    noSelection: "Please choose a vehicle and seat above first.",
    selected: "Selected seat",
    name: "Name",
    namePlaceholder: "e.g. Hong Gildong",
    phone: "Phone number",
    phonePlaceholder: "+82 10-0000-0000",
    consent:
      "Your name, phone number, chosen seat, and hashed IP address are used only to assign and coordinate your Song Camp carpool seat. They are kept until February 28, 2027, then deleted.",
    agree: "I have read the above and agree to the collection and use of my personal information.",
    submit: "Book this seat",
    submitting: "Sending…",
    errorFallback: "We couldn’t send your request. Please try again in a moment.",
    successTitle: (name: string) => `${name}, your seat is booked`,
    successBody: "Your request is in. Check the open chat before departure for final details.",
    successTrip: "Vehicle",
    successSeat: "Seat",
    successTime: "Departure",
    backToList: "Back to seats",
    chatCta: "Open the chat",
    contactNote: "To change or cancel your seat, please message us in the open chat.",
    returnNote: "The return carpool on Sunday, January 10 will be announced in the open chat once details are set.",
    headsUp: "This carpool is for the Seoul departure on Saturday, January 9.",
  },
} as const;

function formatDeadline(value: string, locale: SongcampLocale): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(locale === "en" ? "en-US" : "ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function SongcampCarpoolBoard({ locale }: { locale: SongcampLocale }) {
  const copy = COPY[locale];
  const [data, setData] = useState<CarpoolResponse | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [selection, setSelection] = useState<{ tripId: string; seatNo: number } | null>(null);
  const [confirmed, setConfirmed] = useState<Confirmed | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/carpool-events/${SONGCAMP_CARPOOL_EVENT_KEY}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(String(res.status));
      const json = (await res.json()) as CarpoolResponse;
      setData(json);
      setLoadError(false);
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    if (!selection) {
      setError(copy.noSelection);
      return;
    }
    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedTrip = data?.trips.find((trip) => trip.id === selection.tripId);
    if (!selectedTrip) {
      setError(copy.noSelection);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/carpool-events/${SONGCAMP_CARPOOL_EVENT_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          tripId: selection.tripId,
          seatNo: selection.seatNo,
          name: formData.get("name"),
          phone: formData.get("phone"),
          consent: formData.get("consent") === "on",
          website: formData.get("website"),
        }),
      });
      const json = (await res.json().catch(() => null)) as { error?: string; code?: string } | null;
      if (!res.ok) {
        setError(json?.error ?? copy.errorFallback);
        if (json?.code === "seat_taken") {
          setSelection(null);
          await load();
        } else if (res.status === 410) {
          await load();
        }
        return;
      }
      const name = String(formData.get("name") ?? "").trim();
      setConfirmed({ trip: selectedTrip, seatNo: selection.seatNo, name });
      form.reset();
      await load();
    } catch {
      setError(copy.errorFallback);
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const { trip, seatNo, name } = confirmed;
    return (
      <div className="relative rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-6 shadow-[8px_8px_0_0_#111] sm:p-8" role="status">
        <WashiTape tone="pink" className="-top-3 left-8 h-6 w-24 -rotate-3" />
        <CheckCircle2 className="h-10 w-10 text-[#111]" aria-hidden="true" />
        <h2 className="mt-4 break-keep font-punk-display text-3xl leading-tight text-[#111] sm:text-4xl">
          {copy.successTitle(name)}
        </h2>
        <p className="mt-3 break-keep text-[15px] font-normal leading-relaxed text-[#111]/80 sm:text-base">
          {copy.successBody}
        </p>
        <dl className="mt-6 grid gap-3 rounded-2xl border-2 border-[#111] bg-[#FFE24A] p-4 shadow-[4px_4px_0_0_#111] sm:grid-cols-3">
          <div>
            <dt className="text-xs font-bold text-[#111]/65">{copy.successTrip}</dt>
            <dd className="mt-1 text-[15px] font-bold text-[#111]">
              {trip.departurePlace} · {trip.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold text-[#111]/65">{copy.successSeat}</dt>
            <dd className="mt-1 text-[15px] font-bold text-[#111]">
              {locale === "en" ? `Seat ${seatNo}` : `${seatNo}번`}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold text-[#111]/65">{copy.successTime}</dt>
            <dd className="mt-1 text-[15px] font-bold text-[#111]">
              {trip.departureTimeLabel} · {trip.departurePlace}
            </dd>
          </div>
        </dl>
        <p className="mt-4 break-keep text-sm leading-relaxed text-[#111]/70">{copy.returnNote}</p>
        <p className="mt-1 break-keep text-sm leading-relaxed text-[#111]/70">{copy.contactNote}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setSelection(null);
              load();
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border-[3px] border-[#111] bg-[#FFF8E8] px-5 py-2.5 text-sm font-bold text-[#111] shadow-[4px_4px_0_0_#111] transition-all hover:-translate-y-0.5 hover:bg-[#FFE24A]"
          >
            {copy.backToList}
          </button>
          <a
            href={SONGCAMP_OPEN_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border-[3px] border-[#111] bg-[#111] px-5 py-2.5 text-sm font-bold text-[#FFE24A] shadow-[4px_4px_0_0_#FF4D8D] transition-all hover:-translate-y-0.5"
          >
            {copy.chatCta}
          </a>
        </div>
      </div>
    );
  }

  const activeTrips = data?.trips.filter((trip) => !trip.closed) ?? [];
  const anyBookable = activeTrips.some((trip) => !trip.full && trip.openSeats > 0);

  return (
    <div className="space-y-8">
      {loadError && (
        <div className="rounded-2xl border-2 border-[#111] bg-[#FFD9E6] px-5 py-4 text-[15px] font-bold text-[#111] shadow-[4px_4px_0_0_#111]">
          {copy.loadError}{" "}
          <button type="button" onClick={load} className="underline">
            {copy.retry}
          </button>
        </div>
      )}

      {!data && !loadError && (
        <p className="rounded-2xl border-2 border-[#111] bg-[#FFF8E8] px-5 py-6 text-center text-[15px] font-medium text-[#111]/75">
          {copy.loading}
        </p>
      )}

      {data && data.closed && (
        <div className="rounded-2xl border-2 border-[#111] bg-[#FFD9E6] px-5 py-4 text-[15px] font-bold text-[#111] shadow-[4px_4px_0_0_#111]">
          {copy.closed}
        </div>
      )}

      {data && !data.closed && !anyBookable && (
        <div className="rounded-2xl border-2 border-[#111] bg-[#FFD9E6] px-5 py-4 text-[15px] font-bold text-[#111] shadow-[4px_4px_0_0_#111]">
          {copy.allFull}
        </div>
      )}

      {data && data.trips.length > 0 && (
        <ul className="grid gap-6 md:grid-cols-2">
          {data.trips.map((trip, index) => {
            const remaining = Math.max(trip.openSeats - trip.takenSeats.length, 0);
            const closed = trip.closed;
            const full = trip.full || remaining === 0;
            const seats = Array.from({ length: trip.openSeats }, (_, i) => i + 1);
            const disabled = closed || full;
            return (
              <li
                key={trip.id}
                className={`relative rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[7px_7px_0_0_#111] sm:p-6 ${
                  index % 2 === 0 ? "md:-rotate-[0.3deg]" : "md:rotate-[0.3deg]"
                } ${disabled ? "opacity-80" : ""}`}
              >
                <WashiTape
                  tone={index % 2 === 0 ? "cyan" : "yellow"}
                  className="-top-3 left-7 h-6 w-24 -rotate-2"
                />
                <Sparkle className="absolute right-5 top-5 h-5 w-5" color={index % 2 === 0 ? "#FF4D8D" : "#5CE1E6"} />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111] bg-[#5CE1E6] px-3 py-1 text-xs font-bold text-[#111]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {trip.departureTimeLabel}
                  </span>
                  <span
                    className={`rounded-full border-2 border-[#111] px-3 py-1 text-xs font-bold ${
                      disabled ? "bg-[#111] text-white" : "bg-[#FFE24A] text-[#111]"
                    }`}
                  >
                    {closed ? copy.tripClosed : full ? copy.full : copy.seatsLeft(remaining)}
                  </span>
                </div>

                <h2 className="mt-4 break-keep font-punk-display text-2xl leading-tight text-[#111] sm:text-3xl">
                  {trip.departurePlace}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#111]/65">{trip.name}</p>

                <ul className="mt-4 space-y-2 text-[15px] text-[#111]">
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#111]" aria-hidden="true" />
                    <span>
                      {trip.departurePlace} · {trip.departureTimeLabel}
                    </span>
                  </li>
                  <li className="flex items-center gap-2 text-sm font-medium text-[#111]/70">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {copy.deadline} {formatDeadline(trip.closesAt, locale)}
                    </span>
                  </li>
                </ul>

                <p className="mt-4 text-xs font-bold text-[#111]/65">{copy.boarded}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {trip.boardedNames.map((name, nameIndex) => (
                    <li
                      key={`boarded-${nameIndex}-${name}`}
                      className="rounded-full border-2 border-[#111] bg-white px-3 py-1 text-sm font-semibold text-[#111]"
                    >
                      {name}
                    </li>
                  ))}
                </ul>

                {trip.riderNames.length > 0 && (
                  <>
                    <p className="mt-3 text-xs font-bold text-[#111]/65">{copy.booked}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {trip.riderNames.map((name, nameIndex) => (
                        <li
                          key={`booked-${nameIndex}-${name}`}
                          className="rounded-full border-2 border-[#111] bg-[#FFD9E6] px-3 py-1 text-sm font-semibold text-[#111]"
                        >
                          {name}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <p className="mt-5 text-sm font-bold text-[#111]">{copy.seatsTitle}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {seats.map((seatNo) => {
                    const isTaken = trip.takenSeats.includes(seatNo);
                    const isSelected = selection?.tripId === trip.id && selection.seatNo === seatNo;
                    const seatLabel =
                      locale === "en"
                        ? `Seat ${seatNo}${isTaken ? " (booked)" : isSelected ? " (selected)" : ""}`
                        : `${seatNo}번 좌석${isTaken ? " (신청 완료)" : isSelected ? " (선택됨)" : ""}`;
                    return (
                      <button
                        key={seatNo}
                        type="button"
                        disabled={disabled || isTaken}
                        aria-pressed={isSelected}
                        aria-label={`${trip.departurePlace} ${seatLabel}`}
                        onClick={() => {
                          setError(null);
                          setSelection({ tripId: trip.id, seatNo });
                        }}
                        className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#111] text-sm font-bold transition-all ${
                          isTaken
                            ? "cursor-not-allowed bg-[#111]/10 text-[#111]/35 line-through"
                            : isSelected
                              ? "bg-[#111] text-[#FFE24A] shadow-[3px_3px_0_0_#FF4D8D]"
                              : disabled
                                ? "cursor-not-allowed bg-white text-[#111]/35"
                                : "bg-white text-[#111] shadow-[2px_2px_0_0_#111] hover:-translate-y-0.5 hover:bg-[#FFE24A]"
                        }`}
                      >
                        {seatNo}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {data && !data.closed && anyBookable && (
        <form
          onSubmit={handleSubmit}
          className="relative rounded-[28px] border-[3px] border-[#111] bg-[#FFF8E8] p-5 shadow-[8px_8px_0_0_#111] sm:p-8"
          aria-label={copy.formTitle}
        >
          <WashiTape tone="pink" className="-top-3 left-8 h-6 w-24 -rotate-3" />
          <h2 className="break-keep font-punk-display text-2xl text-[#111] sm:text-3xl">
            {copy.formTitle}
          </h2>
          <p className="mt-2 break-keep text-sm font-normal leading-relaxed text-[#111]/70">
            {copy.formHint}
          </p>

          <div className="mt-4 rounded-2xl border-2 border-dashed border-[#111]/40 bg-white px-4 py-2.5 text-sm font-bold text-[#111]">
            {selection ? (
              <span className="break-keep">
                <span className="text-[#111]/60">{copy.selected}: </span>
                {data.trips.find((trip) => trip.id === selection.tripId)?.departurePlace}
                {locale === "en"
                  ? ` · Seat ${selection.seatNo}`
                  : ` · ${selection.seatNo}번 좌석`}
              </span>
            ) : (
              <span className="break-keep font-medium text-[#111]/55">{copy.noSelection}</span>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-2xl border-2 border-[#111] bg-[#FFD9E6] px-4 py-3 text-[15px] font-bold text-[#111] shadow-[4px_4px_0_0_#111]"
            >
              {error}
            </div>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[15px] font-bold text-[#111]">
                {copy.name} <span className="text-[#D6003C]">*</span>
              </span>
              <input
                name="name"
                required
                maxLength={40}
                autoComplete="name"
                placeholder={copy.namePlaceholder}
                className="w-full rounded-2xl border-2 border-[#111] bg-white px-4 py-3 text-base font-normal text-[#111] shadow-[3px_3px_0_0_#111] placeholder:text-[#111]/50 focus:outline-none focus:ring-4 focus:ring-[#5CE1E6] sm:text-[15px]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[15px] font-bold text-[#111]">
                {copy.phone} <span className="text-[#D6003C]">*</span>
              </span>
              <input
                name="phone"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={copy.phonePlaceholder}
                className="w-full rounded-2xl border-2 border-[#111] bg-white px-4 py-3 text-base font-normal text-[#111] shadow-[3px_3px_0_0_#111] placeholder:text-[#111]/50 focus:outline-none focus:ring-4 focus:ring-[#5CE1E6] sm:text-[15px]"
              />
            </label>
          </div>

          <div className="mt-5 rounded-2xl border-2 border-[#111] bg-[#FFF3B0] p-4 shadow-[4px_4px_0_0_#111]">
            <p className="break-keep text-sm font-normal leading-relaxed text-[#111]/80">{copy.consent}</p>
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

          <button
            type="submit"
            disabled={submitting || !selection}
            className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-[3px] border-[#111] bg-[#111] px-6 py-3 text-base font-bold text-[#FFE24A] shadow-[5px_5px_0_0_#FF4D8D] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkle className="h-4 w-4" color="#FF4D8D" />
            {submitting ? copy.submitting : copy.submit}
          </button>
        </form>
      )}

      <div className="space-y-1.5 text-sm font-medium leading-relaxed text-[#111]/70">
        <p className="flex items-start gap-2">
          <Users className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="break-keep">{copy.headsUp}</span>
        </p>
        <p className="break-keep pl-6">{copy.returnNote}</p>
        <p className="break-keep pl-6">{copy.contactNote}</p>
      </div>
    </div>
  );
}
