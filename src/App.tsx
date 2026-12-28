
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import type { Session } from "@supabase/supabase-js";

import { supabase } from "./lib/supabase";
import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import IntroSection from "./components/IntroSection";
import ServicesSection from "./components/ServicesSection";
import NewsSection from "./components/News/NewsSection";
import ContactBanner from "./components/ContactBanner";
import Footer from "./components/Footer";

import AdminPage from "./pages/Admin/AdminPage";
import AdminNewsPage from "./pages/Admin/AdminNewsPage";
import AdminNewsForm from "./pages/Admin/AdminNewsForm";
import AdminCategoriesPage from "./pages/Admin/AdminCategoriesPage";
import AdminMediaPage from "./pages/Admin/AdminMediaPage";
import AdminMenusPage from "./pages/Admin/AdminMenusPage";
import AdminLayout from "./pages/Admin/AdminLayout";

import NewsPage from "./pages/News/NewsPage";
import NewsDetailPage from "./pages/News/NewsDetailPage";
import LoginPage from "./pages/Auth/LoginPage";

function RequireAuth({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session);
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "50px" }}>
      در حال بررسی ورود...
    </p>;
  }

const adminUserId = import.meta.env.VITE_ADMIN_USER_ID;

const isAdmin = session?.user.id === adminUserId;

return isAdmin
  ? children
  : <Navigate to="/login" replace />;
}

function HomePage() {
  return (
    <main>
      <Hero />
      <IntroSection />
      <ServicesSection />
      <NewsSection />
      <ContactBanner />
    </main>
  );
}

function WebsiteLayout() {
  return (
    <div className="site" dir="rtl">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:slug" element={<NewsDetailPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<AdminPage />} />
          <Route path="news" element={<AdminNewsPage />} />
          <Route path="news/new" element={<AdminNewsForm />} />
          <Route path="news/edit/:id" element={<AdminNewsForm />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="media" element={<AdminMediaPage />} />
          <Route path="menus" element={<AdminMenusPage />} />
        </Route>

        <Route path="*" element={<WebsiteLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
