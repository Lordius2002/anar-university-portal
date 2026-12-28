
import { useState } from "react";
import { getCategories } from "../../data/categoryStorage";
import { getMediaItems } from "../../data/mediaStorage";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  addNewsItem,
  getNewsItems,
  updateNewsItem,
} from "../../data/newsStorage";
import type { NewsItem } from "../../data/news";
import "./AdminNewsForm.css";

function AdminNewsForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const categories = getCategories();
  const mediaItems = getMediaItems();

  const existingNews = id
    ? getNewsItems().find((item) => item.id === id)
    : undefined;

  const [title, setTitle] = useState(existingNews?.title ?? "");
  const [category, setCategory] = useState(
    existingNews?.category ?? "اطلاعیه آموزشی"
  );
  const [date, setDate] = useState(existingNews?.date ?? "");
  const [excerpt, setExcerpt] = useState(existingNews?.excerpt ?? "");
  const [body, setBody] = useState(
    existingNews?.body.join("\n") ?? ""
  );
  const [image, setImage] = useState(existingNews?.image ?? "");
  const [status, setStatus] = useState<"published" | "draft">(
    existingNews?.status ?? "published"
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newsItem: NewsItem = {
      id: existingNews?.id ?? crypto.randomUUID(),
      slug: existingNews?.slug ?? `news-${Date.now()}`,
      title: title.trim(),
      category,
      date: date.trim(),
      excerpt: excerpt.trim(),
      image: image.trim(),
      readingTime: existingNews?.readingTime ?? "۲ دقیقه",
      status,
      body: body
        .split("\n")
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
    };

    try {
      if (existingNews) {
        updateNewsItem(newsItem);
        alert("خبر با موفقیت ویرایش شد.");
      } else {
        addNewsItem(newsItem);
        alert("خبر با موفقیت ذخیره شد.");
      }

      navigate("/admin/news");
    } catch {
      alert("ذخیره خبر انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کنید.");
    }
  }

  if (id && !existingNews) {
    return (
      <div className="admin-form-page" dir="rtl">
        <h1>خبر موردنظر پیدا نشد.</h1>
        <Link to="/admin/news" className="admin-form-back">
  ← بازگشت به مدیریت اخبار
</Link>
      </div>
    );
  }

  return (
    <div className="admin-form-page" dir="rtl">
      <header className="admin-form-header">
        <div>
          <span>ANAR UNIVERSITY / CONTENT</span>
          <h1>{existingNews ? "ویرایش خبر" : "افزودن خبر جدید"}</h1>
          <p>
            {existingNews
              ? "اطلاعات خبر را ویرایش کنید."
              : "اطلاعات خبر جدید دانشگاه را وارد کنید."}
          </p>
        </div>

        <Link to="/admin/news" className="admin-form-back">
          بازگشت به اخبار
        </Link>
      </header>

      <form className="admin-news-form" onSubmit={handleSubmit}>
        <section className="admin-form-card">
          <h2>اطلاعات اصلی خبر</h2>

          <label>
            عنوان خبر
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="عنوان خبر را وارد کنید"
              required
            />
          </label>

          <div className="admin-form-grid">
            <label>
              دسته‌بندی
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              تاریخ انتشار
              <div className="admin-date-control">
                <input
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  placeholder="۱۴۰۵/۱۰/۰۶"
                  required
                />
                <button
                  type="button"
                  onClick={() => {
                    const today = new Date();
                    const formattedDate = new Intl.DateTimeFormat(
                      "fa-IR-u-nu-latn",
                      {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                      }
                    ).format(today);

                    setDate(formattedDate);
                  }}
                >
                  امروز
                </button>
              </div>
            </label>
          </div>

          <label>
            خلاصه خبر
            <textarea
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              placeholder="خلاصه کوتاهی از خبر..."
              rows={3}
              required
            />
          </label>
        </section>

        <section className="admin-form-card">
          <h2>محتوای خبر</h2>

          <label>
            متن کامل خبر
            <textarea
              className="admin-form-body"
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="متن کامل خبر را بنویسید."
              rows={10}
              required
            />
          </label>
        </section>

        <section className="admin-form-card">
          <h2>تصویر خبر</h2>

          <label>
            انتخاب از کتابخانه تصاویر
            <select
              value={mediaItems.some((item) => item.url === image) ? image : ""}
              onChange={(event) => setImage(event.target.value)}
            >
              <option value="">انتخاب تصویر از کتابخانه...</option>
              {mediaItems.map((item) => (
                <option key={item.id} value={item.url}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            یا واردکردن آدرس تصویر
            <input
              type="url"
              value={image}
              onChange={(event) => setImage(event.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </label>

          {image && (
            <div className="admin-form-preview">
              <img src={image} alt="پیش‌نمایش تصویر خبر" />
            </div>
          )}

          {mediaItems.length === 0 && (
            <p>هنوز تصویری در کتابخانه ثبت نشده است.</p>
          )}

          <Link to="/admin/media">
            رفتن به کتابخانه تصاویر
          </Link>
        </section>

        <section className="admin-form-card">
          <h2>وضعیت انتشار</h2>

          <label>
            وضعیت خبر
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as "published" | "draft")
              }
            >
              <option value="published">منتشرشده</option>
              <option value="draft">پیش‌نویس</option>
            </select>
          </label>
        </section>

        <div className="admin-form-actions">
          <Link to="/admin/news" className="admin-form-cancel">
            انصراف
          </Link>

          <button type="submit">
            {existingNews ? "ذخیره تغییرات" : "ثبت خبر"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminNewsForm;
