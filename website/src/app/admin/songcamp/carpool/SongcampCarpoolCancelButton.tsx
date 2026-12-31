"use client";

import { useState, useTransition } from "react";
import { deleteSongcampCarpoolBookingAction } from "@/lib/actions/songcamp-carpool";

export default function SongcampCarpoolCancelButton({
  id,
  name,
  tripName,
}: {
  id: number;
  name: string;
  tripName: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleCancel() {
    if (!confirm(`${name}님의 ${tripName} 좌석 신청을 취소할까요?\n그 자리는 다시 빈자리가 됩니다.`)) return;
    startTransition(async () => {
      const res = await deleteSongcampCarpoolBookingAction(id);
      if (res.error) setError(res.error);
    });
  }

  return (
    <span className="flex shrink-0 flex-wrap items-center justify-end gap-2">
      {error && <span className="text-sm text-[var(--color-danger)]">{error}</span>}
      <button
        type="button"
        onClick={handleCancel}
        disabled={pending}
        className="rounded-lg bg-[var(--color-danger-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--color-danger)] hover:opacity-80 disabled:opacity-50"
      >
        {pending ? "취소 중…" : "취소"}
      </button>
    </span>
  );
}
