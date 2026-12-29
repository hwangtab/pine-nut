"use server";

import type { ActionState } from "@/lib/actions/state";
import { requireEditor } from "./auth";
import { restoreNewsVersionAction } from "./news";
import { restorePageContentVersionAction } from "./page-content";
import { restoreTimelineVersionAction } from "./timeline";

/**
 * 히스토리 목록에는 payload를 싣지 않으므로, 복원 시 서버에서 audit_log의
 * payload를 직접 읽어 해당 복원 액션에 넘긴다. 클라이언트가 임의 payload를
 * 보낼 필요가 없고 목록 RSC 페이로드에서 큰 JSON이 빠진다.
 */
export async function restoreAuditEntryAction(
  auditId: number,
): Promise<{ error: string | null }> {
  const gate = await requireEditor();
  if ("error" in gate) return { error: gate.error };

  if (!Number.isInteger(auditId) || auditId <= 0) {
    return { error: "복원할 기록이 올바르지 않습니다." };
  }

  const { data, error } = await gate.supabase
    .from("audit_log")
    .select("id, table_name, payload")
    .eq("id", auditId)
    .maybeSingle();

  if (error || !data) {
    return { error: "복원할 기록을 찾을 수 없습니다." };
  }

  const payload = (data.payload ?? null) as Record<string, unknown> | null;
  let result: ActionState | { error: string | null };

  switch (data.table_name) {
    case "page_content":
      result = await restorePageContentVersionAction(payload);
      break;
    case "news":
      result = await restoreNewsVersionAction(payload);
      break;
    case "timeline_events":
      result = await restoreTimelineVersionAction(payload);
      break;
    default:
      return { error: "복원할 수 없는 변경 내역입니다." };
  }

  return { error: result?.error ?? null };
}
