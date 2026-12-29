
import { useEffect, useState } from "react";
import {
  getSiteMenu,
  type MenuItem,
} from "../data/menuStorage";
import "./Header.css";

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(getSiteMenu);

  useEffect(() => {
    const refreshMenu = () => {
      setMenuItems(getSiteMenu());
    };

    window.addEventListener("anar-menu-updated", refreshMenu);
    window.addEventListener("storage", refreshMenu);

    return () => {
      window.removeEventListener("anar-menu-updated", refreshMenu);
      window.removeEventListener("storage", refreshMenu);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setActiveMenu(null);
  };

  const toggleMenu = (menuId: string) => {
    setActiveMenu((current) => current === menuId ? null : menuId);
  };

  const mainItems = menuItems.filter(
    (item) => item.enabled && item.location === "main" && item.parentId === null
  );

  const topItems = menuItems.filter(
    (item) => item.enabled && item.location === "top"
  );

  const getChildren = (parentId: string) =>
    menuItems.filter(
      (item) => item.enabled && item.location === "main" && item.parentId === parentId
    );

  return (
    <div className="au-header-shell">

      <div className="au-topbar">
        <div className="au-topbar-inner">
          <span className="au-topbar-label">
            دانشگاه آزاد اسلامی · واحد انار
          </span>

          <div className="au-topbar-links">
            {topItems.map((item) => (
              <a key={item.id} href={item.path} onClick={closeMenus}>
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <header className="au-header">
        <div className="au-header-main">

          <a href="/" className="au-brand" onClick={closeMenus}>
<span className="au-brand-mark">
  <img src="/images/azad-logo.png" alt="نشان دانشگاه آزاد اسلامی" />
</span>
            <span className="au-brand-copy">
              <strong>دانشگاه آزاد اسلامی</strong>
              <small>ANAR UNIVERSITY · ANAR BRANCH</small>
            </span>
          </a>

          <div className="au-header-actions">
            <a href="#services" className="au-portal-button">
              سامانه‌های دانشگاه
              <span>↗</span>
            </a>

            <button
              type="button"
              className={`au-mobile-toggle ${mobileOpen ? "is-active" : ""}`}
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={mobileOpen}
              aria-controls="au-main-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div
          id="au-main-navigation"
          className={`au-header-nav-area ${mobileOpen ? "is-open" : ""}`}
        >
          <nav
            className="au-navigation"
            aria-label="منوی اصلی دانشگاه"
            onKeyDown={(event) => {
              if (event.key === "Escape") closeMenus();
            }}
          >
            {mainItems.map((item) => {
              const children = getChildren(item.id);
              const hasChildren = children.length > 0;

              if (!hasChildren) {
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    className={`au-nav-link ${item.path === "/" ? "au-nav-active" : ""}`}
                    onClick={closeMenus}
                  >
                    {item.title}
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  className={`au-dropdown ${activeMenu === item.id ? "is-open" : ""}`}
                  onMouseEnter={() => {
  if (window.matchMedia("(min-width: 851px)").matches) {
    setActiveMenu(item.id);
  }
}}
onMouseLeave={() => {
  if (window.matchMedia("(min-width: 851px)").matches) {
    setActiveMenu(null);
  }
}}
                >
                  <button
                    type="button"
                    className="au-dropdown-trigger"
                    aria-haspopup="true"
                    aria-expanded={activeMenu === item.id}
                    onClick={() => toggleMenu(item.id)}
                  >
                    {item.title}
                    <span className="au-chevron" />
                  </button>

                  <div className="au-dropdown-panel">
                    {children.map((child) => (
                      <a
                        key={child.id}
                        href={child.path}
                        onClick={closeMenus}
                      >
                        {child.title}
                        <span>↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </header>
    </div>
  );
}

export default Header;
