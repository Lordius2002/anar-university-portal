function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          دانشگاه آزاد اسلامی واحد انار
        </div>

        <h1>
          دانش، آغاز
          <br />
          <span>مسیر ساختن آینده است.</span>
        </h1>

        <p>
          محیطی برای یادگیری، رشد، نوآوری و ساختن فردایی بهتر.
          به دانشگاه آزاد اسلامی واحد انار خوش آمدید.
        </p>

        <div className="hero-actions">
          <a href="#about" className="button-primary">
            آشنایی با دانشگاه <span>←</span>
          </a>
          <a href="#services" className="button-outline">
            مشاهده خدمات
          </a>
        </div>

        <div className="hero-caption">
          <span>LEARN</span>
          <span>GROW</span>
          <span>CREATE</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />

        <div className="visual-center">
          <span>ANAR</span>
          <strong>دانشگاه</strong>
          <small>آینده از اینجا آغاز می‌شود</small>
        </div>

        <div className="floating-card card-top">
          <span>01</span>
          <strong>آموزش</strong>
          <small>مسیر یادگیری</small>
        </div>

        <div className="floating-card card-bottom">
          <span>02</span>
          <strong>پژوهش</strong>
          <small>مرزهای نوآوری</small>
        </div>

        <span className="visual-star">✳</span>
      </div>

      <div className="hero-index">01 / 04</div>
    </section>
  );
}

export default Hero;