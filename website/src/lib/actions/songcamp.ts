"use server";

import { revalidatePath } from "next/cache";
import { logAudit } from "@/lib/actions/audit";
import { requireEditor } from "@/lib/actions/auth";

export async function deleteSongcampApplicationAction(id: number): Promise<{ error?: string }> {
  const ctx = await requireEditor();
  if ("error" in ctx) return { error: ctx.error };

  // RLS에 막히거나 이미 지워진 행이면 error 없이 0행이 지워진다 → 삭제된 행을 돌려받아 확인한다.
  const { data, error } = await ctx.supabase
    .from("songcamp_applications")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) {
    console.error("songcamp: delete failed", error.message);
    return { error: "삭제하지 못했습니다." };
  }
  if (!data || data.length === 0) {
    revalidatePath("/admin/songcamp");
    return { error: "이미 삭제됐거나 찾을 수 없는 신청입니다." };
  }

  await logAudit(ctx.supabase, "songcamp_applications", id, "delete");
  revalidatePath("/admin/songcamp");
  return {};
}
