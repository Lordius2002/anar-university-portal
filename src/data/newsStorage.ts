
import { newsItems as defaultNewsItems, type NewsItem } from "./news";

const STORAGE_KEY = "anar-university-news";

const localImages: Record<string, string> = {
  "1": "/images/news-1.jpg",
  "2": "/images/news-2.jpg",
  "3": "/images/news-3.jpg",
  "4": "/images/news-4.jpg",
};

export function getNewsItems(): NewsItem[] {
  try {
    const savedNews = localStorage.getItem(STORAGE_KEY);

    if (!savedNews) {
      return defaultNewsItems;
    }

    const parsedNews: unknown = JSON.parse(savedNews);

    if (!Array.isArray(parsedNews)) {
      return defaultNewsItems;
    }

    return (parsedNews as NewsItem[]).map((item) => {
      if (
        item.image?.includes("images.unsplash.com") &&
        localImages[item.id]
      ) {
        return {
          ...item,
          image: localImages[item.id],
        };
      }

      return item;
    });
  } catch {
    return defaultNewsItems;
  }
}

export function saveNewsItems(items: NewsItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

  window.dispatchEvent(new Event("anar-news-updated"));
}

export function addNewsItem(item: NewsItem): void {
  const currentNews = getNewsItems();
  saveNewsItems([item, ...currentNews]);
}

export function updateNewsItem(updatedItem: NewsItem): void {
  const currentNews = getNewsItems();

  const updatedNews = currentNews.map((item) =>
    item.id === updatedItem.id ? updatedItem : item
  );

  saveNewsItems(updatedNews);
}

export function toggleNewsStatus(id: string): void {
  const currentNews = getNewsItems();

  const updatedNews: NewsItem[] = currentNews.map((item) => {
    if (item.id !== id) {
      return item;
    }

    const newStatus: NewsItem["status"] =
      item.status === "published" ? "draft" : "published";

    return {
      ...item,
      status: newStatus,
    };
  });

  saveNewsItems(updatedNews);
}

export function deleteNewsItem(id: string): void {
  const currentNews = getNewsItems();

  const updatedNews = currentNews.filter((item) => item.id !== id);

  saveNewsItems(updatedNews);
}
