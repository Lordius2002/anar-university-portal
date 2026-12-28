
import { useState } from "react";
import {
  getSiteMenu,
  saveSiteMenu,
  getAdminMenu,
  saveAdminMenu,
  type MenuItem,
  type AdminMenuItem,
} from "../../data/menuStorage";
import "./AdminMenusPage.css";

function AdminMenusPage() {
  const [siteItems, setSiteItems] = useState<MenuItem[]>(getSiteMenu);
  const [adminItems, setAdminItems] = useState<AdminMenuItem[]>(getAdminMenu);

  const [siteTitle, setSiteTitle] = useState("");
  const [sitePath, setSitePath] = useState("");
  const [siteLocation, setSiteLocation] = useState<"main" | "top">("main");
  const [siteParent, setSiteParent] = useState("");

  const [adminTitle, setAdminTitle] = useState("");
  const [adminPath, setAdminPath] = useState("");
  const [adminIcon, setAdminIcon] = useState("▣");

  function updateSite(items: MenuItem[]) {
    setSiteItems(items);
    saveSiteMenu(items);
  }

  function updateAdmin(items: AdminMenuItem[]) {
    setAdminItems(items);
    saveAdminMenu(items);
  }

  function addSiteItem() {
    if (!siteTitle.trim() || !sitePath.trim()) return;

    const item: MenuItem = {
      id: `site-${Date.now()}`,
      title: siteTitle.trim(),
      path: sitePath.trim(),
      enabled: true,
      parentId: siteParent || null,
      location: siteLocation,
    };

    updateSite([...siteItems, item]);
    setSiteTitle("");
    setSitePath("");
    setSiteParent("");
  }

  function addAdminItem() {
    if (!adminTitle.trim() || !adminPath.trim()) return;

    const item: AdminMenuItem = {
      id: `admin-${Date.now()}`,
      title: adminTitle.trim(),
      path: adminPath.trim(),
      icon: adminIcon,
      enabled: true,
    };

    updateAdmin([...adminItems, item]);
    setAdminTitle("");
    setAdminPath("");
    setAdminIcon("▣");
  }

  function moveSiteItem(index: number, direction: number) {
    const next = [...siteItems];
    const target = index + direction;

    if (target < 0 || target >= next.length) return;

    [next[index], next[target]] = [next[target], next[index]];
    updateSite(next);
  }

  function moveAdminItem(index: number, direction: number) {
    const next = [...adminItems];
    const target = index + direction;

    if (target < 0 || target >= next.length) return;

    [next[index], next[target]] = [next[target], next[index]];
    updateAdmin(next);
  }

  function updateSiteField(
    id: string,
    field: "title" | "path",
    value: string
  ) {
    updateSite(
      siteItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  function updateAdminField(
    id: string,
    field: "title" | "path" | "icon",
    value: string
  ) {
    updateAdmin(
      adminItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  return (
    <div className="admin-menus-page" dir="rtl">
      <header className="admin-menus-header">
  <div>
    <span>ANAR UNIVERSITY / NAVIGATION</span>
    <h1>مدیریت منوها</h1>
    <p>مدیریت منوهای وب‌سایت و پنل مدیریت</p>

    <a href="/admin" className="admin-menus-back">
      ← بازگشت به داشبورد
    </a>
  </div>
</header>

      <section className="admin-menu-manager">
        <h2>منوی اصلی وب‌سایت</h2>
        <p className="admin-menu-description">
          گزینه‌های منوی سایت و زیرمنوها را مدیریت کن.
        </p>

        <div className="admin-menu-add-form">
          <input
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            placeholder="عنوان آیتم"
          />

          <input
            value={sitePath}
            onChange={(e) => setSitePath(e.target.value)}
            placeholder="مسیر یا لینک، مانند /news"
            dir="ltr"
          />

          <select
            value={siteLocation}
            onChange={(e) =>
              setSiteLocation(e.target.value as "main" | "top")
            }
          >
            <option value="main">منوی اصلی</option>
            <option value="top">نوار بالایی</option>
          </select>

          <select
            value={siteParent}
            onChange={(e) => setSiteParent(e.target.value)}
          >
            <option value="">آیتم اصلی</option>
            {siteItems
              .filter((item) => item.enabled && item.parentId === null)
              .map((item) => (
                <option key={item.id} value={item.id}>
                  زیرمجموعه {item.title}
                </option>
              ))}
          </select>

          <button type="button" onClick={addSiteItem}>
            افزودن آیتم
          </button>
        </div>

        <div className="admin-menu-list">
          {siteItems.map((item, index) => (
            <div className="admin-menu-row" key={item.id}>
              <div className="admin-menu-fields">
                <input
                  value={item.title}
                  onChange={(e) =>
                    updateSiteField(item.id, "title", e.target.value)
                  }
                  aria-label="عنوان آیتم"
                />
                <input
                  value={item.path}
                  onChange={(e) =>
                    updateSiteField(item.id, "path", e.target.value)
                  }
                  dir="ltr"
                  aria-label="مسیر آیتم"
                />
                <span className="admin-menu-location">
                  {item.parentId
                    ? "زیرمنو"
                    : item.location === "top"
                      ? "نوار بالا"
                      : "منوی اصلی"}
                </span>
              </div>

              <div className="admin-menu-controls">
                <button
                  type="button"
                  onClick={() => moveSiteItem(index, -1)}
                  aria-label="انتقال به بالا"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveSiteItem(index, 1)}
                  aria-label="انتقال به پایین"
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="admin-menu-enable"
                  onClick={() =>
                    updateSite(
                      siteItems.map((entry) =>
                        entry.id === item.id
                          ? { ...entry, enabled: !entry.enabled }
                          : entry
                      )
                    )
                  }
                >
                  {item.enabled ? "فعال" : "غیرفعال"}
                </button>
                <button
                  type="button"
                  className="admin-menu-delete"
                  onClick={() => {
                    if (
                      window.confirm(`آیتم «${item.title}» حذف شود؟`)
                    ) {
                      updateSite(
                        siteItems
                          .filter((entry) => entry.id !== item.id)
                          .map((entry) =>
                            entry.parentId === item.id
                              ? { ...entry, parentId: null }
                              : entry
                          )
                      );
                    }
                  }}
                >
                  حذف
                </button>
              </div>
            </div>
          ))}

          {siteItems.length === 0 && <p>هنوز آیتمی ثبت نشده است.</p>}
        </div>
      </section>

      <section className="admin-menu-manager">
        <h2>منوی پنل مدیریت</h2>
        <p className="admin-menu-description">
          بخش‌های قابل نمایش در نوار کناری پنل را مدیریت کن.
        </p>

        <div className="admin-menu-add-form">
          <input
            value={adminTitle}
            onChange={(e) => setAdminTitle(e.target.value)}
            placeholder="عنوان بخش"
          />
          <input
            value={adminPath}
            onChange={(e) => setAdminPath(e.target.value)}
            placeholder="مسیر، مانند /admin/news"
            dir="ltr"
          />
          <input
            value={adminIcon}
            onChange={(e) => setAdminIcon(e.target.value)}
            placeholder="آیکون"
          />
          <button type="button" onClick={addAdminItem}>
            افزودن بخش
          </button>
        </div>

        <div className="admin-menu-list">
          {adminItems.map((item, index) => (
            <div className="admin-menu-row" key={item.id}>
              <div className="admin-menu-fields admin-menu-admin-fields">
                <input
                  value={item.icon}
                  onChange={(e) =>
                    updateAdminField(item.id, "icon", e.target.value)
                  }
                  aria-label="آیکون"
                />
                <input
                  value={item.title}
                  onChange={(e) =>
                    updateAdminField(item.id, "title", e.target.value)
                  }
                  aria-label="عنوان بخش"
                />
                <input
                  value={item.path}
                  onChange={(e) =>
                    updateAdminField(item.id, "path", e.target.value)
                  }
                  dir="ltr"
                  aria-label="مسیر بخش"
                />
              </div>

              <div className="admin-menu-controls">
                <button
                  type="button"
                  onClick={() => moveAdminItem(index, -1)}
                  aria-label="انتقال به بالا"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveAdminItem(index, 1)}
                  aria-label="انتقال به پایین"
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="admin-menu-enable"
                  onClick={() =>
                    updateAdmin(
                      adminItems.map((entry) =>
                        entry.id === item.id
                          ? { ...entry, enabled: !entry.enabled }
                          : entry
                      )
                    )
                  }
                >
                  {item.enabled ? "فعال" : "غیرفعال"}
                </button>
                <button
                  type="button"
                  className="admin-menu-delete"
                  onClick={() => {
                    if (
                      window.confirm(`بخش «${item.title}» حذف شود؟`)
                    ) {
                      updateAdmin(
                        adminItems.filter((entry) => entry.id !== item.id)
                      );
                    }
                  }}
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminMenusPage;
