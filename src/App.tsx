
import { useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import IntroSection from "./components/IntroSection";
import ServicesSection from "./components/ServicesSection";
import NewsSection from "./components/News/NewsSection";
import ContactBanner from "./components/ContactBanner";
import Footer from "./components/Footer";

import AboutPage from "./pages/AboutPage";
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

const AUTH_KEY = "anar-admin-login";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const [isLoggedIn] = useState(
    () => localStorage.getItem(AUTH_KEY) === "true"
  );

  return isLoggedIn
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
        <Route path="/about" element={<AboutPage />} />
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
