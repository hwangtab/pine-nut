import { NextRequest, NextResponse } from "next/server";
import {
  normalizeCarpoolName,
  normalizeCarpoolPhone,
} from "@/lib/carpool";
import { getClientIp, hashIp } from "@/lib/signatures/api/request";
import { jsonErrorResponse } from "@/lib/signatures/api/responses";
import { SONGCAMP_CARPOOL_EVENT_KEY } from "@/lib/songcamp";
import { createSupabaseServiceClient } from "@/lib/supabase-service";

export const dynamic = "force-dynamic";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

type Locale = "ko" | "en";

const MESSAGES: Record<Locale, Record<string, string>> = {
  ko: {
    invalid: "잘못된 요청입니다.",
    unavailable: "지금은 카풀 신청을 받을 수 없습니다. 잠시 뒤 다시 시도해주세요.",
    notFound: "카풀 정보를 찾을 수 없습니다.",
    closed: "카풀 신청이 마감되었습니다.",
    seat: "좌석을 다시 골라주세요.",
    name: "이름을 확인해주세요.",
    phone: "휴대전화 번호를 확인해주세요.",
    consent: "개인정보 수집·이용에 동의해주세요.",
    rateLimited: "짧은 시간에 신청이 여러 번 접수되었습니다. 잠시 뒤 다시 시도해주세요.",
    phoneTaken: "이 번호로 이미 자리가 잡혀 있습니다. 변경은 오픈채팅으로 알려주세요.",
    full: "이 차량은 자리가 다 찼습니다. 다른 차량을 골라주세요.",
    seatTaken: "방금 다른 분이 이 자리를 신청했습니다. 다른 자리를 골라주세요.",
    notSongcampApplicant: "송캠프 참가 신청에 등록한 휴대폰 번호로만 좌석을 신청할 수 있습니다. 먼저 송캠프 참가 신청을 해주세요.",
  },
  en: {
    invalid: "Invalid request.",
    unavailable: "We can’t take carpool requests right now. Please try again in a moment.",
    notFound: "Carpool information not found.",
    closed: "Carpool sign-ups are closed.",
    seat: "Please choose a seat again.",
    name: "Please check your name.",
    phone: "Please check your phone number.",
    consent: "Please agree to the collection and use of your personal information.",
    rateLimited: "Several requests came from the same connection. Please try again in a little while.",
    phoneTaken: "A seat is already booked with this phone number. Please message us in the open chat to change it.",
    full: "This vehicle is full. Please choose another one.",
    seatTaken: "Someone just took that seat. Please choose another one.",
    notSongcampApplicant: "Please use the phone number you registered with for Song Camp. If you haven’t applied to the camp yet, please apply first.",
  },
};

interface TripRow {
  id: string;
  event_key: string;
  name: string;
  direction: "outbound" | "return";
  departure_place: string;
  departure_at: string;
  departure_time_label: string;
  closes_at: string;
  capacity: number;
  open_seats: number;
  boarded_names: string[];
  notes: string | null;
  sort_order: number;
}

interface BookingRow {
  trip_id: string;
  seat_no: number;
}

function localeOf(body: Record<string, unknown>): Locale {
  return body.locale === "en" ? "en" : "ko";
}

function msg(locale: Locale, key: string) {
  return MESSAGES[locale][key];
}

