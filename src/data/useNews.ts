
import { useEffect, useState } from "react";
import { getNewsItems } from "./newsStorage";
import type { NewsItem } from "./news";

export function useNewsItems(includeDrafts = false) {
  const [items, setItems] = useState<NewsItem[]>(() => getNewsItems());

  useEffect(() => {
    const refresh = () => setItems(getNewsItems());

    window.addEventListener("storage", refresh);
    window.addEventListener("anar-news-updated", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("anar-news-updated", refresh);
    };
  }, []);

  return includeDrafts
    ? items
    : items.filter((item) => item.status !== "draft");
}
