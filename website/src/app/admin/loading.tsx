export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-4xl p-6 md:p-10 animate-pulse" aria-busy="true" aria-label="불러오는 중">
      <div className="h-8 w-48 rounded-lg bg-[var(--color-admin-border)] mb-3" />
      <div className="h-5 w-64 rounded bg-[var(--color-admin-border)]/60 mb-8" />
      <div className="space-y-4">
        <div className="h-32 rounded-2xl bg-[var(--color-admin-surface)] border border-[var(--color-admin-border)]" />
        <div className="h-32 rounded-2xl bg-[var(--color-admin-surface)] border border-[var(--color-admin-border)]" />
        <div className="h-32 rounded-2xl bg-[var(--color-admin-surface)] border border-[var(--color-admin-border)]" />
      </div>
    </div>
  );
}
