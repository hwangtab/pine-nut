import { NextResponse } from "next/server";
import { logAudit } from "@/lib/actions/audit";
import { requireActiveAdmin } from "@/lib/actions/auth";
import { normalizeCarpoolName } from "@/lib/carpool";
import { kstDateKey } from "@/lib/data/signatures";
import { toCsvRow } from "@/lib/csv";
import {
  CARPOOL_OPTIONS,
  SONGCAMP_CARPOOL_EVENT_KEY,
  SONGCAMP_DATA_RETENTION_END,
  formatSongcampPhone,
  normalizeSongcampPhone,
  optionLabel,
} from "@/lib/songcamp";

// src/proxy.ts 매처 밖의 /api/admin/* 라우트다. requireActiveAdmin()이 유일한 방어선.
export const dynamic = "force-dynamic";

const CSV_HEADERS = [
  "id",
  "이름",
  "연락처",
  "언어",
  "카풀 응답",
  "신청일시",
];

interface ApplicationRow {
  id: number;
  locale: "ko" | "en";
  name: string;
  phone: string;
  carpool: string;
  created_at: string;
}

interface BookingRow {
  phone: string;
}

interface TripRow {
  boarded_names: string[] | null;
}

function compactName(value: string): string {
  return normalizeCarpoolName(value).replace(/\s+/g, "").toLowerCase();
}

function phoneKey(value: string): string {
  return normalizeSongcampPhone(value) ?? value.replace(/\D/g, "");
}

/**
 * 송캠프 신청서에서 카풀을 '이용해요'로 답한 사람 중, 아직 좌석을 예약하지
 * 않았고 이미 탑승 확정된 이름도 아닌 사람만 문자 발송 대상으로 내보낸다.
 */
export async function GET() {
  const ctx = await requireActiveAdmin();
  if ("error" in ctx) {
    return NextResponse.json({ error: ctx.error }, { status: 403 });
  }

  const { supabase, user } = ctx;
  const [applicationResult, bookingResult, tripResult] = await Promise.all([
    supabase
      .from("songcamp_applications")
      .select("id, locale, name, phone, carpool, created_at")
      .eq("carpool", "yes")
      .order("created_at", { ascending: true }),
    supabase
      .from("carpool_bookings")
      .select("phone")
      .eq("event_key", SONGCAMP_CARPOOL_EVENT_KEY),
    supabase
      .from("carpool_trips")
      .select("boarded_names")
      .eq("event_key", SONGCAMP_CARPOOL_EVENT_KEY),
  ]);

  if (applicationResult.error) {
    console.error(
      "songcamp carpool notice export: applications query failed",
      applicationResult.error.message,
    );
    return NextResponse.json({ error: "신청 데이터를 불러오지 못했습니다." }, { status: 500 });
  }
  if (bookingResult.error) {
    console.error(
      "songcamp carpool notice export: bookings query failed",
      bookingResult.error.message,
    );
    return NextResponse.json({ error: "카풀 예약을 불러오지 못했습니다." }, { status: 500 });
  }
  if (tripResult.error) {
    console.error("songcamp carpool notice export: trips query failed", tripResult.error.message);
    return NextResponse.json({ error: "카풀 운행 정보를 불러오지 못했습니다." }, { status: 500 });
  }

  const applications = (applicationResult.data ?? []) as ApplicationRow[];
  const bookedPhones = new Set(
    ((bookingResult.data ?? []) as BookingRow[]).map((row) => phoneKey(row.phone)),
  );
  const boardedNames = new Set(
    ((tripResult.data ?? []) as TripRow[]).flatMap((trip) =>
      (trip.boarded_names ?? []).map((name) => compactName(name)),
    ),
  );

  let excludedBooked = 0;
  let excludedBoarded = 0;
  const recipients = applications.filter((row) => {
    if (bookedPhones.has(phoneKey(row.phone))) {
      excludedBooked += 1;
      return false;
    }
    if (boardedNames.has(compactName(row.name))) {
      excludedBoarded += 1;
      return false;
    }
    return true;
  });

  const csvRows = recipients.map((row) =>
    toCsvRow([
      String(row.id),
      row.name,
      formatSongcampPhone(row.phone),
      row.locale === "en" ? "English" : "한국어",
      optionLabel(CARPOOL_OPTIONS, row.carpool, "ko"),
      row.created_at,
    ]),
  );

  const csv = "\uFEFF" + [toCsvRow(CSV_HEADERS), ...csvRows].join("\r\n");
  const filenameDate = kstDateKey(new Date().toISOString());

  const audited = await logAudit(supabase, "songcamp_applications", 0, "bulk_update", {
    entityKey: "carpool_notice_csv_export",
    payload: {
      event: SONGCAMP_CARPOOL_EVENT_KEY,
      exportedCount: recipients.length,
      excludedBookedCount: excludedBooked,
      excludedBoardedCount: excludedBoarded,
      exportedBy: user.email,
    },
  });
  if (!audited) {
    return NextResponse.json({ error: "감사 기록에 실패해 내보내기를 중단했습니다." }, { status: 500 });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="songcamp-carpool-notice-${filenameDate}.csv"`,
      "Cache-Control": "no-store, private",
      "X-Retention-End": SONGCAMP_DATA_RETENTION_END,
    },
  });
}
