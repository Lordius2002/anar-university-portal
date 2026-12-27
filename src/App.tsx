import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import IntroSection from "./components/IntroSection";
import ServicesSection from "./components/ServicesSection";
import NewsSection from "./components/NewsSection";
import ContactBanner from "./components/ContactBanner";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="site" dir="rtl">
      <Header />

      <main>
        <Hero />
        <IntroSection />
        <ServicesSection />
        <NewsSection />
        <ContactBanner />
      </main>

      <Footer />
    </div>
  );
}

export default App;