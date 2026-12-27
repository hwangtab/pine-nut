"use client";

import { useState, useTransition } from "react";
import { deleteSongcampApplicationAction } from "@/lib/actions/songcamp";

export default function SongcampDeleteButton({ id, name }: { id: number; name: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    if (!confirm(`${name}님의 송캠프 신청을 삭제할까요?\n삭제한 정보는 되돌릴 수 없습니다.`)) return;
    startTransition(async () => {
      const res = await deleteSongcampApplicationAction(id);
      if (res.error) setError(res.error);
    });
  }

  return (
    <span className="flex shrink-0 flex-wrap items-center justify-end gap-2">
      {error && <span className="text-sm text-[var(--color-danger)]">{error}</span>}
      <button
        type="button"
        onClick={handleDelete}
        disabled={pending}
        className="rounded-lg bg-[var(--color-danger-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--color-danger)] hover:opacity-80 disabled:opacity-50"
      >
        {pending ? "삭제 중…" : "삭제"}
      </button>
    </span>
  );
}
