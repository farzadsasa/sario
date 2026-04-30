/**
 * page.tsx — Storefront home page.
 *
 * Pure UI component — no data fetching, no side-effects.
 * All product/category data is static; replace with API calls
 * or a CMS integration when ready.
 */

export default function Home() {

  /* ── Static product catalogue ─────────────────────────────────────── */

  const products = [
    { id: 1,  name: "Merino Wool Overshirt",   price: 189,  category: "Tops",       badge: "New",      color: "#d4c5b0" },
    { id: 2,  name: "Tapered Cargo Trousers",  price: 145,  category: "Bottoms",    badge: "",         color: "#8c7b6b" },
    { id: 3,  name: "Leather Tote Bag",        price: 310,  category: "Bags",       badge: "Sold Out", color: "#2c2420" },
    { id: 4,  name: "Low-Top Canvas Sneakers", price: 98,   category: "Footwear",   badge: "",         color: "#e8e0d5" },
    { id: 5,  name: "Ribbed Cotton Knit",      price: 79,   category: "Tops",       badge: "New",      color: "#b5a898" },
    { id: 6,  name: "Wide-Leg Linen Pants",    price: 132,  category: "Bottoms",    badge: "",         color: "#c8bfb0" },
    { id: 7,  name: "Structured Crossbody",    price: 224,  category: "Bags",       badge: "New",      color: "#6b5c50" },
    { id: 8,  name: "Suede Chelsea Boots",     price: 265,  category: "Footwear",   badge: "",         color: "#5c4a3c" },
  ];

  const categories = ["All", "Tops", "Bottoms", "Bags", "Footwear"];

  const editorial = [
    { label: "SS 2025 Collection", heading: "Quiet Luxury\nRedefined", cta: "Explore" },
    { label: "Essentials",         heading: "Built to\nLast",          cta: "Shop Now" },
  ];

  return (
    <div
      className="min-h-screen bg-[#f5f2ee] text-[#1a1714]"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
    >

      {/* ── Announcement bar ──────────────────────────────────────────── */}
      <div className="bg-[#1a1714] text-[#f5f2ee] text-center text-[11px] tracking-widest uppercase py-2.5 px-4">
        Free shipping on orders over $150 &nbsp;·&nbsp; Easy 30-day returns
      </div>

      {/* ── Navigation ────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 bg-[#f5f2ee]/90 backdrop-blur-sm border-b border-[#1a1714]/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Left nav */}
          <nav
            className="hidden md:flex items-center gap-7 text-xs tracking-widest uppercase"
            style={{ fontFamily: "system-ui, sans-serif", letterSpacing: "0.12em" }}
          >
            <a href="#" className="text-[#1a1714]/60 hover:text-[#1a1714] transition-colors">Shop</a>
            <a href="#" className="text-[#1a1714]/60 hover:text-[#1a1714] transition-colors">Collections</a>
            <a href="#" className="text-[#1a1714]/60 hover:text-[#1a1714] transition-colors">About</a>
          </nav>

          {/* Wordmark — centered absolutely */}
          <span className="text-xl tracking-[0.3em] uppercase font-bold absolute left-1/2 -translate-x-1/2">
            Maison&nbsp;Offre
          </span>

          {/* Right icons */}
          <div className="flex items-center gap-4 ml-auto">
            <button className="p-1.5 rounded-md hover:bg-[#1a1714]/8 transition-colors" aria-label="Search">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                <circle cx="7" cy="7" r="5" stroke="#1a1714" strokeWidth="1.4"/>
                <path d="M11 11l4 4" stroke="#1a1714" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="p-1.5 rounded-md hover:bg-[#1a1714]/8 transition-colors" aria-label="Wishlist">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                <path d="M8.5 14S2 10.5 2 5.5a3.5 3.5 0 0 1 6.5-1.8A3.5 3.5 0 0 1 15 5.5C15 10.5 8.5 14 8.5 14z" stroke="#1a1714" strokeWidth="1.4" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="relative p-1.5 rounded-md hover:bg-[#1a1714]/8 transition-colors" aria-label="Cart">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                <path d="M1 1h2l2 9h8l1.5-5.5H4.5" stroke="#1a1714" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="7.5" cy="14" r="1" fill="#1a1714"/>
                <circle cx="12" cy="14" r="1" fill="#1a1714"/>
              </svg>
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#1a1714] text-[#f5f2ee] text-[8px] flex items-center justify-center" style={{ fontFamily: "system-ui" }}>
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Editorial hero grid ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-8 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {editorial.map(({ label, heading, cta }, i) => (
          <div
            key={label}
            className={`relative overflow-hidden rounded-2xl flex flex-col justify-end p-8 min-h-[360px] cursor-pointer group ${i === 0 ? "bg-[#2c2420]" : "bg-[#8c7b6b]"}`}
          >
            {/* Subtle noise texture overlay */}
            <div
              className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/50 block mb-3" style={{ fontFamily: "system-ui, sans-serif" }}>
                {label}
              </span>
              <h2 className="text-3xl font-bold text-white leading-tight mb-5 whitespace-pre-line">
                {heading}
              </h2>
              <button className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-white border border-white/40 rounded-full px-5 py-2.5 hover:bg-white hover:text-[#1a1714] transition-all" style={{ fontFamily: "system-ui, sans-serif" }}>
                {cta}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 5h8M5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* ── Category filter tabs ──────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-2 flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`px-4 py-1.5 rounded-full text-xs transition-all ${
                i === 0
                  ? "bg-[#1a1714] text-[#f5f2ee]"
                  : "text-[#1a1714]/50 hover:text-[#1a1714] hover:bg-[#1a1714]/8"
              }`}
              style={{ fontFamily: "system-ui, sans-serif", letterSpacing: "0.04em" }}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#1a1714]/40 hidden sm:block" style={{ fontFamily: "system-ui, sans-serif" }}>
          {products.length} items
        </span>
      </div>

      {/* ── Product grid ─────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.map((product) => (
            <article key={product.id} className="group cursor-pointer">

              {/* Product image placeholder */}
              <div
                className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 flex items-center justify-center"
                style={{ backgroundColor: product.color }}
              >
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="opacity-20">
                  <rect x="12" y="8" width="32" height="40" rx="4" fill="white"/>
                  <circle cx="28" cy="22" r="6" fill="white" fillOpacity=".6"/>
                  <rect x="16" y="34" width="24" height="3" rx="1.5" fill="white" fillOpacity=".4"/>
                  <rect x="20" y="40" width="16" height="3" rx="1.5" fill="white" fillOpacity=".3"/>
                </svg>

                {/* Badge */}
                {product.badge && (
                  <span
                    className={`absolute top-2.5 left-2.5 text-[9px] font-semibold px-2 py-0.5 rounded-full tracking-wide ${
                      product.badge === "New"      ? "bg-[#f5f2ee] text-[#1a1714]"
                      : product.badge === "Sold Out" ? "bg-[#1a1714]/70 text-white"
                      : "bg-amber-100 text-amber-800"
                    }`}
                    style={{ fontFamily: "system-ui, sans-serif" }}
                  >
                    {product.badge}
                  </span>
                )}

                {/* Quick-add hover overlay */}
                <div className="absolute inset-0 bg-[#1a1714]/0 group-hover:bg-[#1a1714]/20 transition-colors flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
                  <button
                    className="text-[10px] tracking-widest uppercase bg-[#f5f2ee] text-[#1a1714] px-4 py-2 rounded-full font-semibold hover:bg-white transition-all"
                    style={{ fontFamily: "system-ui, sans-serif" }}
                  >
                    Quick Add
                  </button>
                </div>
              </div>

              {/* Product info */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="block text-[10px] text-[#1a1714]/40 mb-0.5 tracking-wide" style={{ fontFamily: "system-ui, sans-serif" }}>
                    {product.category}
                  </span>
                  <h2 className="text-sm text-[#1a1714] leading-snug">{product.name}</h2>
                </div>
                <span className="text-sm font-semibold text-[#1a1714] shrink-0 mt-4" style={{ fontFamily: "system-ui, sans-serif" }}>
                  ${product.price}
                </span>
              </div>

              {/* Colour swatches — decorative */}
              <div className="flex gap-1 mt-2">
                {["#d4c5b0", "#2c2420", "#8c7b6b"].map((c) => (
                  <span key={c} className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                ))}
              </div>

            </article>
          ))}
        </div>
      </main>

      {/* ── Trust badges ─────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-10 border-t border-[#1a1714]/10 mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: "✦", title: "Free Shipping",     desc: "On orders over $150"  },
            { icon: "↩", title: "Easy Returns",      desc: "30-day return window" },
            { icon: "◈", title: "Secure Checkout",   desc: "Encrypted payments"   },
            { icon: "❋", title: "Sustainably Made",  desc: "Ethical production"   },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center gap-1.5 py-5">
              <span className="text-xl text-[#1a1714]/25 mb-1">{icon}</span>
              <span className="text-xs font-semibold text-[#1a1714] tracking-wide" style={{ fontFamily: "system-ui, sans-serif" }}>{title}</span>
              <span className="text-[11px] text-[#1a1714]/40" style={{ fontFamily: "system-ui, sans-serif" }}>{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="bg-[#1a1714] text-[#f5f2ee] px-6 py-10">
        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-base tracking-[0.3em] uppercase font-bold mb-3">Maison Offre</span>
              <p className="text-xs text-white/40 leading-6" style={{ fontFamily: "system-ui, sans-serif" }}>
                Contemporary fashion for the thoughtful wardrobe. Quality over quantity, always.
              </p>
            </div>

            {[
              { heading: "Shop",    links: ["New Arrivals", "Tops", "Bottoms", "Bags", "Footwear"] },
              { heading: "Help",    links: ["Sizing Guide", "Shipping", "Returns", "Contact Us"]   },
              { heading: "Company", links: ["About", "Sustainability", "Careers", "Press"]         },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <span className="block text-[10px] tracking-widest uppercase text-white/30 mb-4" style={{ fontFamily: "system-ui, sans-serif" }}>
                  {heading}
                </span>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-xs text-white/50 hover:text-white/90 transition-colors" style={{ fontFamily: "system-ui, sans-serif" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/25" style={{ fontFamily: "system-ui, sans-serif" }}>
            <span>© 2025 Maison Offre. All rights reserved.</span>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white/60 transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white/60 transition-colors">Cookie Settings</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
