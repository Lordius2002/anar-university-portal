import { Link } from "react-router-dom";
import type { NewsItem } from "../../data/news";

type Props = {
  article: NewsItem;
  featured?: boolean;
};

function NewsCard({ article, featured = false }: Props) {
  return (
    <article
      className={`news-card-v2 ${
        featured ? "news-card-v2--featured" : ""
      }`}
    >
      <Link
        to={`/news/${article.slug}`}
        className="news-card-v2__link"
      >
        <div className="news-card-v2__image">
          <img src={article.image} alt="" loading="lazy" />

          <span className="news-card-v2__category">
            {article.category}
          </span>
        </div>

        <div className="news-card-v2__content">
          <div className="news-card-v2__meta">
            <time>{article.date}</time>
            <span>{article.readingTime} مطالعه</span>
          </div>

          <h3>{article.title}</h3>

          <p>{article.excerpt}</p>

          <span className="news-card-v2__read">
            ادامه مطلب
            <span>←</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export default NewsCard;