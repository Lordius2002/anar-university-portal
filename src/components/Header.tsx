import { useState } from "react";
import "./Header.css";

type MenuKey = "university" | "education";

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setActiveMenu(null);
  };

  const toggleMenu = (menu: MenuKey) => {
    setActiveMenu((current) => current === menu ? null : menu);
  };

  return (
    <div className="au-header-shell">

      {/* Top information bar */}
      <div className="au-topbar">
        <div className="au-topbar-inner">
          <span className="au-topbar-label">
            دانشگاه آزاد اسلامی · واحد انار
          </span>

          <div className="au-topbar-links">
            <a href="#news">اطلاعیه‌ها</a>
            <a href="#services">خدمات دانشگاه</a>
            <a href="#contact">ارتباط با ما</a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="au-header">

        <div className="au-header-main">

          <a
            href="#home"
            className="au-brand"
            onClick={closeMenus}
          >
            <span className="au-brand-mark">A</span>

            <span className="au-brand-copy">
              <strong>دانشگاه آزاد اسلامی</strong>
              <small>ANAR UNIVERSITY · ANAR BRANCH</small>
            </span>
          </a>

          <div className="au-header-actions">

            <a
              href="#services"
              className="au-portal-button"
            >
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

        {/* Navigation */}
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

            <a
              href="#home"
              className="au-nav-link au-nav-active"
              onClick={closeMenus}
            >
              صفحه اصلی
            </a>

            {/* University dropdown */}
            <div
              className={`au-dropdown ${activeMenu === "university" ? "is-open" : ""}`}
              onMouseEnter={() => setActiveMenu("university")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                className="au-dropdown-trigger"
                aria-haspopup="true"
                aria-expanded={activeMenu === "university"}
                aria-controls="au-university-menu"
                onClick={() => toggleMenu("university")}
              >
                دانشگاه
                <span className="au-chevron" />
              </button>

              <div
                id="au-university-menu"
                className="au-dropdown-panel"
              >
                <a href="#about" onClick={closeMenus}>
                  معرفی واحد <span>↗</span>
                </a>

                <a href="#about" onClick={closeMenus}>
                  ریاست دانشگاه <span>↗</span>
                </a>

                <a href="#about" onClick={closeMenus}>
                  معاونت‌ها <span>↗</span>
                </a>

                <a href="#about" onClick={closeMenus}>
                  اعضای هیئت علمی <span>↗</span>
                </a>
              </div>
            </div>

            {/* Education dropdown */}
            <div
              className={`au-dropdown ${activeMenu === "education" ? "is-open" : ""}`}
              onMouseEnter={() => setActiveMenu("education")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                className="au-dropdown-trigger"
                aria-haspopup="true"
                aria-expanded={activeMenu === "education"}
                aria-controls="au-education-menu"
                onClick={() => toggleMenu("education")}
              >
                آموزش و دانشجویی
                <span className="au-chevron" />
              </button>

              <div
                id="au-education-menu"
                className="au-dropdown-panel"
              >
                <a href="#services" onClick={closeMenus}>
                  رشته‌های تحصیلی <span>↗</span>
                </a>

                <a href="#services" onClick={closeMenus}>
                  فرم‌ها و آیین‌نامه‌ها <span>↗</span>
                </a>

                <a href="#services" onClick={closeMenus}>
                  خدمات دانشجویی <span>↗</span>
                </a>

                <a href="#services" onClick={closeMenus}>
                  سامانه‌های دانشگاه <span>↗</span>
                </a>
              </div>
            </div>

            <a
              href="#news"
              className="au-nav-link"
              onClick={closeMenus}
            >
              اخبار و اطلاعیه‌ها
            </a>

            <a
              href="#contact"
              className="au-nav-link"
              onClick={closeMenus}
            >
              تماس با ما
            </a>

          </nav>
        </div>

      </header>
    </div>
  );
}

export default Header;