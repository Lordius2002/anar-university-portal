function Hero() {
  return (
    <section className="hero-premium" id="home">
      <div className="hero-premium__content">
        <div className="hero-premium__eyebrow">
          <span />
          دانشگاه آزاد اسلامی واحد انار
        </div>

        <h1>
          جایی برای
          <br />
          <span>ساختن آینده.</span>
        </h1>

        <p>
          دانش، خلاقیت و نوآوری در کنار یکدیگر.
          مسیر رشد و یادگیری خود را در دانشگاه آزاد
          اسلامی واحد انار آغاز کنید.
        </p>

        <div className="hero-premium__actions">
          <a href="#about" className="hero-premium__primary">
            درباره دانشگاه
            <span>←</span>
          </a>

          <a href="#services" className="hero-premium__secondary">
            خدمات دانشگاه
          </a>
        </div>

        <div className="hero-premium__keywords">
          <span>EDUCATION</span>
          <i />
          <span>RESEARCH</span>
          <i />
          <span>INNOVATION</span>
        </div>
      </div>

      <div className="hero-premium__visual">
        <img
          src="https://images.unsplash.com/photo-1741529189646-056bf8ea92cd?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000"
          alt="تصویر نمونه معماری یک ساختمان دانشگاهی"
        />

        <div className="hero-premium__image-label">
          نمونه تصویر دانشگاهی
        </div>

        <div className="hero-premium__floating">
          <span>ANAR UNIVERSITY</span>
          <strong>آینده از اینجا آغاز می‌شود.</strong>
          <small>دانشگاه آزاد اسلامی واحد انار</small>
        </div>
      </div>

      <div className="hero-premium__decoration" />
    </section>
  );
}

export default Hero;