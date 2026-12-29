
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
          src="/images/university-gate.webp"
          alt="سردر دانشگاه آزاد اسلامی واحد انار"
        />

        <div className="hero-premium__image-label">
          دانشگاه آزاد اسلامی واحد انار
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
