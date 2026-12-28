
import { Link } from "react-router-dom";
import { useNewsItems } from "../../data/useNews";
import { getCategories } from "../../data/categoryStorage";

function AdminPage() {
  const newsItems = useNewsItems(true);
  const categories = getCategories();

  const publishedNews = newsItems.filter(
    (item) => item.status === "published"
  );

  const draftNews = newsItems.filter(
    (item) => item.status === "draft"
  );

  const latestNews = [...newsItems].reverse().slice(0, 5);

  const stats = [
    {
      title: "مجموع اخبار",
      value: newsItems.length,
      icon: "📰",
    },
    {
      title: "اخبار منتشرشده",
      value: publishedNews.length,
      icon: "🌐",
    },
    {
      title: "پیش‌نویس‌ها",
      value: draftNews.length,
      icon: "📝",
    },
    {
      title: "دسته‌بندی‌ها",
      value: categories.length,
      icon: "📂",
    },
  ];

  return (
    <div className="admin-dashboard-content">

      <section className="admin-welcome">
        <div>
          <span>ANAR UNIVERSITY PORTAL</span>
          <h2>خوش آمدید 👋</h2>
          <p>
            به پنل مدیریت وب‌سایت دانشگاه آزاد اسلامی واحد انار خوش آمدید.
          </p>
        </div>

        <div className="admin-welcome-mark">A</div>
      </section>

      <section className="admin-stats">
        {stats.map((stat) => (
          <article className="admin-stat-card" key={stat.title}>
            <div className="admin-stat-icon">{stat.icon}</div>
            <span>{stat.title}</span>
            <strong>{stat.value}</strong>
          </article>
        ))}
      </section>

      <section className="admin-dashboard-section">
        <div className="admin-dashboard-section-title">
          <div>
            <span>CONTENT MANAGEMENT</span>
            <h2>دسترسی سریع</h2>
          </div>
        </div>

        <div className="admin-quick-actions">
          <Link to="/admin/news/new" className="admin-quick-card">
            <span>✚</span>
            <strong>افزودن خبر جدید</strong>
            <small>ثبت و انتشار اخبار دانشگاه</small>
          </Link>

          <Link to="/admin/news" className="admin-quick-card">
            <span>📰</span>
            <strong>مدیریت اخبار</strong>
            <small>ویرایش و حذف اخبار</small>
          </Link>

          <Link to="/admin/categories" className="admin-quick-card">
            <span>📂</span>
            <strong>دسته‌بندی‌ها</strong>
            <small>مدیریت موضوعات خبری</small>
          </Link>

          <Link to="/admin/media" className="admin-quick-card">
            <span>🖼️</span>
            <strong>کتابخانه تصاویر</strong>
            <small>مدیریت تصاویر سایت</small>
          </Link>

          <Link to="/admin/menus" className="admin-quick-card">
            <span>☷</span>
            <strong>مدیریت منوها</strong>
            <small>تنظیم منوهای وب‌سایت</small>
          </Link>
        </div>
      </section>

      <section className="admin-dashboard-section">
        <div className="admin-dashboard-section-title">
          <div>
            <span>RECENT CONTENT</span>
            <h2>آخرین اخبار ثبت‌شده</h2>
          </div>

          <Link to="/admin/news">مشاهده همه ←</Link>
        </div>

        <div className="admin-recent-news">
          {latestNews.length > 0 ? (
            latestNews.map((news) => (
              <article className="admin-recent-news-item" key={news.id}>
                <div>
                  <strong>{news.title}</strong>
                  <span>
                    {news.category} · {news.date}
                  </span>
                </div>

                <div className="admin-recent-news-actions">
                  <span
                    className={
                      news.status === "published"
                        ? "admin-status-published"
                        : "admin-status-draft"
                    }
                  >
                    {news.status === "published"
                      ? "منتشرشده"
                      : "پیش‌نویس"}
                  </span>

                  <Link to={`/admin/news/edit/${news.id}`}>
                    ویرایش
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <p className="admin-dashboard-empty">
              هنوز خبری ثبت نشده است.
            </p>
          )}
        </div>
      </section>

      <section className="admin-content-card">
        <div>
          <h3>وضعیت محتوای وب‌سایت</h3>
          <p>
            در حال حاضر {publishedNews.length} خبر منتشرشده و{" "}
            {draftNews.length} پیش‌نویس در سیستم وجود دارد.
          </p>
        </div>

        <Link to="/admin/news/new">
          ثبت خبر جدید ←
        </Link>
      </section>

    </div>
  );
}

export default AdminPage;
