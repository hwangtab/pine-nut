"use server";

import { revalidatePath } from "next/cache";
import { logAudit } from "@/lib/actions/audit";
import { requireEditor } from "@/lib/actions/auth";
import {
  NAMUDA_EN_PATH,
  NAMUDA_KO_PATH,
  PERFORMANCE_STATUS_OPTIONS,
  type PerformanceStatus,
} from "@/lib/namuda";

const VALID_STATUSES = new Set(PERFORMANCE_STATUS_OPTIONS.map((option) => option.value));

export async function updatePerformanceApplicationStatusAction(input: {
  id: number;
  status: PerformanceStatus;
  slotLabel?: string;
}): Promise<{ error?: string }> {
  const ctx = await requireEditor();
  if ("error" in ctx) return { error: ctx.error };

  const { id, status } = input;
  if (!Number.isInteger(id) || !VALID_STATUSES.has(status)) {
    return { error: "잘못된 요청입니다." };
  }
  const slotLabel = status === "confirmed" ? (input.slotLabel ?? "").trim().slice(0, 40) : "";

  const { data: application, error: appError } = await ctx.supabase
    .from("performance_applications")
    .select("id, occurrence_id, status, team_name")
    .eq("id", id)
    .maybeSingle();
  if (appError) {
    console.error("performances: application fetch failed", appError.message);
    return { error: "신청 정보를 불러오지 못했습니다." };
  }
  if (!application) return { error: "찾을 수 없는 신청입니다." };

  if (status === "confirmed") {
    const { data: occurrence, error: occurrenceError } = await ctx.supabase
      .from("performance_occurrences")
      .select("id, capacity")
      .eq("id", application.occurrence_id)
      .maybeSingle();
    if (occurrenceError || !occurrence) {
      return { error: "회차 정보를 불러오지 못했습니다." };
    }
    // 이 신청을 제외한 확정 팀 수가 정원에 닿았으면 더 확정할 수 없다.
    const { count, error: countError } = await ctx.supabase
      .from("performance_applications")
      .select("id", { count: "exact", head: true })
      .eq("occurrence_id", application.occurrence_id)
      .eq("status", "confirmed")
      .neq("id", id);
    if (countError) {
      console.error("performances: confirm count failed", countError.message);
      return { error: "확정 인원을 확인하지 못했습니다." };
    }
    if ((count ?? 0) >= occurrence.capacity) {
      return { error: `이 회차는 확정 정원(${occurrence.capacity}팀)이 가득 찼습니다.` };
    }
  }

  const { data: updated, error: updateError } = await ctx.supabase
    .from("performance_applications")
    .update({
      status,
      slot_label: slotLabel || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id");
  if (updateError) {
    console.error("performances: status update failed", updateError.message);
    return { error: "상태를 바꾸지 못했습니다." };
  }
  if (!updated || updated.length === 0) {
    return { error: "이미 삭제됐거나 찾을 수 없는 신청입니다." };
  }

  await logAudit(ctx.supabase, "performance_applications", id, "update", {
    payload: { status, occurrenceId: application.occurrence_id, slotLabel: slotLabel || null },
  });
  revalidatePath("/admin/performances");
  revalidatePath(NAMUDA_KO_PATH);
  revalidatePath(NAMUDA_EN_PATH);
  return {};
}

export async function setPerformanceLineupPublishedAction(input: {
  occurrenceId: number;
  published: boolean;
}): Promise<{ error?: string }> {
  const ctx = await requireEditor();
  if ("error" in ctx) return { error: ctx.error };

  const { occurrenceId, published } = input;
  if (!Number.isInteger(occurrenceId) || typeof published !== "boolean") {
    return { error: "잘못된 요청입니다." };
  }

  const { data: updated, error } = await ctx.supabase
    .from("performance_occurrences")
    .update({ lineup_published: published })
    .eq("id", occurrenceId)
    .select("id");
  if (error) {
    console.error("performances: lineup toggle failed", error.message);
    return { error: "라인업 공개 상태를 바꾸지 못했습니다." };
  }
  if (!updated || updated.length === 0) {
    return { error: "찾을 수 없는 회차입니다." };
  }

  await logAudit(ctx.supabase, "performance_occurrences", occurrenceId, "update", {
    payload: { lineupPublished: published },
  });
  revalidatePath("/admin/performances");
  revalidatePath(NAMUDA_KO_PATH);
  revalidatePath(NAMUDA_EN_PATH);
  return {};
}
