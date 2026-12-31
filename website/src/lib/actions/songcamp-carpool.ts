"use server";

import { revalidatePath } from "next/cache";
import { logAudit } from "@/lib/actions/audit";
import { requireEditor } from "@/lib/actions/auth";

export async function deleteSongcampCarpoolBookingAction(id: number): Promise<{ error?: string }> {
  const ctx = await requireEditor();
  if ("error" in ctx) return { error: ctx.error };

  const { data, error } = await ctx.supabase
    .from("carpool_bookings")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) {
    console.error("songcamp carpool: delete failed", error.message);
    return { error: "삭제하지 못했습니다." };
  }
  if (!data || data.length === 0) {
    revalidatePath("/admin/songcamp/carpool");
    return { error: "이미 취소됐거나 찾을 수 없는 신청입니다." };
  }

  await logAudit(ctx.supabase, "carpool_bookings", id, "delete");
  revalidatePath("/admin/songcamp/carpool");
  return {};
}
