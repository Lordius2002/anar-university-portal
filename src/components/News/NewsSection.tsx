import { Link } from "react-router-dom";
import { useNewsItems } from "../../data/useNews";
import NewsCard from "./NewsCard";
import "./News.css";

function NewsSection() {
const newsItems = useNewsItems();
const [featured, ...latest] = newsItems;

  if (!featured) return null;

  return (
    <section className="news-home" id="news">
      <div className="news-home__container">

        <div className="news-home__heading">
          <div>
            <span className="news-home__eyebrow">
              UNIVERSITY NEWS & UPDATES
            </span>

            <h2>اخبار و رویدادهای دانشگاه</h2>

            <p>
              تازه‌ترین اخبار، اطلاعیه‌ها و فعالیت‌های دانشگاه را دنبال کنید.
            </p>
          </div>

          <Link to="/news" className="news-home__archive">
            مشاهده همه اخبار
            <span>←</span>
          </Link>
        </div>

        <div className="news-home__grid">

          <NewsCard article={featured} featured />

          <div className="news-home__latest">
            <div className="news-home__latest-title">
              <span />
              آخرین اخبار
            </div>

            {latest.slice(0, 3).map((article) => (
              <NewsCard
                key={article.id}
                article={article}
              />
            ))}
          </div>

        </div>

        <div className="news-home__bottom">
          <span>ANAR UNIVERSITY · NEWS CENTER</span>

          <Link to="/news">
            ورود به مرکز اخبار دانشگاه ↗
          </Link>
        </div>

      </div>
    </section>
  );
}

export default NewsSection;