
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  getMediaItems,
  addMediaItem,
  deleteMediaItem,
} from "../../data/mediaStorage";
import type { MediaItem } from "../../data/mediaStorage";
import "./AdminMediaPage.css";

function AdminMediaPage() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(getMediaItems);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function handleUpload() {
    if (!selectedFile) {
      alert("ابتدا یک تصویر انتخاب کنید.");
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      alert("فقط فایل تصویری مجاز است.");
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      alert("حجم تصویر نباید بیشتر از ۲ مگابایت باشد.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        alert("خواندن تصویر انجام نشد.");
        return;
      }

      const newItem: MediaItem = {
        id: crypto.randomUUID(),
        name: selectedFile.name,
        url: reader.result,
        createdAt: new Date().toLocaleDateString("fa-IR"),
      };

      try {
        addMediaItem(newItem);
        setMediaItems(getMediaItems());
        setSelectedFile(null);

        const input = document.getElementById(
          "media-file-input"
        ) as HTMLInputElement | null;

        if (input) input.value = "";
      } catch {
        alert("ذخیره تصویر انجام نشد. فضای ذخیره‌سازی مرورگر کافی نیست.");
      }
    };

    reader.onerror = () => {
      alert("خواندن تصویر با خطا مواجه شد.");
    };

    reader.readAsDataURL(selectedFile);
  }

  function handleDelete(id: string, name: string) {
    const confirmed = window.confirm(
      `تصویر «${name}» حذف شود؟`
    );

    if (!confirmed) return;

    deleteMediaItem(id);
    setMediaItems(getMediaItems());
  }

  return (
    <div className="admin-media-page" dir="rtl">
      <header className="admin-media-header">
        <div>
          <span>ANAR UNIVERSITY / MEDIA</span>
          <h1>کتابخانه تصاویر</h1>
          <p>مدیریت تصاویر و فایل‌های رسانه‌ای وب‌سایت</p>
        </div>

        <Link to="/admin" className="admin-media-back">
          بازگشت به داشبورد
        </Link>
      </header>

      <section className="admin-media-upload">
        <div>
          <h2>بارگذاری تصویر جدید</h2>
          <p>فرمت‌های تصویری، حداکثر حجم ۲ مگابایت</p>
        </div>

        <div className="admin-media-upload-controls">
          <input
            id="media-file-input"
            type="file"
            accept="image/*"
            onChange={(event) =>
              setSelectedFile(event.target.files?.[0] ?? null)
            }
          />

          <button onClick={handleUpload}>
            بارگذاری تصویر
          </button>
        </div>

        {selectedFile && (
          <span className="admin-media-selected">
            فایل انتخاب‌شده: {selectedFile.name}
          </span>
        )}
      </section>

      <section className="admin-media-library">
        <div className="admin-media-title">
          <h2>تصاویر ذخیره‌شده</h2>
          <span>{mediaItems.length} تصویر</span>
        </div>

        {mediaItems.length > 0 ? (
          <div className="admin-media-grid">
            {mediaItems.map((item) => (
              <article className="admin-media-card" key={item.id}>
                <img src={item.url} alt={item.name} />

                <div className="admin-media-info">
                  <strong title={item.name}>{item.name}</strong>
                  <span>{item.createdAt}</span>

                  <button
                    onClick={() => handleDelete(item.id, item.name)}
                  >
                    حذف تصویر
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="admin-media-empty">
            <span>▧</span>
            <h3>کتابخانه تصاویر خالی است</h3>
            <p>برای شروع، اولین تصویر خود را بارگذاری کنید.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminMediaPage;
