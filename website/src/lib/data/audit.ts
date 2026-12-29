import { createSupabaseServerClient } from "@/lib/supabase-server";

export interface AuditEntry {
  id: number;
  table_name: string;
  record_id: number;
  action: "create" | "update" | "delete" | "restore" | "bulk_update";
  user_email: string;
  created_at: string;
  entity_key?: string | null;
  payload?: Record<string, unknown> | null;
}

/**
 * 히스토리 목록용 경량 항목. payload(before/after 전체 행 — 뉴스 본문·CMS 값 등)를
 * 브라우저로 보내지 않고, 목록에 필요한 요약 문구와 복원 가능 여부만 서버에서
 * 계산해 싣는다. 복원할 payload는 버튼 클릭 시 서버 액션이 audit_log에서 직접 읽는다.
 */
export interface HistoryAuditEntry extends Omit<AuditEntry, "payload"> {
  summary: string;
  canRestore: boolean;
}

export async function getAuditEntries(
  limit = 100,
  tableName?: string,
): Promise<AuditEntry[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  let query = supabase.from("audit_log").select("*");
  if (tableName) query = query.eq("table_name", tableName);

  const { data, error } = await query
    .order("created_at", { ascending: false })
    // created_at이 같은 행이 생길 수 있다(같은 저장의 여러 기록). id로 순서를 확정한다.
    .order("id", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data as AuditEntry[];
}

/** 히스토리 화면에서 복원 대상이 되는 테이블들. */
export const RESTORABLE_AUDIT_TABLES = [
  "page_content",
  "news",
  "timeline_events",
] as const;

function payloadCount(value: unknown): number {
  if (Array.isArray(value)) return value.length;
  return value ? 1 : 0;
}

function payloadTitle(value: unknown): string | null {
  return typeof value === "object" && value && "title" in value
    ? (value.title as string)
    : null;
}

function summarizeEntry(entry: AuditEntry): string {
  const before = payloadCount(entry.payload?.before);
  const after = payloadCount(entry.payload?.after);

  if (entry.table_name === "page_content") {
    if (entry.action === "bulk_update") {
      return `${after}개 편집 항목 저장`;
    }
    if (entry.action === "delete") {
      return `${before}개 편집 항목 기본값 복원`;
    }
  }

  const label =
    entry.table_name === "news"
      ? payloadTitle(entry.payload?.after) ?? payloadTitle(entry.payload?.before) ?? "소식 항목"
      : entry.table_name === "timeline_events"
        ? payloadTitle(entry.payload?.after) ??
          payloadTitle(entry.payload?.before) ??
          "타임라인 항목"
        : null;

  return label ? `${label} · ${entry.action}` : `${entry.table_name} ${entry.action}`;
}

function canRestoreEntry(entry: AuditEntry): boolean {
  if (!(RESTORABLE_AUDIT_TABLES as readonly string[]).includes(entry.table_name)) {
    return false;
  }
  const before = entry.payload?.before;
  // 빈 배열도 truthy다. 그대로 두면 "최초 편집" 기록에 복원 버튼이 뜨고,
  // 누르면 되돌릴 이전 값이 없어 항상 실패한다.
  // 단, page_content는 after만 있어도 "새로 생긴 override 삭제"로 복원할 수 있다.
  if (Array.isArray(before)) {
    return before.length > 0 || (entry.table_name === "page_content" && Boolean(entry.payload?.after));
  }
  return Boolean(before);
}

function toHistoryEntry(entry: AuditEntry): HistoryAuditEntry {
  const { payload, ...rest } = entry;
  return {
    ...rest,
    summary: summarizeEntry({ ...rest, payload }),
    canRestore: canRestoreEntry({ ...rest, payload }),
  };
}

/**
 * 전체 최신 N건만 읽으면, 기록이 많은 page_content가 나머지를 밀어내
 * 소식·타임라인의 복원 지점이 화면에서 조용히 사라진다.
 * 테이블별로 각각 최신 N건을 읽어 합친다.
 */
export async function getAuditEntriesForHistory(
  perTable = 100,
  overallLimit = 150,
): Promise<HistoryAuditEntry[]> {
  const [overall, ...perTableResults] = await Promise.all([
    getAuditEntries(overallLimit),
    ...RESTORABLE_AUDIT_TABLES.map((table) => getAuditEntries(perTable, table)),
  ]);

  const byId = new Map<number, AuditEntry>();
  for (const entry of [...overall, ...perTableResults.flat()]) {
    byId.set(entry.id, entry);
  }

  return [...byId.values()]
    .sort((a, b) => {
      const diff = b.created_at.localeCompare(a.created_at);
      return diff !== 0 ? diff : b.id - a.id;
    })
    .map(toHistoryEntry);
}
