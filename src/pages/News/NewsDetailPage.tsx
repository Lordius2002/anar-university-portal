
import { Link, useParams } from "react-router-dom";
import "../../components/News/News.css";
import "./NewsDetail.css";
import { useNewsItems } from "../../data/useNews";

function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
const newsItems = useNewsItems();
  const article = newsItems.find((item) => item.slug === slug);

  if (!article) {
    return (
      <main className="news-detail-new" dir="rtl">
        <div className="news-detail-new__missing">
          <span>404 · NEWS NOT FOUND</span>
          <h1>خبر موردنظر پیدا نشد.</h1>
          <Link to="/news">بازگشت به آرشیو اخبار ←</Link>
        </div>
      </main>
    );
  }

  const relatedNews = newsItems
    .filter(
      (item) =>
        item.id !== article.id &&
        item.category === article.category
    )
    .slice(0, 3);

  return (
    <main className="news-detail-new" dir="rtl">
      <div className="news-detail-new__top">
        <div className="news-detail-new__breadcrumb">
          <Link to="/">صفحه اصلی</Link>
          <span>/</span>
          <Link to="/news">اخبار دانشگاه</Link>
          <span>/</span>
          <span>{article.category}</span>
        </div>

        <Link to="/news" className="news-detail-new__back">
          بازگشت به اخبار
          <span>←</span>
        </Link>
      </div>

      <article className="news-detail-new__article">
        <header className="news-detail-new__header">
          <span className="news-detail-new__category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="news-detail-new__excerpt">
            {article.excerpt}
          </p>

          <div className="news-detail-new__meta">
            <span>ANAR UNIVERSITY</span>
            <span className="news-detail-new__dot" />
            <time>{article.date}</time>
            <span className="news-detail-new__dot" />
            <span>{article.readingTime} مطالعه</span>
          </div>
        </header>

        <figure className="news-detail-new__figure">
          <img src={article.image} alt={article.title} />
          <figcaption>
            اخبار و اطلاع‌رسانی دانشگاه آزاد اسلامی واحد انار
          </figcaption>
        </figure>

        <div className="news-detail-new__layout">
          <div className="news-detail-new__body">
            <div className="news-detail-new__body-heading">
              <span>NEWS ARTICLE</span>
              <h2>شرح خبر</h2>
            </div>

            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="news-detail-new__end">
              <span />
              پایان خبر
              <span />
            </div>
          </div>

          <aside className="news-detail-new__sidebar">
            <div className="news-detail-new__sidebar-card">
              <span className="news-detail-new__sidebar-label">
                ANAR UNIVERSITY
              </span>
              <h3>همراه اخبار دانشگاه باشید</h3>
              <p>
                تازه‌ترین اطلاعیه‌ها و رویدادهای دانشگاه را در مرکز اخبار
                دنبال کنید.
              </p>
              <Link to="/news">
                مشاهده همه اخبار
                <span>←</span>
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {relatedNews.length > 0 && (
        <section className="news-detail-new__related">
          <div className="news-detail-new__related-heading">
            <div>
              <span>KEEP READING</span>
              <h2>اخبار مرتبط</h2>
            </div>
            <Link to="/news">آرشیو اخبار ←</Link>
          </div>

          <div className="news-detail-new__related-grid">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.slug}`}
                className="news-detail-new__related-card"
              >
                <img src={item.image} alt={item.title} />
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <small>{item.date}</small>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default NewsDetailPage;
