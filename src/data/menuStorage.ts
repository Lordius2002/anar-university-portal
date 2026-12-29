
export type MenuItem = {
  id: string;
  title: string;
  path: string;
  enabled: boolean;
  parentId: string | null;
  location: "main" | "top";
};

export type AdminMenuItem = {
  id: string;
  title: string;
  path: string;
  icon: string;
  enabled: boolean;
};

const SITE_MENU_KEY = "anar-site-menu";
const ADMIN_MENU_KEY = "anar-admin-menu";

const defaultSiteMenu: MenuItem[] = [
  {
    id: "home",
    title: "صفحه اصلی",
    path: "/",
    enabled: true,
    parentId: null,
    location: "main",
  },
  {
    id: "university",
    title: "دانشگاه",
    path: "#",
    enabled: true,
    parentId: null,
    location: "main",
  },
  {
    id: "about",
    title: "معرفی واحد",
    path: "/about",
    enabled: true,
    parentId: "university",
    location: "main",
  },
  {
    id: "education",
    title: "آموزش و دانشجویی",
    path: "#",
    enabled: true,
    parentId: null,
    location: "main",
  },
  {
    id: "services",
    title: "خدمات دانشجویی",
    path: "/#services",
    enabled: true,
    parentId: "education",
    location: "main",
  },
  {
    id: "news",
    title: "اخبار و اطلاعیه‌ها",
    path: "/news",
    enabled: true,
    parentId: null,
    location: "main",
  },
  {
    id: "contact",
    title: "تماس با ما",
    path: "/#contact",
    enabled: true,
    parentId: null,
    location: "main",
  },
  {
    id: "announcements",
    title: "اطلاعیه‌ها",
    path: "/news",
    enabled: true,
    parentId: null,
    location: "top",
  },
];

const defaultAdminMenu: AdminMenuItem[] = [
  {
    id: "dashboard",
    title: "داشبورد",
    path: "/admin",
    icon: "▦",
    enabled: true,
  },
  {
    id: "news",
    title: "مدیریت اخبار",
    path: "/admin/news",
    icon: "▤",
    enabled: true,
  },
  {
    id: "categories",
    title: "دسته‌بندی‌ها",
    path: "/admin/categories",
    icon: "▧",
    enabled: true,
  },
  {
    id: "media",
    title: "کتابخانه تصاویر",
    path: "/admin/media",
    icon: "▣",
    enabled: true,
  },
  {
    id: "settings",
    title: "تنظیمات",
    path: "/admin/settings",
    icon: "⚙",
    enabled: true,
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) return fallback;

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed) ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getSiteMenu(): MenuItem[] {
  return readStorage(SITE_MENU_KEY, defaultSiteMenu);
}

export function saveSiteMenu(items: MenuItem[]): void {
  localStorage.setItem(SITE_MENU_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("anar-menu-updated"));
}

export function getAdminMenu(): AdminMenuItem[] {
  return readStorage(ADMIN_MENU_KEY, defaultAdminMenu);
}

export function saveAdminMenu(items: AdminMenuItem[]): void {
  localStorage.setItem(ADMIN_MENU_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("anar-menu-updated"));
}
