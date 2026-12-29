import type { MediaItem } from "@/lib/data/media-library";
import { MediaLibraryCard } from "./MediaLibraryCard";

interface MediaLibraryGridProps {
  items: MediaItem[];
  handleCopyUrl: (url: string) => Promise<void>;
  handleDelete: (path: string) => void;
  hasMore: boolean;
  handleLoadMore: () => void;
  isPending: boolean;
}

export function MediaLibraryGrid({
  items,
  handleCopyUrl,
  handleDelete,
  hasMore,
  handleLoadMore,
  isPending,
}: MediaLibraryGridProps) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold text-[var(--color-admin-text)]">저장된 이미지</h2>
        <p className="text-sm text-[var(--color-admin-muted)]">
          불러온 {items.length}개{hasMore ? " · 더 있음" : ""}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <MediaLibraryCard
            key={item.id}
            item={item}
            handleCopyUrl={handleCopyUrl}
            handleDelete={handleDelete}
          />
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isPending}
            className="rounded-xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-admin-text)] transition-colors hover:bg-[var(--color-admin-bg)] disabled:opacity-40"
          >
            {isPending ? "불러오는 중..." : "더 보기"}
          </button>
        </div>
      )}
    </section>
  );
}
