
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNewsItems } from "../../data/useNews";import NewsCard from "../../components/News/NewsCard";
import "../../components/News/News.css";
import "./NewsHub.css";

function NewsPage() {
const newsItems = useNewsItems();
const [activeCategory, setActiveCategory] = useState("همه اخبار");
  const categories = [
    "همه اخبار",
    ...Array.from(new Set(newsItems.map((item) => item.category))),
  ];

  const filteredNews =
    activeCategory === "همه اخبار"
      ? newsItems
      : newsItems.filter((item) => item.category === activeCategory);

  const featuredNews = filteredNews[0];
  const otherNews = filteredNews.slice(1);

  return (
    <main className="news-hub" dir="rtl">
      <section className="news-hub__intro">
        <div className="news-hub__eyebrow">
          <span />
          ANAR UNIVERSITY
          <span>·</span>
          NEWS & MEDIA
        </div>

        <h1>
          روایت تازه‌ای از
          <br />
          <span>دانشگاه و زندگی علمی</span>
        </h1>

        <p>
          تازه‌ترین خبرها، اطلاعیه‌ها، رویدادها و دستاوردهای دانشگاه آزاد
          اسلامی واحد انار را دنبال کنید.
        </p>

        <div className="news-hub__intro-bottom">
          <span>مرکز اخبار و اطلاع‌رسانی دانشگاه</span>
          <span className="news-hub__line" />
          <span>{newsItems.length} خبر منتشرشده</span>
        </div>
      </section>

      <section className="news-hub__content">
        <div className="news-hub__section-heading">
          <div>
            <span className="news-hub__kicker">LATEST UPDATES</span>
            <h2>آخرین اخبار دانشگاه</h2>
          </div>
          <span className="news-hub__count">
            {filteredNews.length.toLocaleString("fa-IR")} مطلب
          </span>
        </div>

        <div className="news-hub__filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "news-hub__filter news-hub__filter--active"
                  : "news-hub__filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {featuredNews ? (
          <>
            <Link
              to={`/news/${featuredNews.slug}`}
              className="news-hub__featured"
            >
              <div className="news-hub__featured-image">
                <img src={featuredNews.image} alt={featuredNews.title} />
                <span className="news-hub__featured-label">
                  خبر منتخب
                </span>
              </div>

              <div className="news-hub__featured-info">
                <span className="news-hub__featured-category">
                  {featuredNews.category}
                </span>

                <h3>{featuredNews.title}</h3>

                <p>{featuredNews.excerpt}</p>

                <div className="news-hub__featured-meta">
                  <span>{featuredNews.date}</span>
                  <span>{featuredNews.readingTime} مطالعه</span>
                </div>

                <span className="news-hub__featured-link">
                  مطالعه خبر
                  <span>←</span>
                </span>
              </div>
            </Link>

            {otherNews.length > 0 && (
              <div className="news-hub__grid">
                {otherNews.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="news-hub__empty">
            خبری در این دسته‌بندی وجود ندارد.
          </div>
        )}
      </section>

      <section className="news-hub__bottom">
        <span>ANAR UNIVERSITY</span>
        <p>دانشگاه؛ مسیر دانایی، نوآوری و آینده‌سازی</p>
      </section>
    </main>
  );
}

export default NewsPage;
