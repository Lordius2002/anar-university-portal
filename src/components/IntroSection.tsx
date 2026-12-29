
function IntroSection() {
  return (
    <section className="intro" id="about">
      <div>
        <span className="section-label">ABOUT ANAR UNIVERSITY</span>

        <h2>
          بیش از دو دهه
          <br />
          همراه مسیر دانش.
        </h2>
      </div>

      <div className="intro-text">
        <p>
          دانشگاه آزاد اسلامی واحد انار فعالیت خود را در سال ۱۳۷۹
          با ۱۷ دانشجو آغاز کرد. این مجموعه با توسعه امکانات آموزشی،
          پژوهشی و رفاهی، امروز به یکی از مراکز آموزش عالی شهرستان
          انار تبدیل شده است.
        </p>

        <a
          href="https://anar.iau.ir/fa/page/64/تاریخچه-دانشگاه"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          مطالعه تاریخچه دانشگاه ←
        </a>
      </div>

      <div className="intro-stats">
        <div>
          <strong>۱۳۷۹</strong>
          <span>سال آغاز فعالیت</span>
        </div>

        <div>
          <strong>۴۱</strong>
          <span>هکتار مساحت زمین</span>
        </div>

        <div>
          <strong>۸</strong>
          <span>ساختمان فعال</span>
        </div>

        <div>
          <strong>۷۵</strong>
          <span>رشته تحصیلی</span>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
