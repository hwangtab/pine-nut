import { getAdminContext } from "@/lib/actions/auth";
import { SONGCAMP_DATA_RETENTION_END } from "@/lib/songcamp";
import SongcampApplicationsBoard, {
  type ApplicationRow,
} from "./SongcampApplicationsBoard";
import SongcampCarpoolNoticeBox from "./SongcampCarpoolNoticeBox";

export const dynamic = "force-dynamic";

export default async function AdminSongcampPage() {
  const { supabase } = await getAdminContext();
  const { data, error } = await supabase
    .from("songcamp_applications")
    .select(
      "id, locale, name, phone, email, roles, participation_type, schedule, partial_schedule, carpool, lodging, existing_song_url, instruments, interests, intro, created_at",
    )
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as ApplicationRow[];
  const koreanCount = rows.filter((row) => row.locale !== "en").length;
  const englishCount = rows.length - koreanCount;

  return (
    <div className="mx-auto max-w-5xl p-6 md:p-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-admin-text)]">송캠프 신청</h1>
          <p className="mt-1 text-[var(--color-admin-muted)]">
            신청 {rows.length}명 (한국어 {koreanCount} · English {englishCount}) ·{" "}
            <a href="/songcamp" target="_blank" className="underline">
              한국어 페이지
            </a>{" "}
            ·{" "}
            <a href="/en/songcamp" target="_blank" className="underline">
              English page
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/admin/songcamp/carpool"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-2.5 text-sm font-bold text-[var(--color-admin-text)] transition-colors hover:border-[var(--color-forest)]/50"
          >
            카풀 명단
          </a>
          {rows.length > 0 && (
            <>
              <a
                href="/api/admin/songcamp/carpool-notice/export"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-2.5 text-sm font-bold text-[var(--color-admin-text)] transition-colors hover:border-[var(--color-forest)]/50"
              >
                카풀 안내 문자 CSV
              </a>
              <a
                href="/api/admin/songcamp/export"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-forest)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-light)]"
              >
                전체 CSV 내보내기
              </a>
            </>
          )}
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-4 text-sm leading-relaxed text-[var(--color-admin-muted)]">
        심사·선발이 없으므로 신청은 모두 참가 확정입니다. 상태를 따로 바꿀 필요가 없습니다.
        이름·연락처·이메일은 캠프 준비와 연락에만 쓰고, <b>{SONGCAMP_DATA_RETENTION_END}</b> 이후
        남은 신청 정보는 모두 삭제해주세요.
      </div>

      <SongcampCarpoolNoticeBox />

      {error && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
          신청 명단을 불러오지 못했습니다: {error.message}
        </div>
      )}

      {!error && rows.length === 0 && (
        <div className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-6 py-12 text-center text-[var(--color-admin-muted)]">
          아직 신청자가 없습니다.
        </div>
      )}

      {!error && rows.length > 0 && <SongcampApplicationsBoard rows={rows} />}
    </div>
  );
}
