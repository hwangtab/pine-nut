import {
  CARPOOL_OPTIONS,
  INTEREST_OPTIONS,
  LODGING_OPTIONS,
  PARTICIPATION_TYPE_OPTIONS,
  ROLE_OPTIONS,
  SCHEDULE_OPTIONS,
  SONGCAMP_DATA_RETENTION_END,
  formatSongcampPhone,
  optionLabel,
  optionLabels,
} from "@/lib/songcamp";
import { getAdminContext } from "@/lib/actions/auth";
import SongcampDeleteButton from "./SongcampDeleteButton";

export const dynamic = "force-dynamic";

interface ApplicationRow {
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
  created_at: string;
}

function formatDateTime(value: string): string {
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

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-2 text-[15px] sm:grid-cols-[8.5rem_minmax(0,1fr)]">
      <dt className="font-semibold text-[var(--color-admin-muted)]">{label}</dt>
      <dd className="min-w-0 break-keep text-[var(--color-admin-text)]">{children}</dd>
    </div>
  );
}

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
        {rows.length > 0 && (
          <a
            href="/api/admin/songcamp/export"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-forest)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-light)]"
          >
            CSV 내보내기
          </a>
        )}
      </div>

      <div className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-4 text-sm leading-relaxed text-[var(--color-admin-muted)]">
        심사·선발이 없으므로 신청은 모두 참가 확정입니다. 상태를 따로 바꿀 필요가 없습니다.
        이름·연락처·이메일은 캠프 준비와 연락에만 쓰고, <b>{SONGCAMP_DATA_RETENTION_END}</b> 이후
        남은 신청 정보는 모두 삭제해주세요.
      </div>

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

      <div className="space-y-5">
        {rows.map((row) => (
          <section
            key={row.id}
            className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-admin-border)] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold text-[var(--color-admin-text)]">{row.name}</h2>
                  <span className="rounded-full bg-[var(--color-bg-moss)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-forest)]">
                    {row.locale === "en" ? "English" : "한국어"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-admin-muted)]">
                  신청 {formatDateTime(row.created_at)}
                </p>
              </div>
              <SongcampDeleteButton id={row.id} name={row.name} />
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              <a href={`tel:${row.phone}`} className="font-semibold text-[var(--color-sky)]">
                {formatSongcampPhone(row.phone)}
              </a>
              <a href={`mailto:${row.email}`} className="break-all font-semibold text-[var(--color-sky)]">
                {row.email}
              </a>
            </div>

            <dl className="mt-4 space-y-2.5">
              <Detail label="역할">{optionLabels(ROLE_OPTIONS, row.roles ?? [], "ko")}</Detail>
              <Detail label="참여 방식">{optionLabel(PARTICIPATION_TYPE_OPTIONS, row.participation_type, "ko")}</Detail>
              <Detail label="참여 일정">
                {optionLabel(SCHEDULE_OPTIONS, row.schedule, "ko")}
                {row.partial_schedule ? ` — ${row.partial_schedule}` : ""}
              </Detail>
              <Detail label="서울 카풀">{optionLabel(CARPOOL_OPTIONS, row.carpool, "ko")}</Detail>
              <Detail label="숙박">{optionLabel(LODGING_OPTIONS, row.lodging, "ko")}</Detail>
              <Detail label="가져올 곡">
                {row.existing_song_url ? (
                  <a
                    href={row.existing_song_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[var(--color-sky)] underline"
                  >
                    {row.existing_song_url}
                  </a>
                ) : (
                  "없음"
                )}
              </Detail>
              <Detail label="악기·장비">{row.instruments || "없음"}</Detail>
              <Detail label="하고 싶은 일">
                {(row.interests ?? []).length > 0
                  ? optionLabels(INTEREST_OPTIONS, row.interests, "ko")
                  : "미선택"}
              </Detail>
              <Detail label="소개">
                {row.intro ? (
                  <span className="whitespace-pre-line">{row.intro}</span>
                ) : (
                  "없음"
                )}
              </Detail>
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
