// محصولات نمونه - به راحتی قابل ویرایش و افزودن
const products = [
  {
    id: 1,
    name: "لجر نانو ایکس",
    category: "ledger",
    price: 4590000,
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=600&fit=crop",
    description: "کیف پول سخت‌افزاری بلوتوثی با پشتیبانی از بیش از ۵۵۰۰ ارز دیجیتال. صفحه‌نمایش بزرگ و امنیت پیشرفته.",
    badge: "پرفروش"
  },
  {
    id: 2,
    name: "تریزور مدل تی",
    category: "trezor",
    price: 5890000,
    image: "https://images.unsplash.com/photo-1639763481486-277d0d3b5e6a?w=600&h=600&fit=crop",
    description: "کیف پول لمسی پیشرفته با صفحه‌نمایش رنگی. مناسب برای کاربران حرفه‌ای و نگهداری امن دارایی‌ها.",
    badge: "جدید"
  },
  {
    id: 3,
    name: "لجر نانو اس پلاس",
    category: "ledger",
    price: 2790000,
    image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=600&h=600&fit=crop",
    description: "نسخه اقتصادی و قدرتمند لجر با پشتیبانی گسترده از کوین‌ها و توکن‌ها. ایده‌آل برای شروع.",
    badge: null
  },
  {
    id: 4,
    name: "تریزور وان",
    category: "trezor",
    price: 2490000,
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020b?w=600&h=600&fit=crop",
    description: "کیف پول کلاسیک و قابل اعتماد. طراحی ساده و امنیت اثبات‌شده برای نگهداری بیت‌کوین و آلت‌کوین‌ها.",
    badge: null
  },
  {
    id: 5,
    name: "لجر استکس",
    category: "ledger",
    price: 12990000,
    image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=600&h=600&fit=crop",
    description: "پرچمدار لجر با صفحه‌نمایش منحنی E Ink. تجربه کاربری لوکس و شخصی‌سازی پیشرفته.",
    badge: "لوکس"
  },
  {
    id: 6,
    name: "کولدکارد ام‌کی۴",
    category: "other",
    price: 6890000,
    image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=600&h=600&fit=crop",
    description: "کیف پول متن‌باز با تمرکز حداکثری روی امنیت بیت‌کوین. مناسب برای کاربران پیشرفته.",
    badge: "امنیتی"
  },
  {
    id: 7,
    name: "لجر فلکس",
    category: "ledger",
    price: 8490000,
    image: "https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=600&h=600&fit=crop",
    description: "صفحه‌نمایش لمسی بزرگ و مقاوم. ترکیب زیبایی و عملکرد برای مدیریت روزانه دارایی‌ها.",
    badge: null
  },
  {
    id: 8,
    name: "تریزور سیف ۳",
    category: "trezor",
    price: 4190000,
    image: "https://images.unsplash.com/photo-1622630998477-20aa15577d76?w=600&h=600&fit=crop",
    description: "نسل جدید تریزور با امنیت کوانتومی و طراحی مدرن. مناسب برای نگهداری بلندمدت.",
    badge: "پیشنهادی"
  }
];

const categories = [
  { id: "all", name: "همه محصولات" },
  { id: "ledger", name: "لجر" },
  { id: "trezor", name: "تریزور" },
  { id: "other", name: "سایر برندها" }
];

// فرمت قیمت به تومان
function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}