function compactName(value: string) {
  return normalizeCarpoolName(value).replace(/\s+/g, "").toLowerCase();
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ event: string }> },
) {
  const { event } = await params;
  const eventKey = event.trim();
  if (!/^[a-z0-9-]{1,60}$/.test(eventKey)) {
    return jsonErrorResponse(MESSAGES.ko.notFound, 404);
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) return jsonErrorResponse(MESSAGES.ko.unavailable, 503);

  const { data: tripData, error: tripError } = await supabase
    .from("carpool_trips")
    .select(
      "id, event_key, name, direction, departure_place, departure_at, departure_time_label, closes_at, capacity, open_seats, boarded_names, notes, sort_order",
    )
    .eq("event_key", eventKey)
    .eq("active", true)
    .order("sort_order", { ascending: true });
  if (tripError) {
    console.error("carpool events: trips fetch failed", tripError.message);
    return jsonErrorResponse(MESSAGES.ko.unavailable, 500);
  }
  const trips = (tripData ?? []) as TripRow[];
  if (trips.length === 0) return jsonErrorResponse(MESSAGES.ko.notFound, 404);

  const { data: bookingData, error: bookingError } = await supabase
    .from("carpool_bookings")
    .select("trip_id, seat_no")
    .in(
      "trip_id",
      trips.map((trip) => trip.id),
    )
    .order("created_at");
  if (bookingError) {
    console.error("carpool events: bookings fetch failed", bookingError.message);
    return jsonErrorResponse(MESSAGES.ko.unavailable, 500);
  }

  const taken: Record<string, number[]> = {};
  for (const trip of trips) {
    taken[trip.id] = [];
  }
  for (const row of (bookingData ?? []) as BookingRow[]) {
    if (!taken[row.trip_id]) continue;
    taken[row.trip_id].push(row.seat_no);
  }

  const now = Date.now();
  const publicTrips = trips.map((trip) => {
    const closed = now >= new Date(trip.closes_at).getTime();
    return {
      id: trip.id,
      name: trip.name,
      direction: trip.direction,
      departurePlace: trip.departure_place,
      departureAt: trip.departure_at,
      departureTimeLabel: trip.departure_time_label,
      closesAt: trip.closes_at,
      capacity: trip.capacity,
      openSeats: trip.open_seats,
      boardedNames: trip.boarded_names ?? [],
      notes: trip.notes,
      takenSeats: taken[trip.id] ?? [],
      closed,
      full: (taken[trip.id]?.length ?? 0) >= trip.open_seats,
    };
  });

  return NextResponse.json(
    {
      eventKey,
      closed: publicTrips.every((trip) => trip.closed),
      trips: publicTrips,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ event: string }> },
) {
  const { event } = await params;
  const eventKey = event.trim();
  if (!/^[a-z0-9-]{1,60}$/.test(eventKey)) {
    return jsonErrorResponse(MESSAGES.ko.invalid, 400);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonErrorResponse(MESSAGES.ko.invalid, 400);
  }

  const locale = localeOf(body);

  // 허니팟: 사람에게는 보이지 않는 칸이 채워졌으면 저장하지 않고 성공한 척 응답한다.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  const tripId = typeof body.tripId === "string" ? body.tripId : "";
  const seatNo = typeof body.seatNo === "number" ? body.seatNo : NaN;
  const name = typeof body.name === "string" ? normalizeCarpoolName(body.name) : "";
  const phone = typeof body.phone === "string" ? normalizeCarpoolPhone(body.phone) : null;

  if (!tripId) return jsonErrorResponse(msg(locale, "seat"), 400);
  if (!Number.isInteger(seatNo)) return jsonErrorResponse(msg(locale, "seat"), 400);
  if (!name || name.length > 40) return jsonErrorResponse(msg(locale, "name"), 400);
  if (!phone) return jsonErrorResponse(msg(locale, "phone"), 400);
  if (body.consent !== true) return jsonErrorResponse(msg(locale, "consent"), 400);

  const supabase = createSupabaseServiceClient();
  if (!supabase) return jsonErrorResponse(msg(locale, "unavailable"), 503);

  const { data: tripData, error: tripError } = await supabase
    .from("carpool_trips")
    .select(
      "id, event_key, name, direction, departure_at, closes_at, open_seats, boarded_names, active",
    )
    .eq("id", tripId)
    .eq("event_key", eventKey)
    .eq("active", true)
    .maybeSingle();
  if (tripError) {
    console.error("carpool events: trip fetch failed", tripError.message);
    return jsonErrorResponse(msg(locale, "unavailable"), 500);
  }
  const trip = tripData as
    | {
        id: string;
        event_key: string;
        name: string;
        direction: "outbound" | "return";
        departure_at: string;
        closes_at: string;
        open_seats: number;
        boarded_names: string[];
      }
    | null;
  if (!trip) return jsonErrorResponse(msg(locale, "notFound"), 404);
  if (Date.now() >= new Date(trip.closes_at).getTime()) {
    return jsonErrorResponse(msg(locale, "closed"), 410);
  }
  if (seatNo < 1 || seatNo > trip.open_seats) {
    return jsonErrorResponse(msg(locale, "seat"), 400);
  }

  // 송캠프 카풀은 송캠프 참가 신청에 등록된 번호만 예약할 수 있다.
  // (다른 행사 카풀은 이 제한을 타지 않는다.)
  if (eventKey === SONGCAMP_CARPOOL_EVENT_KEY) {
    const { data: applicant, error: applicantError } = await supabase
      .from("songcamp_applications")
      .select("id")
      .eq("phone", phone)
      .maybeSingle();
    if (applicantError) {
      console.error("carpool events: applicant check failed", applicantError.message);
      return jsonErrorResponse(msg(locale, "unavailable"), 500);
    }
    if (!applicant) return jsonErrorResponse(msg(locale, "notSongcampApplicant"), 403);
  }

  // 이미 차량에 타기로 확정된 사람은 따로 신청하지 않아도 된다.
  const { data: eventTrips, error: boardedError } = await supabase
    .from("carpool_trips")
    .select("id, name, boarded_names")
    .eq("event_key", eventKey);
  if (boardedError) {
    console.error("carpool events: boarded check failed", boardedError.message);
    return jsonErrorResponse(msg(locale, "unavailable"), 500);
  }
  const target = compactName(name);
  const boardedTrip = (
    (eventTrips ?? []) as { id: string; name: string; boarded_names: string[] }[]
  ).find((row) => (row.boarded_names ?? []).some((boarded) => compactName(boarded) === target));
  if (boardedTrip) {
    return jsonErrorResponse(
      locale === "en"
        ? `${name} is already confirmed for ${boardedTrip.name}. No need to book separately.`
        : `${name}님은 이미 ${boardedTrip.name}에 타기로 되어 있습니다. 따로 신청하지 않으셔도 됩니다.`,
      409,
    );
  }

  // 같은 행사·같은 방향에서는 한 번호로 한 자리만 (왕복은 방향이 달라 각각 신청 가능).
  const { data: existingPhone, error: phoneError } = await supabase
    .from("carpool_bookings")
    .select("trip_id")
    .eq("event_key", eventKey)
    .eq("direction", trip.direction)
    .eq("phone", phone)
    .maybeSingle();
  if (phoneError) {
    console.error("carpool events: phone check failed", phoneError.message);
    return jsonErrorResponse(msg(locale, "unavailable"), 500);
  }
  if (existingPhone) return jsonErrorResponse(msg(locale, "phoneTaken"), 409);

  const ipHash = hashIp(getClientIp(request));
  const { count, error: rateError } = await supabase
    .from("carpool_bookings")
    .select("id", { count: "exact", head: true })
    .eq("event_key", eventKey)
    .eq("ip_hash", ipHash)
    .gte("created_at", new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString());
  if (rateError) {
    console.error("carpool events: rate check failed", rateError.message);
    return jsonErrorResponse(msg(locale, "unavailable"), 500);
  }
  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return jsonErrorResponse(msg(locale, "rateLimited"), 429);
  }

  const { count: tripCount, error: tripCountError } = await supabase
    .from("carpool_bookings")
    .select("id", { count: "exact", head: true })
    .eq("trip_id", trip.id);
  if (tripCountError) {
    console.error("carpool events: trip count failed", tripCountError.message);
    return jsonErrorResponse(msg(locale, "unavailable"), 500);
  }
  if ((tripCount ?? 0) >= trip.open_seats) {
    return jsonErrorResponse(msg(locale, "full"), 409);
  }

  const { error: insertError } = await supabase.from("carpool_bookings").insert({
    event_key: eventKey,
    direction: trip.direction,
    trip_id: trip.id,
    seat_no: seatNo,
    name,
    phone,
    ip_hash: ipHash,
  });

  if (insertError) {
    if (insertError.code === "23505") {
      if (insertError.message.includes("phone")) {
        return jsonErrorResponse(msg(locale, "phoneTaken"), 409);
      }
      return NextResponse.json({ error: msg(locale, "seatTaken"), code: "seat_taken" }, { status: 409 });
    }
    console.error("carpool events: insert failed", insertError.message);
    return jsonErrorResponse(msg(locale, "unavailable"), 500);
  }

  return NextResponse.json({ success: true });
}
