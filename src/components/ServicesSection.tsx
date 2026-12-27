const services = [
  ["01", "سامانه آموزشی", "دسترسی به خدمات آموزشی و دانشجویی"],
  ["02", "دانشکده‌ها", "آشنایی با گروه‌ها و حوزه‌های آموزشی"],
  ["03", "رشته‌های تحصیلی", "مشاهده رشته‌ها و مقاطع تحصیلی"],
  ["04", "فرم‌ها و آیین‌نامه‌ها", "دسترسی به فرم‌ها و دستورالعمل‌ها"],
];

function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <div>
          <span className="section-label">UNIVERSITY SERVICES</span>
          <h2>خدمات و دسترسی سریع</h2>
        </div>

        <span className="muted-text">
          دسترسی آسان به خدمات دانشگاه
        </span>
      </div>

      <div className="services-grid">
        {services.map(([number, title, description]) => (
          <a href="#" className="service-card" key={number}>
            <span className="service-number">{number}</span>

            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>

            <span className="service-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;