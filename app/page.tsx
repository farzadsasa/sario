export default function Home() {
  const products = [
    { id: 1, name: "کتونی اسپرت", price: "۱٬۲۵۰٬۰۰۰", category: "کفش", badge: "پرفروش" },
    { id: 2, name: "تی‌شرت ساده", price: "۳۸۰٬۰۰۰", category: "پوشاک", badge: "" },
    { id: 3, name: "کیف دوشی", price: "۸۹۰٬۰۰۰", category: "اکسسوری", badge: "جدید" },
    { id: 4, name: "شلوار جین", price: "۶۵۰٬۰۰۰", category: "پوشاک", badge: "" },
    { id: 5, name: "عینک آفتابی", price: "۴۲۰٬۰۰۰", category: "اکسسوری", badge: "جدید" },
    { id: 6, name: "کاپشن زمستانی", price: "۱٬۸۰۰٬۰۰۰", category: "پوشاک", badge: "" },
  ];

  const categories = ["همه", "پوشاک", "کفش", "اکسسوری"];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans" dir="rtl">
      <header className="sticky top-0 z-10 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">دیجی‌مد</span>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">فروشگاه</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">درباره ما</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">تماس</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="جستجو">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="7.5" cy="7.5" r="5.5" stroke="#71717a" strokeWidth="1.5"/>
                <path d="M12 12l3.5 3.5" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="relative p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="سبد خرید">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M1 1h2.5l2 9h9l1.5-6H5" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="8" cy="15" r="1" fill="#71717a"/>
                <circle cx="13" cy="15" r="1" fill="#71717a"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <section className="bg-zinc-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col items-center text-center gap-4">
          <span className="text-xs font-medium uppercase tracking-widest text-zinc-400">کلکسیون بهاره ۱۴۰۴</span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">استایل خودت رو پیدا کن</h1>
          <p className="text-zinc-400 max-w-sm text-sm leading-7">
            جدیدترین محصولات فصل با بهترین قیمت، ارسال رایگان برای خریدهای بالای ۵۰۰ هزار تومان
          </p>
          <a href="#products" className="mt-2 inline-flex items-center gap-2 rounded-full bg-white text-zinc-900 px-6 py-2.5 text-sm font-semibold hover:bg-zinc-100 transition-colors">
            مشاهده محصولات
          </a>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 pt-8 flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button key={cat} className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${cat === "همه" ? "bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 border-zinc-900 font-medium" : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"}`}>
            {cat}
          </button>
        ))}
      </div>

      <main id="products" className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
          {products.map((product) => (
            <article key={product.id} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer">
              <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect x="8" y="14" width="32" height="22" rx="3" stroke="#d4d4d8" strokeWidth="1.5"/>
                  <circle cx="24" cy="25" r="7" stroke="#d4d4d8" strokeWidth="1.5"/>
                  <circle cx="24" cy="25" r="3" fill="#e4e4e7"/>
                  <circle cx="38" cy="16" r="3" stroke="#d4d4d8" strokeWidth="1.5"/>
                </svg>
                {product.badge && (
                  <span className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${product.badge === "جدید" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" : "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"}`}>
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-3 sm:p-4 flex flex-col gap-1">
                <span className="text-[11px] text-zinc-400">{product.category}</span>
                <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{product.name}</h2>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {product.price} <span className="text-xs font-normal text-zinc-400">تومان</span>
                  </span>
                  <button className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 hover:bg-zinc-700 transition-colors font-medium">
                    افزودن
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <section className="max-w-5xl mx-auto px-6 py-10 border-t border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: "🚚", title: "ارسال سریع", desc: "تحویل ۲ تا ۵ روز کاری" },
            { icon: "↩️", title: "بازگشت آسان", desc: "۷ روز ضمانت بازگشت" },
            { icon: "🔒", title: "پرداخت امن", desc: "درگاه معتبر بانکی" },
            { icon: "🎁", title: "بسته‌بندی رایگان", desc: "برای هدیه دادن" },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center gap-1 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{title}</span>
              <span className="text-xs text-zinc-400">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 px-6 py-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <span>© ۱۴۰۴ دیجی‌مد · تمامی حقوق محفوظ است</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">قوانین و مقررات</a>
            <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">حریم خصوصی</a>
            <a href="#" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">تماس با ما</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
