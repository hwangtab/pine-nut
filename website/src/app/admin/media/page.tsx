import MediaLibraryManager from "@/components/admin/MediaLibraryManager";
import { getAdminContext } from "@/lib/actions/auth";
import { loadMediaLibraryItems } from "@/lib/data/media-library";

export default async function AdminMediaPage() {
  await getAdminContext();
  const { items, nextOffsets } = await loadMediaLibraryItems();

  return <MediaLibraryManager initialItems={items} initialNextOffsets={nextOffsets} />;
}
