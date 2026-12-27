import { NextResponse } from "next/server";
import { logAudit } from "@/lib/actions/audit";
import { requireActiveAdmin } from "@/lib/actions/auth";
import { kstDateKey } from "@/lib/data/signatures";
import { toCsvRow } from "@/lib/csv";
import {
  CARPOOL_OPTIONS,
  LODGING_OPTIONS,
  PARTICIPATION_TYPE_OPTIONS,
  SCHEDULE_OPTIONS,
  formatSongcampPhone,
  optionLabel,
  optionLabels,
  ROLE_OPTIONS,
  INTEREST_OPTIONS,
} from "@/lib/songcamp";

// src/proxy.ts의 매처 밖에 있는 /api/admin/* 라우트다. requireActiveAdmin()이 유일한 방어선.
export const dynamic = "force-dynamic";

const CSV_HEADERS = [
  "id",
  "언어",
  "이름",
  "연락처",
  "이메일",
  "역할",
  "참여방식",
  "일정",
  "일부 참여 시간",
  "카풀",
  "숙박",
  "가져온 곡",
  "악기·장비",
  "함께하고 싶은 작업",
  "소개",
  "동의일시",
  "신청일시",
];

interface ExportRow {
  id: number;
  locale: "ko" | "en";
  name: string;
  phone: string;
  email: string;
  roles: string[];
  participation_type: string;
  schedule: string;
  partial_schedule: string | null;
  carpool: string;
  lodging: string;
  existing_song_url: string | null;
  instruments: string | null;
  interests: string[];
  intro: string | null;
  consent_at: string;
  created_at: string;
}

export async function GET() {
  const ctx = await requireActiveAdmin();
  if ("error" in ctx) {
    return NextResponse.json({ error: ctx.error }, { status: 403 });
  }

  const { supabase, user } = ctx;
  const { data, error } = await supabase
    .from("songcamp_applications")
    .select(
      "id, locale, name, phone, email, roles, participation_type, schedule, partial_schedule, carpool, lodging, existing_song_url, instruments, interests, intro, consent_at, created_at",
    )
    .order("created_at", { ascending: true });

  if (error) {
    console.error("songcamp export: query failed", error.message);
    return NextResponse.json({ error: "신청 데이터를 불러오지 못했습니다." }, { status: 500 });
  }

  const rows = (data ?? []) as ExportRow[];
  const csvRows = rows.map((row) =>
    toCsvRow([
      String(row.id),
      row.locale === "en" ? "English" : "한국어",
      row.name,
      formatSongcampPhone(row.phone),
      row.email,
      optionLabels(ROLE_OPTIONS, row.roles ?? [], "ko"),
      optionLabel(PARTICIPATION_TYPE_OPTIONS, row.participation_type, "ko"),
      optionLabel(SCHEDULE_OPTIONS, row.schedule, "ko"),
      row.partial_schedule,
      optionLabel(CARPOOL_OPTIONS, row.carpool, "ko"),
      optionLabel(LODGING_OPTIONS, row.lodging, "ko"),
      row.existing_song_url,
      row.instruments,
      optionLabels(INTEREST_OPTIONS, row.interests ?? [], "ko"),
      row.intro,
      row.consent_at,
      row.created_at,
    ]),
  );

  const csv = "\uFEFF" + [toCsvRow(CSV_HEADERS), ...csvRows].join("\r\n");
  const filenameDate = kstDateKey(new Date().toISOString());

  // 신청자 전원의 연락처가 담긴 응답이다 — 어떤 캐시에도 남기지 않는다.
  const audited = await logAudit(supabase, "songcamp_applications", 0, "bulk_update", {
    entityKey: "csv_export",
    payload: { exportedCount: rows.length, exportedBy: user.email },
  });
  if (!audited) {
    return NextResponse.json({ error: "감사 기록에 실패해 내보내기를 중단했습니다." }, { status: 500 });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="songcamp-applications-${filenameDate}.csv"`,
      "Cache-Control": "no-store, private",
    },
  });
}
