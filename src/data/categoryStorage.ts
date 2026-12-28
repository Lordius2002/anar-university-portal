
const STORAGE_KEY = "anar-university-categories";

const defaultCategories = [
  "اطلاعیه آموزشی",
  "پژوهش و فناوری",
  "خدمات دانشجویی",
  "رویدادهای دانشگاه",
];

export function getCategories(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return defaultCategories;
    }

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : defaultCategories;
  } catch {
    return defaultCategories;
  }
}

export function saveCategories(categories: string[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
}
