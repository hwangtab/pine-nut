"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { restoreAuditEntryAction } from "@/lib/actions/history";
import type { HistoryAuditEntry } from "@/lib/data/audit";
import type {
  VersionHistoryFilter,
  VersionHistoryManagerProps,
  VersionHistoryState,
} from "./types";

async function restoreEntry(entry: HistoryAuditEntry) {
  return restoreAuditEntryAction(entry.id);
}

export function useVersionHistoryManager({
  entries,
}: VersionHistoryManagerProps): VersionHistoryState {
  const router = useRouter();
  const [filter, setFilter] = useState<VersionHistoryFilter>("all");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredEntries = useMemo(
    () => (filter === "all" ? entries : entries.filter((entry) => entry.table_name === filter)),
    [entries, filter],
  );

  const handleRestore = (entry: HistoryAuditEntry) => {
    if (!window.confirm("이 버전의 이전 상태로 복원하시겠습니까?")) {
      return;
    }

    setError(null);
    setMessage(null);

    startTransition(async () => {
      const result = await restoreEntry(entry);

      if (result?.error) {
        setError(result.error);
        return;
      }

      setMessage("선택한 버전으로 복원했습니다.");
      router.refresh();
    });
  };

  return {
    filter,
    setFilter,
    filteredEntries,
    message,
    error,
    isPending,
    handleRestore,
  };
}
