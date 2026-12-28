
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

if (error) {
  setError(error.message);
  return;
}

    navigate("/admin");
  }

  return (
    <main className="login-page" dir="rtl">
      <form className="login-card" onSubmit={handleLogin}>
        <div className="login-logo">A</div>

        <h1>ورود به پنل مدیریت</h1>
        <p>دانشگاه آزاد اسلامی واحد انار</p>

        <label htmlFor="email">ایمیل مدیر</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="ایمیل خود را وارد کنید"
          required
        />

        <label htmlFor="password">رمز عبور</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="رمز عبور خود را وارد کنید"
          required
        />

        {error && <div className="login-error">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? "در حال ورود..." : "ورود به پنل"}
        </button>

        <Link to="/">بازگشت به وب‌سایت</Link>
      </form>
    </main>
  );
}

export default LoginPage;
