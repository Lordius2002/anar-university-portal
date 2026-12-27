const news = [
  {
    category: "اطلاعیه آموزشی",
    date: "۱۴۰۵/۱۰/۰۵",
    title: "اطلاعیه مهم امور آموزشی دانشگاه",
    description: "آخرین اخبار و اطلاعیه‌های آموزشی دانشگاه را از این قسمت دنبال کنید.",
  },
  {
    category: "اخبار دانشگاه",
    date: "۱۴۰۵/۱۰/۰۳",
    title: "برگزاری برنامه‌های علمی و فرهنگی",
    description: "گزارش فعالیت‌ها و رویدادهای علمی و فرهنگی واحد انار.",
  },
  {
    category: "اطلاعیه",
    date: "۱۴۰۵/۰۹/۲۸",
    title: "اطلاع‌رسانی خدمات دانشجویی",
    description: "اطلاعات و راهنمای استفاده از خدمات الکترونیکی دانشگاه.",
  },
];

function NewsSection() {
  return (
    <section className="news-section" id="news">
      <div className="section-heading">
        <div>
          <span className="section-label">LATEST UPDATES</span>
          <h2>اخبار و اطلاعیه‌ها</h2>
        </div>

        <a href="#" className="text-link">
          آرشیو اخبار ←
        </a>
      </div>

      <div className="news-grid">
        {news.map((item, index) => (
          <article className="news-card" key={index}>
            <div className={`news-image news-image-${index + 1}`}>
              <span>{item.category}</span>
            </div>

            <div className="news-content">
              <time>{item.date}</time>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <a href="#" className="text-link">
                ادامه مطلب ←
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NewsSection;