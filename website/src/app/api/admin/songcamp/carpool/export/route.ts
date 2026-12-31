import { NextResponse } from "next/server";
import { logAudit } from "@/lib/actions/audit";
import { requireActiveAdmin } from "@/lib/actions/auth";
import { kstDateKey } from "@/lib/data/signatures";
import { toCsvRow } from "@/lib/csv";
import { formatCarpoolPhone } from "@/lib/carpool";
import {
  SONGCAMP_CARPOOL_EVENT_KEY,
  SONGCAMP_DATA_RETENTION_END,
} from "@/lib/songcamp";

// src/proxy.ts 매처 밖의 /api/admin/* 라우트다. requireActiveAdmin()이 유일한 방어선.
export const dynamic = "force-dynamic";

const CSV_HEADERS = [
  "id",
  "차량",
  "출발지",
  "출발 시각",
  "좌석",
  "이름",
  "연락처",
  "신청일시",
];

interface TripRow {
  id: string;
  name: string;
  departure_place: string;
  departure_time_label: string;
}

interface BookingRow {
  id: number;
  trip_id: string;
  seat_no: number;
  name: string;
  phone: string;
  created_at: string;
}

export async function GET() {
  const ctx = await requireActiveAdmin();
  if ("error" in ctx) {
    return NextResponse.json({ error: ctx.error }, { status: 403 });
  }

  const { supabase, user } = ctx;
  const { data: tripData, error: tripError } = await supabase
    .from("carpool_trips")
    .select("id, name, departure_place, departure_time_label")
    .eq("event_key", SONGCAMP_CARPOOL_EVENT_KEY)
    .order("sort_order", { ascending: true });
  if (tripError) {
    console.error("songcamp carpool export: trips query failed", tripError.message);
    return NextResponse.json({ error: "카풀 정보를 불러오지 못했습니다." }, { status: 500 });
  }

  const { data: bookingData, error: bookingError } = await supabase
    .from("carpool_bookings")
    .select("id, trip_id, seat_no, name, phone, created_at")
    .eq("event_key", SONGCAMP_CARPOOL_EVENT_KEY)
    .order("trip_id")
    .order("seat_no");
  if (bookingError) {
    console.error("songcamp carpool export: bookings query failed", bookingError.message);
    return NextResponse.json({ error: "카풀 신청을 불러오지 못했습니다." }, { status: 500 });
  }

  const trips = new Map(
    ((tripData ?? []) as TripRow[]).map((trip) => [trip.id, trip]),
  );
  const bookings = (bookingData ?? []) as BookingRow[];
  const csvRows = bookings.map((booking) => {
    const trip = trips.get(booking.trip_id);
    return toCsvRow([
      String(booking.id),
      trip?.name ?? booking.trip_id,
      trip?.departure_place ?? "",
      trip?.departure_time_label ?? "",
      String(booking.seat_no),
      booking.name,
      formatCarpoolPhone(booking.phone),
      booking.created_at,
    ]);
  });

  const csv = "\uFEFF" + [toCsvRow(CSV_HEADERS), ...csvRows].join("\r\n");
  const filenameDate = kstDateKey(new Date().toISOString());

  const audited = await logAudit(supabase, "carpool_bookings", 0, "bulk_update", {
    entityKey: "csv_export",
    payload: {
      event: SONGCAMP_CARPOOL_EVENT_KEY,
      exportedCount: bookings.length,
      exportedBy: user.email,
    },
  });
  if (!audited) {
    return NextResponse.json({ error: "감사 기록에 실패해 내보내기를 중단했습니다." }, { status: 500 });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="songcamp-carpool-${filenameDate}.csv"`,
      "Cache-Control": "no-store, private",
      "X-Retention-End": SONGCAMP_DATA_RETENTION_END,
    },
  });
}
