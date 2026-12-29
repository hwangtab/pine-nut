"use server";

import { revalidatePath } from "next/cache";
import { uploadImageFromFormData } from "@/lib/storage/upload";
import {
  loadMediaLibraryItems,
  type MediaItem,
  type MediaNextOffsets,
} from "@/lib/data/media-library";
import { requireActiveAdmin, requireEditor } from "./auth";
import { logAudit } from "./audit";

export async function uploadMediaLibraryAction(
  formData: FormData,
): Promise<{ url: string | null; path: string | null; error: string | null }> {
  const gate = await requireEditor();
  if ("error" in gate) return { url: null, path: null, error: gate.error };
  const supabase = gate.supabase;
  const folder = ((formData.get("folder") as string) || "library").trim() || "library";
  const file = formData.get("file") as File | null;

  const uploadResult = await uploadImageFromFormData(supabase, file, folder);
  if (uploadResult.error) {
    return { ...uploadResult, path: null };
  }

  if (uploadResult.url) {
    await logAudit(supabase, "storage.images", 0, "create", {
      entityKey: uploadResult.url,
      payload: {
        folder,
        url: uploadResult.url,
      },
    });
  }

  revalidatePath("/admin/media");
  return {
    ...uploadResult,
    path: uploadResult.url
      ? uploadResult.url.replace(/^.*\/object\/public\/images\//, "")
      : null,
  };
}

export async function loadMoreMediaLibraryItemsAction(
  offsets: MediaNextOffsets,
): Promise<{ items: MediaItem[]; nextOffsets: MediaNextOffsets; error: string | null }> {
  // 조회 전용 액션 — viewer(읽기 전용)도 "더 보기"를 쓸 수 있어야 한다.
  const gate = await requireActiveAdmin();
  if ("error" in gate) return { items: [], nextOffsets: {}, error: gate.error };

  // 클라이언트가 보낸 offset은 음수/비정상 값이 섞일 수 있으므로 정수로 정규화한다.
  const normalized: MediaNextOffsets = {};
  for (const [folder, value] of Object.entries(offsets ?? {})) {
    if (typeof value === "number" && Number.isFinite(value)) {
      normalized[folder] = Math.max(0, Math.floor(value));
    }
  }

  const page = await loadMediaLibraryItems(normalized);
  return { items: page.items, nextOffsets: page.nextOffsets, error: null };
}

export async function deleteMediaLibraryItemAction(
  path: string,
): Promise<{ error: string | null }> {
  const gate = await requireEditor();
  if ("error" in gate) return { error: gate.error };
  const supabase = gate.supabase;
  const { error } = await supabase.storage.from("images").remove([path]);

  if (error) {
    return { error: "이미지 삭제에 실패했습니다. 다시 시도해주세요." };
  }

  await logAudit(supabase, "storage.images", 0, "delete", {
    entityKey: path,
    payload: {
      path,
    },
  });

  revalidatePath("/admin/media");
  return { error: null };
}
