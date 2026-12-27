function Header() {
  return (
    <header className="header">
      <a href="#" className="brand">
        <span className="brand-mark">A</span>
        <span>
          <strong>دانشگاه آزاد اسلامی</strong>
          <small>واحد انار · ANAR UNIVERSITY</small>
        </span>
      </a>

      <nav className="navigation">
        <a href="#">صفحه اصلی</a>
        <a href="#about">معرفی دانشگاه</a>
        <a href="#news">اخبار</a>
        <a href="#services">خدمات آموزشی</a>
        <a href="#contact">ارتباط با ما</a>
      </nav>

      <a className="header-button" href="#services">
        سامانه‌های دانشگاه <span>↗</span>
      </a>
    </header>
  );
}

export default Header;