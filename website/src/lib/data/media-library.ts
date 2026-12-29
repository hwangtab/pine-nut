import { createSupabaseServerClient } from "@/lib/supabase-server";

const MEDIA_FOLDERS = ["library", "page-content", "news", "timeline"] as const;
export type MediaFolder = (typeof MEDIA_FOLDERS)[number];

// 폴더당 한 번에 읽는 개수. 예전에는 폴더당 최대 5,000개를 페이지 로드 한 번에
// 전부 끌어와(최악 5,000개 Image 카드) RSC 페이로드와 렌더가 함께 무거워졌다.
// 첫 화면은 폴더당 60개만 읽고, 아래 "더 보기"가 이어서 읽는다.
export const MEDIA_PAGE_SIZE = 60;
const MAX_MEDIA_ITEMS = 5_000;

export type MediaNextOffsets = Record<string, number>;

export interface MediaItem {
  id: string;
  name: string;
  folder: string;
  path: string;
  url: string;
  updatedAt: string | null;
  size: number | null;
  contentType: string | null;
}

export interface MediaLibraryPage {
  items: MediaItem[];
  /** 다음에 더 읽을 폴더별 offset. 비어 있으면 더 읽을 항목이 없다. */
  nextOffsets: MediaNextOffsets;
}

function isMediaFolder(folder: string): folder is MediaFolder {
  return (MEDIA_FOLDERS as readonly string[]).includes(folder);
}

async function listFolderPage(
  supabase: NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>,
  folder: MediaFolder,
  offset: number,
): Promise<{ items: MediaItem[]; hasMore: boolean }> {
  const { data } = await supabase.storage.from("images").list(folder, {
    limit: MEDIA_PAGE_SIZE,
    offset,
    sortBy: { column: "updated_at", order: "desc" },
  });
  if (!data || data.length === 0) return { items: [], hasMore: false };

  const items = data
    .filter((item) => item.name && !item.id?.endsWith("/"))
    .map((item) => {
      const path = `${folder}/${item.name}`;
      const {
        data: { publicUrl },
      } = supabase.storage.from("images").getPublicUrl(path);

      return {
        id: `${folder}/${item.id ?? item.name}`,
        name: item.name,
        folder,
        path,
        url: publicUrl,
        updatedAt: item.updated_at ?? null,
        size:
          typeof item.metadata?.size === "number"
            ? item.metadata.size
            : null,
        contentType:
          typeof item.metadata?.mimetype === "string"
            ? item.metadata.mimetype
            : null,
      } satisfies MediaItem;
    });

  return { items, hasMore: data.length === MEDIA_PAGE_SIZE };
}

function sortByUpdatedDesc(items: MediaItem[]): MediaItem[] {
  return [...items].sort((a, b) => {
    const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0;
    const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0;
    return bTime - aTime;
  });
}

/**
 * 미디어 항목을 폴더별로 한 페이지씩 읽는다.
 * - offsets를 생략하면 모든 폴더를 offset 0부터(첫 로드).
 * - offsets를 넘기면 그 맵에 있는 폴더만 해당 offset부터(더 보기).
 */
export async function loadMediaLibraryItems(
  offsets?: MediaNextOffsets,
): Promise<MediaLibraryPage> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { items: [], nextOffsets: {} };

  const folders: MediaFolder[] =
    offsets === undefined
      ? [...MEDIA_FOLDERS]
      : Object.keys(offsets).filter(isMediaFolder);

  const results = await Promise.all(
    folders.map(async (folder) => {
      const offset = Math.max(0, Math.floor(offsets?.[folder] ?? 0));
      if (offset >= MAX_MEDIA_ITEMS) {
        return { folder, items: [], hasMore: false, nextOffset: offset };
      }
      const page = await listFolderPage(supabase, folder, offset);
      const nextOffset = offset + MEDIA_PAGE_SIZE;
      return {
        folder,
        items: page.items,
        hasMore: page.hasMore && nextOffset < MAX_MEDIA_ITEMS,
        nextOffset,
      };
    }),
  );

  const nextOffsets: MediaNextOffsets = {};
  for (const result of results) {
    if (result.hasMore) nextOffsets[result.folder] = result.nextOffset;
  }

  return {
    items: sortByUpdatedDesc(results.flatMap((result) => result.items)),
    nextOffsets,
  };
}
