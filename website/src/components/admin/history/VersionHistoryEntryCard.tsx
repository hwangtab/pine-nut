import type { HistoryAuditEntry } from "@/lib/data/audit";

export function VersionHistoryEntryCard({
  entry,
  isPending,
  handleRestore,
}: {
  entry: HistoryAuditEntry;
  isPending: boolean;
  handleRestore: (entry: HistoryAuditEntry) => void;
}) {
  return (
    <div className="rounded-3xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        {/* min-w-0: md 이상에서 flex-row가 되면 이 칼럼이 flex 자식이 된다.
            감사 로그 요약에는 게시글 제목(최대 200자)이 그대로 들어오므로 공백 없는
            제목이면 카드를 밀어낸다 — 900px 컨테이너에서 scrollWidth 3142px 실측. */}
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--color-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-admin-muted)]">
              {entry.table_name}
            </span>
            <span className="rounded-full bg-[var(--color-forest)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-forest)]">
              {entry.action}
            </span>
          </div>
          <h2 className="text-lg font-bold text-[var(--color-admin-text)]">
            {entry.summary}
          </h2>
          <div className="text-sm text-[var(--color-admin-muted)]">
            {entry.user_email} ·{" "}
            {new Intl.DateTimeFormat("ko-KR", {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(new Date(entry.created_at))}
          </div>
          {entry.entity_key && (
            <div className="text-sm font-mono text-[var(--color-admin-muted)]">
              {entry.entity_key}
            </div>
          )}
        </div>

        {entry.canRestore && (
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleRestore(entry)}
            className="rounded-xl bg-[var(--color-forest)] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-light)] disabled:opacity-40"
          >
            {isPending ? "복원 중..." : "이 버전 복원"}
          </button>
        )}
      </div>
    </div>
  );
}
