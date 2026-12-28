
export type NewsItem = {
  id: string;
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readingTime: string;
  body: string[];
  status: "published" | "draft";
};

export const newsItems: NewsItem[] = [
  {
    id: "1",
    slug: "academic-notice",
    category: "اطلاعیه آموزشی",
    date: "۱۴۰۵/۱۰/۰۶",
    title: "اطلاع‌رسانی امور آموزشی دانشگاه",
    excerpt:
      "آخرین اطلاعات و راهنمایی‌های مربوط به امور آموزشی دانشجویان واحد انار.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85",
    readingTime: "۲ دقیقه",
    status: "published",
    body: [
      "این مطلب صرفاً یک محتوای آزمایشی برای طراحی و آزمایش سیستم اخبار پورتال دانشگاه است.",
      "در نسخه نهایی، مسئول روابط عمومی یا مدیر مجاز سایت می‌تواند عنوان، متن، تصویر، دسته‌بندی و تاریخ انتشار این مطلب را از پنل مدیریت تغییر دهد.",
      "اطلاعات واقعی دانشگاه پس از تأیید و دریافت مجوز، در سامانه قرار خواهند گرفت.",
    ],
  },
  {
    id: "2",
    slug: "university-research",
    category: "پژوهش و فناوری",
    date: "۱۴۰۵/۱۰/۰۴",
    title: "توسعه فعالیت‌های پژوهشی و علمی",
    excerpt:
      "معرفی ظرفیت‌های پژوهشی، فعالیت‌های علمی و فرصت‌های تازه برای دانشجویان.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
    readingTime: "۳ دقیقه",
    status: "published",
    body: [
      "این یک محتوای نمونه برای نمایش صفحه جزئیات خبر است.",
      "در نسخه واقعی، گزارش‌های پژوهشی و اطلاعات تأییدشده دانشگاه در این قسمت منتشر می‌شوند.",
    ],
  },
  {
    id: "3",
    slug: "student-services",
    category: "خدمات دانشجویی",
    date: "۱۴۰۵/۱۰/۰۲",
    title: "معرفی خدمات الکترونیکی دانشجویان",
    excerpt:
      "راهنمای دسترسی به سامانه‌ها و خدمات الکترونیکی دانشگاه.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    readingTime: "۲ دقیقه",
    status: "published",
    body: [
      "این مطلب آزمایشی است و برای بررسی نحوه نمایش اخبار در پورتال تهیه شده است.",
      "لینک‌ها و راهنماهای رسمی دانشگاه بعداً توسط مدیر محتوا اضافه می‌شوند.",
    ],
  },
  {
    id: "4",
    slug: "campus-events",
    category: "رویدادهای دانشگاه",
    date: "۱۴۰۵/۰۹/۲۸",
    title: "رویدادها و برنامه‌های دانشگاهی",
    excerpt:
      "بخش اختصاصی معرفی همایش‌ها، برنامه‌ها و فعالیت‌های دانشگاهی.",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85",
    readingTime: "۲ دقیقه",
    status: "published",
    body: [
      "این صفحه برای آزمایش ساختار رویدادها و اخبار ایجاد شده است.",
    ],
  },
];
