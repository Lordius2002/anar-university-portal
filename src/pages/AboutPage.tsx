
import "./AboutPage.css";

function AboutPage() {
  return (
    <main className="about-page" dir="rtl">

      <section className="about-hero">
        <div className="about-hero-content">
          <span>دانشگاه آزاد اسلامی واحد انار</span>
          <h1>معرفی واحد انار</h1>
          <p>
            آشنایی با تاریخچه، فعالیت‌های آموزشی،
            امکانات و ساختار دانشگاه آزاد اسلامی واحد انار
          </p>
        </div>

        <img
          src="/images/university-gate.webp"
          alt="سردر دانشگاه آزاد اسلامی واحد انار"
        />
      </section>

      <section className="about-history">
        <div className="about-section-heading">
          <span>ABOUT THE UNIVERSITY</span>
          <h2>تاریخچه دانشگاه</h2>
        </div>

        <div className="about-history-content">
          <p>
            دانشگاه آزاد اسلامی واحد انار فعالیت خود را در سال ۱۳۷۹
            با پذیرش ۱۷ دانشجو در دو رشته ادبیات فارسی و آموزش ابتدایی
            آغاز کرد. فعالیت اولیه دانشگاه در یک ساختمان استیجاری
            انجام می‌شد.
          </p>

          <p>
            در ادامه توسعه این واحد دانشگاهی، زمینی به مساحت ۴۱ هکتار
            در جنوب غرب شهرستان انار برای توسعه مجموعه در نظر گرفته شد.
            همچنین با حمایت و مشارکت خیر نیک‌اندیش، آقای علی‌اکبر امین،
            ساخت نخستین ساختمان دانشگاه آغاز شد.
          </p>

          <p>
            بر اساس اطلاعات منتشرشده در وب‌سایت رسمی دانشگاه،
            این مجموعه دارای ساختمان‌های فعال در حوزه‌های آموزشی،
            پژوهشی و رفاهی است و رشته‌های تحصیلی را در مقاطع مختلف
            ارائه می‌کند.
          </p>
        </div>
      </section>

      <section className="about-facts">
        <div className="about-section-heading">
          <span>UNIVERSITY AT A GLANCE</span>
          <h2>دانشگاه در یک نگاه</h2>
        </div>

        <div className="about-facts-grid">
          <div className="about-fact">
            <strong>۱۳۷۹</strong>
            <span>سال آغاز فعالیت</span>
          </div>

          <div className="about-fact">
            <strong>۱۷</strong>
            <span>تعداد دانشجویان در آغاز فعالیت</span>
          </div>

          <div className="about-fact">
            <strong>۴۱</strong>
            <span>هکتار مساحت زمین دانشگاه</span>
          </div>

          <div className="about-fact">
            <strong>۸</strong>
            <span>ساختمان فعال طبق اطلاعات سایت رسمی</span>
          </div>

          <div className="about-fact">
            <strong>۷۵</strong>
            <span>رشته تحصیلی طبق اطلاعات سایت رسمی</span>
          </div>
        </div>
      </section>

      <section className="about-source">
        <h2>منبع اطلاعات</h2>
        <p>
          اطلاعات تاریخی و آماری این صفحه بر اساس محتوای منتشرشده
          در وب‌سایت رسمی دانشگاه آزاد اسلامی واحد انار تنظیم شده است.
        </p>

        <a
          href="https://anar.iau.ir/fa/page/64/تاریخچه-دانشگاه"
          target="_blank"
          rel="noreferrer"
        >
          مشاهده تاریخچه در وب‌سایت رسمی دانشگاه ←
        </a>
      </section>

    </main>
  );
}

export default AboutPage;
