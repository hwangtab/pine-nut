"use client";

import { useRef, useState, useTransition } from "react";
import {
  deleteMediaLibraryItemAction,
  loadMoreMediaLibraryItemsAction,
  uploadMediaLibraryAction,
} from "@/lib/actions/media-library";
import { validateImageFile } from "@/lib/image-upload-limits";
import type { MediaItem, MediaNextOffsets } from "@/lib/data/media-library";

function mergeItems(prev: MediaItem[], next: MediaItem[]): MediaItem[] {
  const byId = new Map<string, MediaItem>();
  for (const item of [...prev, ...next]) byId.set(item.id, item);
  return [...byId.values()].sort((a, b) => {
    const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0;
    const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0;
    return bTime - aTime;
  });
}

export function useMediaLibraryManager(
  initialItems: MediaItem[],
  initialNextOffsets: MediaNextOffsets = {},
) {
  const [items, setItems] = useState(initialItems);
  const [nextOffsets, setNextOffsets] = useState(initialNextOffsets);
  const [folder, setFolder] = useState("library");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasMore = Object.keys(nextOffsets).length > 0;

  const clearStatus = () => {
    setError(null);
    setMessage(null);
  };

  const handleUpload = () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      setError("업로드할 이미지를 선택해주세요.");
      return;
    }

    // 서버로 보내기 전에 형식·용량을 즉시 검사해 안내(용량 초과 시 실제 크기 표시)
    const validation = validateImageFile(file);
    if (!validation.ok) {
      alert(validation.error);
      setError(validation.error);
      return;
    }

    clearStatus();

    startTransition(async () => {
      const formData = new FormData();
      formData.append("folder", folder);
      formData.append("file", file);
      const result = await uploadMediaLibraryAction(formData);

      if (result.error || !result.url || !result.path) {
        setError(result.error ?? "이미지 업로드에 실패했습니다.");
        return;
      }

      const uploadedUrl = result.url;
      const uploadedPath = result.path;

      setItems((prev) => [
        {
          id: `${folder}/${file.name}-${Date.now()}`,
          name: file.name,
          folder,
          path: uploadedPath,
          url: uploadedUrl,
          updatedAt: new Date().toISOString(),
          size: file.size,
          contentType: file.type,
        },
        ...prev,
      ]);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      // 업로드는 스토리지 목록 맨 앞에 삽입되어 같은 폴더의 뒤 항목을 한 칸씩
      // 밀어낸다. 다음 페이지 offset을 1 늘리지 않으면 밀려난 항목이 다시 읽혀
      // 중복이 페이지 슬롯을 차지하고 끝 항목 하나가 누락된다.
      setNextOffsets((prev) =>
        prev[folder] !== undefined ? { ...prev, [folder]: prev[folder] + 1 } : prev,
      );
      setMessage("이미지를 업로드했습니다.");
    });
  };

  const handleLoadMore = () => {
    if (!hasMore) return;
    clearStatus();

    startTransition(async () => {
      const result = await loadMoreMediaLibraryItemsAction(nextOffsets);
      if (result.error) {
        setError(result.error);
        return;
      }
      setItems((prev) => mergeItems(prev, result.items));
      setNextOffsets(result.nextOffsets);
    });
  };

  const handleDelete = (path: string) => {
    if (!window.confirm("이 이미지를 삭제하시겠습니까?")) return;

    clearStatus();

    startTransition(async () => {
      const result = await deleteMediaLibraryItemAction(path);
      if (result.error) {
        setError(result.error);
        return;
      }

      setItems((prev) => prev.filter((item) => item.path !== path));
      // 삭제된 항목이 앞쪽에서 빠지면 뒤 항목이 한 칸씩 당겨진다. 다음 offset을
      // 1 줄이지 않으면 당겨진 첫 항목이 건너뛰어진 채로 영구히 안 보인다.
      const deletedFolder = path.split("/")[0];
      setNextOffsets((prev) =>
        prev[deletedFolder] !== undefined
          ? { ...prev, [deletedFolder]: Math.max(0, prev[deletedFolder] - 1) }
          : prev,
      );
      setMessage("이미지를 삭제했습니다.");
    });
  };

  const handleCopyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setMessage("이미지 URL을 복사했습니다.");
    setError(null);
  };

  return {
    items,
    folder,
    setFolder,
    message,
    error,
    isPending,
    hasMore,
    fileInputRef,
    handleUpload,
    handleLoadMore,
    handleDelete,
    handleCopyUrl,
  };
}
