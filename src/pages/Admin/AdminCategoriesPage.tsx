
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  getCategories,
  saveCategories,
} from "../../data/categoryStorage";
import {
  getNewsItems,
  saveNewsItems,
} from "../../data/newsStorage";
import "./AdminCategoriesPage.css";

function AdminCategoriesPage() {
  const [categories, setCategories] = useState<string[]>(getCategories);
  const [newCategory, setNewCategory] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

  function handleAdd() {
    const name = newCategory.trim();

    if (!name) return;

    if (categories.includes(name)) {
      alert("این دسته‌بندی قبلاً ثبت شده است.");
      return;
    }

    const updated = [...categories, name];

    setCategories(updated);
    saveCategories(updated);
    setNewCategory("");
  }

  function handleEdit(index: number) {
    const name = editingName.trim();
    const oldName = categories[index];

    if (!name) return;

    if (categories.some((item, i) => i !== index && item === name)) {
      alert("این دسته‌بندی قبلاً وجود دارد.");
      return;
    }

    const updated = categories.map((item, i) =>
      i === index ? name : item
    );

    const updatedNews = getNewsItems().map((news) =>
      news.category === oldName
        ? { ...news, category: name }
        : news
    );

    saveCategories(updated);
    saveNewsItems(updatedNews);

    setCategories(updated);
    setEditingIndex(null);
    setEditingName("");
  }

  function handleDelete(index: number) {
    const categoryToDelete = categories[index];

    if (categoryToDelete === "سایر اخبار") {
      alert("دسته‌بندی سایر اخبار قابل حذف نیست.");
      return;
    }

    const confirmed = window.confirm(
      `دسته‌بندی «${categoryToDelete}» حذف شود؟ خبرهای مربوط به آن به «سایر اخبار» منتقل می‌شوند.`
    );

    if (!confirmed) return;

    const fallbackCategory = "سایر اخبار";

    const updatedCategories = categories.filter(
      (_, i) => i !== index
    );

    if (!updatedCategories.includes(fallbackCategory)) {
      updatedCategories.push(fallbackCategory);
    }

    const updatedNews = getNewsItems().map((news) =>
      news.category === categoryToDelete
        ? { ...news, category: fallbackCategory }
        : news
    );

    saveCategories(updatedCategories);
    saveNewsItems(updatedNews);

    setCategories(updatedCategories);
  }

  return (
    <div className="admin-categories-page" dir="rtl">
      <header className="admin-categories-header">
        <div>
          <span>ANAR UNIVERSITY / CONTENT</span>
          <h1>مدیریت دسته‌بندی‌ها</h1>
          <p>دسته‌بندی اخبار دانشگاه را مدیریت کنید.</p>
        </div>

       <Link to="/admin" className="admin-categories-back">
  ← بازگشت به داشبورد
</Link>
      </header>

      <section className="admin-categories-card">
        <h2>افزودن دسته‌بندی جدید</h2>

        <div className="admin-categories-add">
          <input
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleAdd();
            }}
            placeholder="نام دسته‌بندی جدید..."
          />

          <button onClick={handleAdd}>
            افزودن دسته‌بندی
          </button>
        </div>
      </section>

      <section className="admin-categories-card">
        <div className="admin-categories-title">
          <h2>فهرست دسته‌بندی‌ها</h2>
          <span>{categories.length} دسته‌بندی</span>
        </div>

        <div className="admin-categories-list">
          {categories.map((category, index) => (
            <div
              className="admin-category-item"
              key={`${category}-${index}`}
            >
              {editingIndex === index ? (
                <div className="admin-category-edit">
                  <input
                    value={editingName}
                    onChange={(event) =>
                      setEditingName(event.target.value)
                    }
                    autoFocus
                  />

                  <button onClick={() => handleEdit(index)}>
                    ذخیره
                  </button>

                  <button
                    className="admin-category-cancel"
                    onClick={() => {
                      setEditingIndex(null);
                      setEditingName("");
                    }}
                  >
                    انصراف
                  </button>
                </div>
              ) : (
                <>
                  <span>{category}</span>

                  <div className="admin-category-actions">
                    <button
                      className="admin-category-edit-btn"
                      onClick={() => {
                        setEditingIndex(index);
                        setEditingName(category);
                      }}
                    >
                      ویرایش
                    </button>

                    <button
                      className="admin-category-delete-btn"
                      onClick={() => handleDelete(index)}
                    >
                      حذف
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}

          {categories.length === 0 && (
            <p className="admin-categories-empty">
              هنوز دسته‌بندی‌ای ثبت نشده است.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default AdminCategoriesPage;
