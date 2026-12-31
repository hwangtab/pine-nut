"use client";

import { useMemo, useState } from "react";
import SongcampDeleteButton from "@/app/admin/songcamp/SongcampDeleteButton";
import {
  CARPOOL_OPTIONS,
  INTEREST_OPTIONS,
  LODGING_OPTIONS,
  PARTICIPATION_TYPE_OPTIONS,
  ROLE_OPTIONS,
  SCHEDULE_OPTIONS,
  formatSongcampPhone,
  optionLabel,
  optionLabels,
  type SongcampOption,
} from "@/lib/songcamp";

export interface ApplicationRow {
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

type FilterValue = "all" | string;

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

const LOCALE_OPTIONS: SongcampOption[] = [
  { value: "ko", ko: "한국어", en: "한국어" },
  { value: "en", ko: "English", en: "English" },
];

function FilterRow({
  label,
  options,
  counts,
  totalCount,
  value,
  onChange,
}: {
  label: string;
  options: SongcampOption[];
  counts: Record<string, number>;
  totalCount: number;
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <p className="w-24 shrink-0 pt-1.5 text-sm font-bold text-[var(--color-admin-muted)]">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        <FilterButton active={value === "all"} onClick={() => onChange("all")}>
          전체 <CountBadge>{totalCount}</CountBadge>
        </FilterButton>
        {options.map((option) => (
          <FilterButton
            key={option.value}
            active={value === option.value}
            onClick={() => onChange(value === option.value ? "all" : option.value)}
          >
            {optionLabel([option], option.value, "ko")}{" "}
            <CountBadge>{counts[option.value] ?? 0}</CountBadge>
          </FilterButton>
        ))}
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${
        active
          ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-white"
          : "border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] text-[var(--color-admin-text)] hover:border-[var(--color-forest)]/50 hover:bg-[var(--color-bg-moss)]"
      }`}
    >
      {children}
    </button>
  );
}

function CountBadge({ children }: { children: React.ReactNode }) {
  return <span className="text-xs font-bold opacity-75">{children}</span>;
}

function countBy(
  rows: ApplicationRow[],
  values: SongcampOption[],
  pick: (row: ApplicationRow) => string | string[] | undefined,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const option of values) counts[option.value] = 0;
  for (const row of rows) {
    const picked = pick(row);
    const list = Array.isArray(picked) ? picked : picked ? [picked] : [];
    for (const value of list) {
      if (value in counts) counts[value] += 1;
    }
  }
  return counts;
}

export default function SongcampApplicationsBoard({ rows }: { rows: ApplicationRow[] }) {
  const [locale, setLocale] = useState<FilterValue>("all");
  const [schedule, setSchedule] = useState<FilterValue>("all");
  const [carpool, setCarpool] = useState<FilterValue>("all");
  const [lodging, setLodging] = useState<FilterValue>("all");
  const [role, setRole] = useState<FilterValue>("all");

  const counts = useMemo(
    () => ({
      locale: countBy(rows, LOCALE_OPTIONS, (row) => (row.locale === "en" ? "en" : "ko")),
      schedule: countBy(rows, SCHEDULE_OPTIONS, (row) => row.schedule),
      carpool: countBy(rows, CARPOOL_OPTIONS, (row) => row.carpool),
      lodging: countBy(rows, LODGING_OPTIONS, (row) => row.lodging),
      roles: countBy(rows, ROLE_OPTIONS, (row) => row.roles ?? []),
    }),
    [rows],
  );

  const hasFilter = [locale, schedule, carpool, lodging, role].some((value) => value !== "all");

  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        if (locale !== "all" && (row.locale === "en" ? "en" : "ko") !== locale) return false;
        if (schedule !== "all" && row.schedule !== schedule) return false;
        if (carpool !== "all" && row.carpool !== carpool) return false;
        if (lodging !== "all" && row.lodging !== lodging) return false;
        if (role !== "all" && !(row.roles ?? []).includes(role)) return false;
        return true;
      }),
    [rows, locale, schedule, carpool, lodging, role],
  );

  function resetFilters() {
    setLocale("all");
    setSchedule("all");
    setCarpool("all");
    setLodging("all");
    setRole("all");
  }

  return (
    <>
      <section
        aria-label="신청자 분류 필터"
        className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-[var(--color-admin-text)]">
            {hasFilter ? (
              <>
                전체 {rows.length}명 중 <span className="text-[var(--color-forest)]">{filtered.length}명</span>
              </>
            ) : (
              <>전체 {rows.length}명</>
            )}
          </p>
          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[36px] rounded-full border border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--color-admin-text)] hover:border-[var(--color-forest)]/50"
            >
              필터 초기화
            </button>
          )}
        </div>

        <div className="space-y-3">
          <FilterRow
            label="언어"
            options={LOCALE_OPTIONS}
            counts={counts.locale}
            totalCount={rows.length}
            value={locale}
            onChange={setLocale}
          />
          <FilterRow
            label="참여 일정"
            options={SCHEDULE_OPTIONS}
            counts={counts.schedule}
            totalCount={rows.length}
            value={schedule}
            onChange={setSchedule}
          />
          <FilterRow
            label="서울 카풀"
            options={CARPOOL_OPTIONS}
            counts={counts.carpool}
            totalCount={rows.length}
            value={carpool}
            onChange={setCarpool}
          />
          <FilterRow
            label="숙박"
            options={LODGING_OPTIONS}
            counts={counts.lodging}
            totalCount={rows.length}
            value={lodging}
            onChange={setLodging}
          />
          <FilterRow
            label="역할"
            options={ROLE_OPTIONS}
            counts={counts.roles}
            totalCount={rows.length}
            value={role}
            onChange={setRole}
          />
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-6 py-12 text-center text-[var(--color-admin-muted)]">
          조건에 맞는 신청자가 없습니다.
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((row) => (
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
                <Detail label="참여 방식">
                  {optionLabel(PARTICIPATION_TYPE_OPTIONS, row.participation_type, "ko")}
                </Detail>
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
                  {row.intro ? <span className="whitespace-pre-line">{row.intro}</span> : "없음"}
                </Detail>
              </dl>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
