import { getAdminContext } from "@/lib/actions/auth";
import {
  NAMUDA_DATA_RETENTION_END,
  NAMUDA_EN_PATH,
  NAMUDA_KO_PATH,
  NAMUDA_SERIES_KEY,
} from "@/lib/namuda";
import PerformanceAdminBoard, {
  type AdminApplication,
  type AdminOccurrence,
} from "./PerformanceAdminBoard";

export const dynamic = "force-dynamic";

interface OccurrenceRow {
  id: number;
  starts_at: string;
  venue_name: string;
  venue_address: string | null;
  capacity: number;
  application_closes_at: string;
  lineup_published: boolean;
  active: boolean;
  notes: string | null;
}

interface ApplicationRow {
  id: number;
  occurrence_id: number;
  locale: "ko" | "en";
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
  status: "submitted" | "confirmed" | "waitlisted" | "declined";
  slot_label: string | null;
  created_at: string;
}

export default async function AdminPerformancesPage() {
  const { supabase } = await getAdminContext();

  const { data: occurrenceData, error: occurrenceError } = await supabase
    .from("performance_occurrences")
    .select(
      "id, starts_at, venue_name, venue_address, capacity, application_closes_at, lineup_published, active, notes",
    )
    .eq("series_key", NAMUDA_SERIES_KEY)
    .order("starts_at", { ascending: true });

  const { data: applicationData, error: applicationError } = await supabase
    .from("performance_applications")
    .select(
      "id, occurrence_id, locale, team_name, contact_name, phone, email, genre, member_count, meal_count, links, intro, needs, status, slot_label, created_at",
    )
    .order("created_at", { ascending: true });

  const occurrenceRows = (occurrenceData ?? []) as OccurrenceRow[];
  const occurrenceIds = new Set(occurrenceRows.map((row) => row.id));
  const applicationRows = ((applicationData ?? []) as ApplicationRow[]).filter((row) =>
    occurrenceIds.has(row.occurrence_id),
  );

  const occurrences: AdminOccurrence[] = occurrenceRows.map((row) => ({
    id: row.id,
    startsAt: row.starts_at,
    venueName: row.venue_name,
    venueAddress: row.venue_address,
    capacity: row.capacity,
    applicationClosesAt: row.application_closes_at,
    lineupPublished: row.lineup_published,
    active: row.active,
    notes: row.notes,
  }));
  const applications: AdminApplication[] = applicationRows.map((row) => ({
    id: row.id,
    occurrenceId: row.occurrence_id,
    locale: row.locale,
    teamName: row.team_name,
    contactName: row.contact_name,
    phone: row.phone,
    email: row.email,
    genre: row.genre,
    memberCount: row.member_count,
    mealCount: row.meal_count,
    links: row.links,
    intro: row.intro,
    needs: row.needs,
    status: row.status,
    slotLabel: row.slot_label,
    createdAt: row.created_at,
  }));

  const error = occurrenceError ?? applicationError;

  return (
    <div className="mx-auto max-w-5xl p-6 md:p-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-admin-text)]">우리가 나무다 공연 신청</h1>
          <p className="mt-1 text-[var(--color-admin-muted)]">
            회차 {occurrences.length}개 · 신청 {applications.length}팀 ·{" "}
            <a href={NAMUDA_KO_PATH} target="_blank" className="underline">
              한국어 페이지
            </a>{" "}
            ·{" "}
            <a href={NAMUDA_EN_PATH} target="_blank" className="underline">
              English page
            </a>
          </p>
        </div>
        {applications.length > 0 && (
          <a
            href="/api/admin/performances/export"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-forest)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-light)]"
          >
            CSV 내보내기
          </a>
        )}
      </div>

      <div className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-4 text-sm leading-relaxed text-[var(--color-admin-muted)]">
        회차마다 출연 정원은 5팀입니다. 신청을 검토해 <b>확정</b>으로 바꾸면 정원 안에서 라인업에 올릴 수 있고,
        회차의 <b>확정 라인업 공개하기</b>를 누르면 공개 페이지에 확정 팀과 공연 시간 메모가 표시됩니다.
        신청자 정보는 <b>{NAMUDA_DATA_RETENTION_END}</b> 이후 파기해주세요.
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
          공연 신청을 불러오지 못했습니다: {error.message}
        </div>
      )}

      {!error && occurrences.length === 0 && (
        <div className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-6 py-12 text-center text-[var(--color-admin-muted)]">
          등록된 토요일 회차가 없습니다.
        </div>
      )}

      {!error && occurrences.length > 0 && (
        <PerformanceAdminBoard occurrences={occurrences} applications={applications} />
      )}
    </div>
  );
}
