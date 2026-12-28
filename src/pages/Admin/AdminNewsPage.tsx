
import { Link } from "react-router-dom";
import { useNewsItems } from "../../data/useNews";
import {
  deleteNewsItem,
  toggleNewsStatus,
} from "../../data/newsStorage";
import "./AdminNewsPage.css";

function AdminNewsPage() {
  const newsItems = useNewsItems(true);

  const publishedCount = newsItems.filter(
    (news) => news.status === "published"
  ).length;

  const draftCount = newsItems.filter(
    (news) => news.status === "draft"
  ).length;

  function handleDelete(id: string, title: string) {
    const confirmed = window.confirm(
      `آیا از حذف خبر «${title}» مطمئن هستید؟`
    );

    if (confirmed) {
      deleteNewsItem(id);
    }
  }

  function handleToggleStatus(id: string) {
    toggleNewsStatus(id);
  }

  return (
    <div className="admin-news-page" dir="rtl">
      <header className="admin-news-header">
        <div>
          <span>ANAR UNIVERSITY / CONTENT</span>
          <h1>مدیریت اخبار</h1>
          <p>مشاهده و مدیریت اخبار دانشگاه</p>
        </div>

        <Link to="/admin/news/new" className="admin-news-add">
          + افزودن خبر جدید
        </Link>
      </header>

      <section className="admin-news-summary">
        <div>
          <span>مجموع اخبار</span>
          <strong>{newsItems.length}</strong>
        </div>

        <div>
          <span>منتشرشده</span>
          <strong>{publishedCount}</strong>
        </div>

        <div>
          <span>پیش‌نویس</span>
          <strong>{draftCount}</strong>
        </div>
      </section>

      <section className="admin-news-table-wrap">
        <div className="admin-news-table-title">
          <h2>فهرست اخبار</h2>
          <span>{newsItems.length} مطلب</span>
        </div>

        <div className="admin-news-table-scroll">
          <table className="admin-news-table">
            <thead>
              <tr>
                <th>عنوان خبر</th>
                <th>دسته‌بندی</th>
                <th>تاریخ</th>
                <th>وضعیت انتشار</th>
                <th>شناسه</th>
                <th>عملیات</th>
              </tr>
            </thead>

            <tbody>
              {newsItems.map((news) => (
                <tr key={news.id}>
                  <td>
                    <div className="admin-news-title-cell">
                      <img src={news.image} alt="" />
                      <span>{news.title}</span>
                    </div>
                  </td>

                  <td>{news.category}</td>
                  <td>{news.date}</td>

                  <td>
                    <span
                      className={`admin-news-status ${
                        news.status === "published"
                          ? "published"
                          : "draft"
                      }`}
                    >
                      {news.status === "published"
                        ? "منتشرشده"
                        : "پیش‌نویس"}
                    </span>
                  </td>

                  <td>{news.id}</td>

                  <td>
                    <div className="admin-news-actions">
                      <Link
                        to={`/admin/news/edit/${news.id}`}
                        className="admin-news-edit"
                      >
                        ویرایش
                      </Link>

                      <button
                        type="button"
                        className="admin-news-toggle"
                        onClick={() => handleToggleStatus(news.id)}
                      >
                        {news.status === "published"
                          ? "انتقال به پیش‌نویس"
                          : "انتشار خبر"}
                      </button>

                      <button
                        type="button"
                        className="admin-news-delete"
                        onClick={() =>
                          handleDelete(news.id, news.title)
                        }
                      >
                        حذف
                      </button>

                      {news.status === "published" && (
                        <Link
                          to={`/news/${news.slug}`}
                          className="admin-news-view"
                        >
                          مشاهده
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {newsItems.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    هنوز خبری ثبت نشده است.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Link to="/admin" className="admin-news-back">
        ← بازگشت به داشبورد
      </Link>
    </div>
  );
}

export default AdminNewsPage;
