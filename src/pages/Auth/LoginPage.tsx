
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AUTH_KEY = "anar-admin-login";

function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (username === "admin" && password === "admin") {
      localStorage.setItem(AUTH_KEY, "true");
      navigate("/admin", { replace: true });
      return;
    }

    setError("نام کاربری یا رمز عبور اشتباه است.");
  }

  return (
    <main className="login-page" dir="rtl">
      <div className="login-decoration login-decoration--one" />
      <div className="login-decoration login-decoration--two" />

      <form className="login-card" onSubmit={handleLogin}>
        <div className="login-brand">
          <div className="login-logo">
            <img
              src="/images/azad-logo.png"
              alt="لوگوی دانشگاه آزاد اسلامی"
            />
          </div>

          <span>ANAR UNIVERSITY</span>
        </div>

        <div className="login-heading">
          <span className="login-eyebrow">ADMINISTRATION PANEL</span>
          <h1>خوش آمدید</h1>
          <p>برای ورود به پنل مدیریت اطلاعات خود را وارد کنید.</p>
        </div>

        <div className="login-form-group">
          <label htmlFor="username">نام کاربری</label>
          <div className="login-input-wrapper">
            <span className="login-input-icon">♙</span>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="نام کاربری خود را وارد کنید"
              autoComplete="username"
              required
            />
          </div>
        </div>

        <div className="login-form-group">
          <label htmlFor="password">رمز عبور</label>
          <div className="login-input-wrapper">
            <span className="login-input-icon">◇</span>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="رمز عبور خود را وارد کنید"
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="login-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "مخفی کردن رمز" : "نمایش رمز"}
            >
              {showPassword ? "مخفی" : "نمایش"}
            </button>
          </div>
        </div>

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}

        <button type="submit" className="login-submit">
          ورود به پنل مدیریت
          <span>←</span>
        </button>

        <div className="login-footer">
          <Link to="/">بازگشت به وب‌سایت</Link>
          <span>دانشگاه آزاد اسلامی واحد انار</span>
        </div>
      </form>

      <div className="login-copyright">
        ANAR UNIVERSITY · MANAGEMENT SYSTEM
      </div>
    </main>
  );
}

export default LoginPage;
