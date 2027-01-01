"use server";

import { revalidatePath } from "next/cache";
import { logAudit } from "@/lib/actions/audit";
import { requireEditor } from "@/lib/actions/auth";
import {
  NAMUDA_EN_PATH,
  NAMUDA_KO_PATH,
  NAMUDA_SERIES_KEY,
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
    if (updateError.message.includes("performance_capacity_full")) {
      return { error: "이 회차는 확정 정원이 가득 찼습니다. 먼저 다른 팀의 상태를 바꿔주세요." };
    }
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

export interface PerformanceOccurrenceInput {
  id?: number;
  startsAt: string;
  closesAt: string;
  venueName: string;
  venueAddress?: string;
  capacity: number;
  notes?: string;
  active: boolean;
}

export async function savePerformanceOccurrenceAction(
  input: PerformanceOccurrenceInput,
): Promise<{ error?: string; id?: number }> {
  const ctx = await requireEditor();
  if ("error" in ctx) return { error: ctx.error };

  const startsAt = new Date(input.startsAt);
  const closesAt = new Date(input.closesAt);
  if (Number.isNaN(startsAt.getTime()) || Number.isNaN(closesAt.getTime())) {
    return { error: "날짜와 시각을 확인해주세요." };
  }
  if (closesAt.getTime() > startsAt.getTime()) {
    return { error: "신청 마감은 공연 시작 전이어야 합니다." };
  }
  const venueName = (input.venueName ?? "").trim().slice(0, 120);
  if (!venueName) return { error: "장소 이름을 적어주세요." };
  const venueAddress = (input.venueAddress ?? "").trim().slice(0, 200) || null;
  const capacity = input.capacity;
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 10) {
    return { error: "출연 정원은 1~10팀 사이로 정해주세요." };
  }
  const notes = (input.notes ?? "").trim().slice(0, 200) || null;
  const active = input.active === true;

  const editingId = typeof input.id === "number" && Number.isInteger(input.id) ? input.id : null;

  if (editingId) {
    const { data: existing, error: existingError } = await ctx.supabase
      .from("performance_occurrences")
      .select("id, capacity")
      .eq("id", editingId)
      .eq("series_key", NAMUDA_SERIES_KEY)
      .maybeSingle();
    if (existingError || !existing) return { error: "찾을 수 없는 회차입니다." };

    const { count: confirmedCount, error: countError } = await ctx.supabase
      .from("performance_applications")
      .select("id", { count: "exact", head: true })
      .eq("occurrence_id", editingId)
      .eq("status", "confirmed");
    if (countError) return { error: "확정 팀 수를 확인하지 못했습니다." };
    if ((confirmedCount ?? 0) > capacity) {
      return {
        error: `이미 확정된 팀이 ${confirmedCount ?? 0}팀이라 정원을 ${capacity}팀으로 줄일 수 없습니다.`,
      };
    }

    const { error: updateError } = await ctx.supabase
      .from("performance_occurrences")
      .update({
        starts_at: startsAt.toISOString(),
        application_closes_at: closesAt.toISOString(),
        venue_name: venueName,
        venue_address: venueAddress,
        capacity,
        notes,
        active,
      })
      .eq("id", editingId);
    if (updateError) {
      if (updateError.code === "23505") {
        return { error: "같은 날짜·시각의 회차가 이미 있습니다." };
      }
      console.error("performances: occurrence update failed", updateError.message);
      return { error: "회차를 저장하지 못했습니다." };
    }
    await logAudit(ctx.supabase, "performance_occurrences", editingId, "update");
    revalidatePath("/admin/performances");
    revalidatePath(NAMUDA_KO_PATH);
    revalidatePath(NAMUDA_EN_PATH);
    return { id: editingId };
  }

  const { data: inserted, error: insertError } = await ctx.supabase
    .from("performance_occurrences")
    .insert({
      series_key: NAMUDA_SERIES_KEY,
      starts_at: startsAt.toISOString(),
      application_opens_at: new Date().toISOString(),
      application_closes_at: closesAt.toISOString(),
      venue_name: venueName,
      venue_address: venueAddress,
      capacity,
      notes,
      active,
    })
    .select("id")
    .single();
  if (insertError) {
    if (insertError.code === "23505") {
      return { error: "같은 날짜·시각의 회차가 이미 있습니다." };
    }
    console.error("performances: occurrence insert failed", insertError.message);
    return { error: "회차를 추가하지 못했습니다." };
  }
  await logAudit(ctx.supabase, "performance_occurrences", inserted.id, "create");
  revalidatePath("/admin/performances");
  revalidatePath(NAMUDA_KO_PATH);
  revalidatePath(NAMUDA_EN_PATH);
  return { id: inserted.id };
}
