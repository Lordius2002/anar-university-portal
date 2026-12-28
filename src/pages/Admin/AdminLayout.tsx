
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  getAdminMenu,
  type AdminMenuItem,
} from "../../data/menuStorage";

import "./AdminPage.css";
import "./AdminLayout.css";

function AdminLayout() {
  const [menuItems, setMenuItems] = useState<AdminMenuItem[]>(getAdminMenu);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const refreshMenu = () => setMenuItems(getAdminMenu());

    window.addEventListener("anar-menu-updated", refreshMenu);
    window.addEventListener("storage", refreshMenu);

    return () => {
      window.removeEventListener("anar-menu-updated", refreshMenu);
      window.removeEventListener("storage", refreshMenu);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const activeItem = menuItems.find(
    (item) =>
      item.enabled &&
      (item.path === location.pathname ||
        (item.path !== "/admin" &&
          location.pathname.startsWith(item.path + "/")))
  );

  const pageTitle =
    activeItem?.title ||
    (location.pathname === "/admin" ? "داشبورد" : "مدیریت دانشگاه");

  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="admin-page" dir="rtl">

      {mobileOpen && (
        <button
          type="button"
          className="admin-mobile-overlay"
          aria-label="بستن منو"
          onClick={closeMenu}
        />
      )}

      <aside className={`admin-sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-icon">A</div>
          <div>
            <strong>ANAR UNIVERSITY</strong>
            <span>مدیریت وب‌سایت</span>
          </div>
        </div>

        <div className="admin-menu-title">مدیریت اصلی</div>

        <nav className="admin-nav">
          {menuItems.filter((item) => item.enabled).map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/admin"}
              onClick={closeMenu}
              className={({ isActive }) => isActive ? "active" : ""}
            >
              {item.icon} {item.title}
            </NavLink>
          ))}
        </nav>

        <div className="admin-menu-title">سایر امکانات</div>

        <nav className="admin-nav">
          <a href="/admin/settings" onClick={closeMenu}>⚙ تنظیمات</a>
          <a href="/" onClick={closeMenu}>↗ مشاهده وب‌سایت</a>
        </nav>

        <div className="admin-sidebar-footer">
          پنل مدیریت دانشگاه انار
          <span>نسخه آزمایشی</span>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-heading">
            <button
              type="button"
              className="admin-mobile-menu-button"
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span />
              <span />
              <span />
            </button>

            <div>
              <span>پنل مدیریت / {pageTitle}</span>
              <h1>{pageTitle}</h1>
            </div>
          </div>

          <div className="admin-user">
            <div className="admin-avatar">م</div>
            <span>مدیر سایت</span>
          </div>
        </header>

        <div className="admin-layout-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
