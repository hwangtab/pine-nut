import { NextResponse } from "next/server";
import { logAudit } from "@/lib/actions/audit";
import { requireActiveAdmin } from "@/lib/actions/auth";
import { kstDateKey } from "@/lib/data/signatures";
import { toCsvRow } from "@/lib/csv";
import { formatCarpoolPhone } from "@/lib/carpool";
import {
  NAMUDA_DATA_RETENTION_END,
  NAMUDA_SERIES_KEY,
  PERFORMANCE_STATUS_OPTIONS,
  genreLabel,
} from "@/lib/namuda";

export const dynamic = "force-dynamic";

const CSV_HEADERS = [
  "id",
  "회차",
  "팀 이름",
  "대표자",
  "연락처",
  "이메일",
  "공연 종류",
  "팀 인원",
  "식사 인원",
  "링크",
  "소개·공연 계획",
  "무대·장비 요청",
  "상태",
  "공연 시간 메모",
  "신청일시",
];

interface OccurrenceRow {
  id: number;
  starts_at: string;
  venue_name: string;
}

interface ApplicationRow {
  id: number;
  occurrence_id: number;
  team_name: string;
  contact_name: string;
  phone: string;
  email: string | null;
  genre: string;
  member_count: number;
  meal_count: number;
  links: string | null;
  intro: string;
  needs: string | null;
  status: string;
  slot_label: string | null;
  created_at: string;
}

function formatKst(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export async function GET() {
  const ctx = await requireActiveAdmin();
  if ("error" in ctx) {
    return NextResponse.json({ error: ctx.error }, { status: 403 });
  }

  const { supabase, user } = ctx;
  const { data: occurrenceData, error: occurrenceError } = await supabase
    .from("performance_occurrences")
    .select("id, starts_at, venue_name")
    .eq("series_key", NAMUDA_SERIES_KEY);
  if (occurrenceError) {
    console.error("performances export: occurrences query failed", occurrenceError.message);
    return NextResponse.json({ error: "회차 정보를 불러오지 못했습니다." }, { status: 500 });
  }

  const { data: applicationData, error: applicationError } = await supabase
    .from("performance_applications")
    .select(
      "id, occurrence_id, team_name, contact_name, phone, email, genre, member_count, meal_count, links, intro, needs, status, slot_label, created_at",
    )
    .order("created_at", { ascending: true });
  if (applicationError) {
    console.error("performances export: applications query failed", applicationError.message);
    return NextResponse.json({ error: "신청 데이터를 불러오지 못했습니다." }, { status: 500 });
  }

  const occurrences = new Map(
    ((occurrenceData ?? []) as OccurrenceRow[]).map((row) => [row.id, row]),
  );
  const rows = ((applicationData ?? []) as ApplicationRow[]).filter((row) =>
    occurrences.has(row.occurrence_id),
  );
  const csvRows = rows.map((row) => {
    const occurrence = occurrences.get(row.occurrence_id);
    const statusLabel =
      PERFORMANCE_STATUS_OPTIONS.find((option) => option.value === row.status)?.label ?? row.status;
    return toCsvRow([
      String(row.id),
      occurrence ? `${formatKst(occurrence.starts_at)} · ${occurrence.venue_name}` : String(row.occurrence_id),
      row.team_name,
      row.contact_name,
      formatCarpoolPhone(row.phone),
      row.email,
      genreLabel(row.genre, "ko"),
      String(row.member_count),
      String(row.meal_count),
      row.links,
      row.intro,
      row.needs,
      statusLabel,
      row.slot_label,
      formatKst(row.created_at),
    ]);
  });

  const csv = "\uFEFF" + [toCsvRow(CSV_HEADERS), ...csvRows].join("\r\n");
  const filenameDate = kstDateKey(new Date().toISOString());

  const audited = await logAudit(supabase, "performance_applications", 0, "bulk_update", {
    entityKey: "csv_export",
    payload: { series: NAMUDA_SERIES_KEY, exportedCount: rows.length, exportedBy: user.email },
  });
  if (!audited) {
    return NextResponse.json({ error: "감사 기록에 실패해 내보내기를 중단했습니다." }, { status: 500 });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="namuda-applications-${filenameDate}.csv"`,
      "Cache-Control": "no-store, private",
      "X-Retention-End": NAMUDA_DATA_RETENTION_END,
    },
  });
}
