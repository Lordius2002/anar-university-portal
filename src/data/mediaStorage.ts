
export type MediaItem = {
  id: string;
  name: string;
  url: string;
  createdAt: string;
};

const STORAGE_KEY = "anar-university-media";

export function getMediaItems(): MediaItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed as MediaItem[] : [];
  } catch {
    return [];
  }
}

export function saveMediaItems(items: MediaItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addMediaItem(item: MediaItem): void {
  const current = getMediaItems();
  saveMediaItems([item, ...current]);
}

export function deleteMediaItem(id: string): void {
  const current = getMediaItems();
  saveMediaItems(current.filter((item) => item.id !== id));
}
