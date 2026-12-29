import type { HistoryAuditEntry } from "@/lib/data/audit";

export type VersionHistoryFilter = "all" | "page_content" | "news" | "timeline_events";

export interface VersionHistoryManagerProps {
  entries: HistoryAuditEntry[];
}

export interface VersionHistoryState {
  filter: VersionHistoryFilter;
  setFilter: (filter: VersionHistoryFilter) => void;
  filteredEntries: HistoryAuditEntry[];
  message: string | null;
  error: string | null;
  isPending: boolean;
  handleRestore: (entry: HistoryAuditEntry) => void;
}
