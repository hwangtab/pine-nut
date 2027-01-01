"use client";

import { useMemo, useState, useTransition } from "react";
import {
  setPerformanceLineupPublishedAction,
  updatePerformanceApplicationStatusAction,
} from "@/lib/actions/performances";
import {
  PERFORMANCE_STATUS_OPTIONS,
  genreLabel,
  type PerformanceStatus,
} from "@/lib/namuda";

export interface AdminOccurrence {
  id: number;
  startsAt: string;
  venueName: string;
  venueAddress: string | null;
  capacity: number;
  applicationClosesAt: string;
  lineupPublished: boolean;
  active: boolean;
  notes: string | null;
}

export interface AdminApplication {
  id: number;
  occurrenceId: number;
  locale: "ko" | "en";
  teamName: string;
  contactName: string;
  phone: string;
  email: string | null;
  genre: string;
  memberCount: number;
  mealCount: number;
  links: string | null;
  intro: string;
  needs: string | null;
  status: PerformanceStatus;
  slotLabel: string | null;
  createdAt: string;
}

type FilterValue = "all" | string | number;

function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function FilterPill({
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

function statusBadgeClass(status: PerformanceStatus): string {
  switch (status) {
    case "confirmed":
      return "bg-[var(--color-forest)] text-white";
    case "waitlisted":
      return "bg-amber-100 text-amber-900";
    case "declined":
      return "bg-[var(--color-danger-bg)] text-[var(--color-danger)]";
    default:
      return "bg-[var(--color-bg-moss)] text-[var(--color-forest)]";
  }
}

function ApplicationCard({ application }: { application: AdminApplication }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [slotLabel, setSlotLabel] = useState(application.slotLabel ?? "");
  const currentLabel =
    PERFORMANCE_STATUS_OPTIONS.find((option) => option.value === application.status)?.label ??
    application.status;

  function changeStatus(status: PerformanceStatus) {
    if (pending || status === application.status) return;
    setError(null);
    const labelForSave = status === "confirmed" ? slotLabel : "";
    if (status !== "confirmed" && slotLabel) setSlotLabel("");
    startTransition(async () => {
      const res = await updatePerformanceApplicationStatusAction({
        id: application.id,
        status,
        slotLabel: labelForSave,
      });
      if (res.error) setError(res.error);
    });
  }

  return (
    <li className="rounded-xl border border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] p-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-admin-border)] pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[17px] font-bold text-[var(--color-admin-text)]">
              {application.teamName}
            </h3>
            <span className="rounded-full bg-[var(--color-bg-moss)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-forest)]">
              {application.locale === "en" ? "English" : "한국어"}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${statusBadgeClass(application.status)}`}
            >
              {currentLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-[var(--color-admin-muted)]">
            신청 {formatDateTime(application.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {PERFORMANCE_STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              disabled={pending || option.value === application.status}
              onClick={() => changeStatus(option.value)}
              className={`rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors disabled:cursor-default ${
                option.value === application.status
                  ? "bg-[var(--color-forest)] text-white"
                  : option.value === "confirmed"
                    ? "bg-[var(--color-bg-moss)] text-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-white"
                    : "border border-[var(--color-admin-border)] bg-white text-[var(--color-admin-text)] hover:border-[var(--color-forest)]/50 disabled:opacity-50"
              }`}
            >
              {option.value === "confirmed" ? "확정" : option.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-[var(--color-danger-bg)] px-3 py-2 text-sm font-semibold text-[var(--color-danger)]">
          {error}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
        <a href={`tel:${application.phone}`} className="font-semibold text-[var(--color-sky)]">
          {application.contactName} · {application.phone}
        </a>
        {application.email && (
          <a href={`mailto:${application.email}`} className="break-all font-semibold text-[var(--color-sky)]">
            {application.email}
          </a>
        )}
      </div>

      <dl className="mt-3 space-y-1.5 text-[15px]">
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
          <dt className="font-semibold text-[var(--color-admin-muted)]">공연 종류</dt>
          <dd className="break-keep text-[var(--color-admin-text)]">
            {genreLabel(application.genre, "ko")}
          </dd>
        </div>
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
          <dt className="font-semibold text-[var(--color-admin-muted)]">팀 인원 · 식사</dt>
          <dd className="text-[var(--color-admin-text)]">
            {application.memberCount}명 · 식사 {application.mealCount}명
          </dd>
        </div>
        {application.links && (
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
            <dt className="font-semibold text-[var(--color-admin-muted)]">링크</dt>
            <dd className="break-all text-[var(--color-admin-text)]">{application.links}</dd>
          </div>
        )}
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
          <dt className="font-semibold text-[var(--color-admin-muted)]">소개·공연 계획</dt>
          <dd className="whitespace-pre-line break-keep text-[var(--color-admin-text)]">
            {application.intro}
          </dd>
        </div>
        {application.needs && (
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
            <dt className="font-semibold text-[var(--color-admin-muted)]">무대·장비 요청</dt>
            <dd className="whitespace-pre-line break-keep text-[var(--color-admin-text)]">
              {application.needs}
            </dd>
          </div>
        )}
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2">
          <dt className="font-semibold text-[var(--color-admin-muted)]">공연 시간 메모</dt>
          <dd>
            <input
              value={slotLabel}
              onChange={(event) => setSlotLabel(event.target.value)}
              maxLength={40}
              placeholder="예: 오후 1:00 (확정 저장 시 반영)"
              disabled={pending}
              className="min-h-[40px] w-full max-w-sm rounded-lg border border-[var(--color-admin-border)] bg-white px-3 py-1.5 text-[15px] text-[var(--color-admin-text)]"
            />
          </dd>
        </div>
      </dl>
    </li>
  );
}

function OccurrenceSection({
  occurrence,
  applications,
  statusFilter,
}: {
  occurrence: AdminOccurrence;
  applications: AdminApplication[];
  statusFilter: FilterValue;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const confirmedCount = applications.filter((app) => app.status === "confirmed").length;
  const visible =
    statusFilter === "all"
      ? applications
      : applications.filter((app) => app.status === statusFilter);

  function toggleLineup() {
    if (pending) return;
    setError(null);
    startTransition(async () => {
      const res = await setPerformanceLineupPublishedAction({
        occurrenceId: occurrence.id,
        published: !occurrence.lineupPublished,
      });
      if (res.error) setError(res.error);
    });
  }

  return (
    <section className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-admin-border)] pb-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-admin-text)]">
            {formatDate(occurrence.startsAt)} · {occurrence.venueName}
          </h2>
          <p className="mt-1 text-sm text-[var(--color-admin-muted)]">
            신청 마감 {formatDateTime(occurrence.applicationClosesAt)} · 확정{" "}
            <b className="text-[var(--color-admin-text)]">
              {confirmedCount}/{occurrence.capacity}팀
            </b>{" "}
            · 신청 {applications.length}팀
            {occurrence.notes ? ` · ${occurrence.notes}` : ""}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              occurrence.lineupPublished
                ? "bg-[var(--color-forest)] text-white"
                : "bg-[var(--color-bg-moss)] text-[var(--color-forest)]"
            }`}
          >
            {occurrence.lineupPublished ? "라인업 공개 중" : "라인업 비공개"}
          </span>
          <button
            type="button"
            onClick={toggleLineup}
            disabled={pending}
            className="rounded-lg border border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--color-admin-text)] hover:border-[var(--color-forest)]/50 disabled:opacity-50"
          >
            {pending
              ? "변경 중…"
              : occurrence.lineupPublished
                ? "라인업 비공개로 전환"
                : "확정 라인업 공개하기"}
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-[var(--color-danger-bg)] px-3 py-2 text-sm font-semibold text-[var(--color-danger)]">
          {error}
        </p>
      )}

      {visible.length === 0 ? (
        <p className="mt-4 text-sm text-[var(--color-admin-muted)]">
          {applications.length === 0 ? "아직 신청한 팀이 없습니다." : "이 상태의 신청이 없습니다."}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {visible.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default function PerformanceAdminBoard({
  occurrences,
  applications,
}: {
  occurrences: AdminOccurrence[];
  applications: AdminApplication[];
}) {
  const [occurrenceFilter, setOccurrenceFilter] = useState<FilterValue>("all");
  const [statusFilter, setStatusFilter] = useState<FilterValue>("all");

  const occurrenceCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const occurrence of occurrences) counts[occurrence.id] = 0;
    for (const application of applications) {
      if (application.occurrenceId in counts) counts[application.occurrenceId] += 1;
    }
    return counts;
  }, [occurrences, applications]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: applications.length };
    for (const option of PERFORMANCE_STATUS_OPTIONS) counts[option.value] = 0;
    for (const application of applications) {
      counts[application.status] = (counts[application.status] ?? 0) + 1;
    }
    return counts;
  }, [applications]);

  const visibleOccurrences = useMemo(
    () =>
      occurrenceFilter === "all"
        ? occurrences
        : occurrences.filter((occurrence) => occurrence.id === occurrenceFilter),
    [occurrences, occurrenceFilter],
  );

  const hasFilter = occurrenceFilter !== "all" || statusFilter !== "all";
  const totalVisible = visibleOccurrences.reduce((sum, occurrence) => {
    const list = applications.filter((app) => app.occurrenceId === occurrence.id);
    const filtered =
      statusFilter === "all" ? list : list.filter((app) => app.status === statusFilter);
    return sum + filtered.length;
  }, 0);

  return (
    <>
      <section
        aria-label="공연 신청 필터"
        className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-[var(--color-admin-text)]">
            전체 {applications.length}팀 중{" "}
            <span className="text-[var(--color-forest)]">{totalVisible}팀</span>
          </p>
          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                setOccurrenceFilter("all");
                setStatusFilter("all");
              }}
              className="min-h-[36px] rounded-full border border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--color-admin-text)] hover:border-[var(--color-forest)]/50"
            >
              필터 초기화
            </button>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <p className="w-20 shrink-0 pt-1.5 text-sm font-bold text-[var(--color-admin-muted)]">회차</p>
            <div className="flex flex-wrap gap-1.5">
              <FilterPill active={occurrenceFilter === "all"} onClick={() => setOccurrenceFilter("all")}>
                전체 <span className="text-xs font-bold opacity-75">{applications.length}</span>
              </FilterPill>
              {occurrences.map((occurrence) => (
                <FilterPill
                  key={occurrence.id}
                  active={occurrenceFilter === occurrence.id}
                  onClick={() =>
                    setOccurrenceFilter(
                      occurrenceFilter === occurrence.id ? "all" : occurrence.id,
                    )
                  }
                >
                  {new Intl.DateTimeFormat("ko-KR", {
                    timeZone: "Asia/Seoul",
                    month: "numeric",
                    day: "numeric",
                  }).format(new Date(occurrence.startsAt))}
                  <span className="text-xs font-bold opacity-75">
                    {occurrenceCounts[occurrence.id] ?? 0}
                  </span>
                </FilterPill>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <p className="w-20 shrink-0 pt-1.5 text-sm font-bold text-[var(--color-admin-muted)]">상태</p>
            <div className="flex flex-wrap gap-1.5">
              <FilterPill active={statusFilter === "all"} onClick={() => setStatusFilter("all")}>
                전체 <span className="text-xs font-bold opacity-75">{statusCounts.all}</span>
              </FilterPill>
              {PERFORMANCE_STATUS_OPTIONS.map((option) => (
                <FilterPill
                  key={option.value}
                  active={statusFilter === option.value}
                  onClick={() =>
                    setStatusFilter(statusFilter === option.value ? "all" : option.value)
                  }
                >
                  {option.label}
                  <span className="text-xs font-bold opacity-75">
                    {statusCounts[option.value] ?? 0}
                  </span>
                </FilterPill>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-5">
        {visibleOccurrences.map((occurrence) => (
          <OccurrenceSection
            key={occurrence.id}
            occurrence={occurrence}
            applications={applications.filter((app) => app.occurrenceId === occurrence.id)}
            statusFilter={statusFilter}
          />
        ))}
      </div>
    </>
  );
}
