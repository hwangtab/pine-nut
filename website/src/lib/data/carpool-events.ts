import "server-only";

import type { PublicCarpoolEvent, PublicCarpoolTrip } from "@/lib/carpool-events";
import { createSupabaseServiceClient } from "@/lib/supabase-service";

interface TripRow {
  id: string;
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
}

interface BookingRow {
  trip_id: string;
  seat_no: number;
  name: string;
}

export type PublicCarpoolEventResult =
  | { ok: true; data: PublicCarpoolEvent }
  | { ok: false; reason: "invalid" | "notFound" | "unavailable" };

/**
 * 공개 카풀 페이지·API용 조회. 차량 목록과 예약 좌석을 동시에 읽고,
 * 탑승 확정 명단에는 확정 탑승자와 좌석 신청자 이름을 합쳐 보여준다.
 * 연락처는 응답에 넣지 않는다. 왕복 등 다른 방향이 같은 event_key에
 * 있어도 trip_id로 구분해 좌석을 집계한다.
 */
export async function getPublicCarpoolEvent(eventKey: string): Promise<PublicCarpoolEventResult> {
  const key = eventKey.trim();
  if (!/^[a-z0-9-]{1,60}$/.test(key)) return { ok: false, reason: "invalid" };

  const supabase = createSupabaseServiceClient();
  if (!supabase) return { ok: false, reason: "unavailable" };

  const [tripResult, bookingResult] = await Promise.all([
    supabase
      .from("carpool_trips")
      .select(
        "id, name, direction, departure_place, departure_at, departure_time_label, closes_at, capacity, open_seats, boarded_names, notes",
      )
      .eq("event_key", key)
      .eq("active", true)
      .order("sort_order", { ascending: true }),
    supabase
      .from("carpool_bookings")
      .select("trip_id, seat_no, name")
      .eq("event_key", key)
      .order("created_at"),
  ]);

  if (tripResult.error) {
    console.error("carpool events: trips fetch failed", tripResult.error.message);
    return { ok: false, reason: "unavailable" };
  }
  if (bookingResult.error) {
    console.error("carpool events: bookings fetch failed", bookingResult.error.message);
    return { ok: false, reason: "unavailable" };
  }

  const trips = (tripResult.data ?? []) as TripRow[];
  if (trips.length === 0) return { ok: false, reason: "notFound" };

  const taken: Record<string, number[]> = {};
  const bookedNames: Record<string, string[]> = {};
  for (const trip of trips) {
    taken[trip.id] = [];
    bookedNames[trip.id] = [];
  }
  for (const row of (bookingResult.data ?? []) as BookingRow[]) {
    if (!taken[row.trip_id]) continue;
    taken[row.trip_id].push(row.seat_no);
    if (row.name) bookedNames[row.trip_id].push(row.name);
  }

  const now = Date.now();
  const publicTrips: PublicCarpoolTrip[] = trips.map((trip) => {
    const closed = now >= new Date(trip.closes_at).getTime();
    const takenSeats = taken[trip.id] ?? [];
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
      boardedNames: Array.from(
        new Set([...(trip.boarded_names ?? []), ...(bookedNames[trip.id] ?? [])]),
      ),
      notes: trip.notes,
      takenSeats,
      closed,
      full: takenSeats.length >= trip.open_seats,
    };
  });

  return {
    ok: true,
    data: {
      eventKey: key,
      closed: publicTrips.every((trip) => trip.closed),
      trips: publicTrips,
    },
  };
}
