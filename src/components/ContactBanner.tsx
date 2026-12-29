function ContactBanner() {
  return (
    <section className="contact-section" id="contact" dir="rtl">
      <div className="contact-section__header">
        <span className="section-label">GET IN TOUCH</span>
        <h2>راه‌های ارتباط با دانشگاه</h2>
        <p>
          برای دریافت اطلاعات بیشتر درباره خدمات، رشته‌ها و فرصت‌های آموزشی
          دانشگاه آزاد اسلامی واحد انار با ما در ارتباط باشید.
        </p>
      </div>

      <div className="contact-section__grid">
        <div className="contact-section__card">
          <span className="contact-section__icon">✉</span>
          <h3>ارتباط الکترونیکی</h3>
          <p>برای مکاتبات و ارسال درخواست‌های خود از طریق ایمیل اقدام کنید.</p>
          <a href="mailto:" className="contact-section__link">
            ارسال ایمیل <span>←</span>
          </a>
        </div>

        <div className="contact-section__card">
          <span className="contact-section__icon">⌖</span>
          <h3>موقعیت دانشگاه</h3>
          <p>برای مشاهده موقعیت دانشگاه آزاد اسلامی واحد انار روی نقشه کلیک کنید.</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=دانشگاه+آزاد+اسلامی+واحد+انار"
            target="_blank"
            rel="noreferrer"
            className="contact-section__link"
          >
            مشاهده روی نقشه <span>←</span>
          </a>
        </div>

        <div className="contact-section__card">
          <span className="contact-section__icon">⌂</span>
          <h3>وب‌سایت دانشگاه</h3>
          <p>از طریق وب‌سایت، تازه‌ترین اخبار و اطلاعیه‌های دانشگاه را دنبال کنید.</p>
          <a href="/" className="contact-section__link">
            صفحه اصلی <span>←</span>
          </a>
        </div>
      </div>

      <div className="contact-section__bottom">
        <div>
          <span>ANAR UNIVERSITY</span>
          <h3>آینده را با هم می‌سازیم.</h3>
        </div>
        <a href="/#home" className="contact-section__button">
          بازگشت به ابتدای سایت <span>↑</span>
        </a>
      </div>
    </section>
  );
}

export default ContactBanner;