import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpDown, X, Tag } from "lucide-react";

/* ---------- design tokens ---------- */
const COLOR = {
  ink: "#14161C",       // near-black, hero + text
  paper: "#F6F4EF",     // warm off-white page bg
  card: "#FFFFFF",
  line: "#E4E0D6",      // hairline borders
  brass: "#A8792E",     // accent — brass/ticket gold
  brassDeep: "#8C6323",
  slate: "#6B6F76",     // secondary text
  inkSoft: "#33363D",
};

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
    .f-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .f-body { font-family: 'Inter', sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
  `}</style>
);

/* ---------- data ---------- */
const products = [
  { id: 1, name: "Nike Air Max", category: "Shoes", price: 120, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { id: 2, name: "Gaming Laptop", category: "Electronics", price: 999, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" },
  { id: 3, name: "Apple Watch", category: "Accessories", price: 350, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
  { id: 4, name: "Wireless Headphones", category: "Electronics", price: 199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30?w=600" },
  { id: 5, name: "Premium Hoodie", category: "Fashion", price: 80, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
  { id: 6, name: "iPhone 15", category: "Mobiles", price: 1200, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600" },
  { id: 7, name: "Running Shoes", category: "Shoes", price: 150, image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600" },
  { id: 8, name: "Smart TV", category: "Electronics", price: 850, image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600" },
];

const CATEGORIES = ["All", "Shoes", "Electronics", "Accessories", "Fashion", "Mobiles"];

/* ---------- signature element: a die-cut price ticket ---------- */
function PriceTicket({ price, id }) {
  return (
    <div className="relative inline-flex items-stretch" style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.08))" }}>
      <div
        className="flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-r-md"
        style={{ background: COLOR.ink }}
      >
        {/* perforation hole */}
        <span
          className="block rounded-full"
          style={{ width: 6, height: 6, background: COLOR.paper }}
        />
        <span className="f-mono text-[10px] tracking-wider" style={{ color: "#C9CDD6" }}>
          NO.{String(id).padStart(3, "0")}
        </span>
        <span className="f-display text-base" style={{ color: "#FFFFFF" }}>
          ${price}
        </span>
      </div>
      {/* notch to sell the "ticket" shape */}
      <div
        className="w-2"
        style={{
          background: COLOR.ink,
          clipPath: "polygon(0 50%, 100% 0, 100% 100%)",
        }}
      />
    </div>
  );
}

export default function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    if (search.trim()) {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "low") data.sort((a, b) => a.price - b.price);
    if (sort === "high") data.sort((a, b) => b.price - a.price);

    return data;
  }, [search, category, sort]);

  return (
    <div className="min-h-screen f-body" style={{ background: COLOR.paper }}>
      {FONTS}

      {/* ---------- Hero ---------- */}
      <section style={{ background: COLOR.ink }} className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10" style={{ background: COLOR.brass }} />
            <span
              className="f-mono text-xs tracking-[0.2em] uppercase"
              style={{ color: COLOR.brass }}
            >
              New Arrivals — Summer Edit
            </span>
          </div>

          <h1
            className="f-display text-5xl md:text-6xl leading-[1.05] max-w-2xl"
            style={{ color: "#FFFFFF", fontWeight: 500 }}
          >
            Considered essentials,
            <br />
            chosen well.
          </h1>

          <p className="mt-6 max-w-md text-base" style={{ color: "#9CA0AA" }}>
            A small, rotating edit of footwear, electronics and everyday
            pieces — picked for quality, not just trend.
          </p>
        </div>
      </section>

      {/* ---------- Filter bar ---------- */}
      <section className="max-w-7xl mx-auto px-6">
        <div
          className="-mt-8 rounded-2xl p-5 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between"
          style={{
            background: COLOR.card,
            border: `1px solid ${COLOR.line}`,
            boxShadow: "0 12px 30px -18px rgba(20,22,28,0.35)",
          }}
        >
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: COLOR.slate }}
            />
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl pl-11 pr-9 py-3 outline-none text-sm f-body transition"
              style={{
                border: `1px solid ${COLOR.line}`,
                color: COLOR.inkSoft,
                background: COLOR.paper,
              }}
              onFocus={(e) => (e.target.style.borderColor = COLOR.brass)}
              onBlur={(e) => (e.target.style.borderColor = COLOR.line)}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: COLOR.slate }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex gap-3 flex-wrap items-center">
            {/* Category chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <SlidersHorizontal size={15} style={{ color: COLOR.slate }} />
              {CATEGORIES.map((c) => {
                const active = category === c;
                return (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className="f-mono text-xs uppercase tracking-wide px-3 py-2 rounded-full transition"
                    style={{
                      background: active ? COLOR.ink : "transparent",
                      color: active ? "#FFFFFF" : COLOR.inkSoft,
                      border: `1px solid ${active ? COLOR.ink : COLOR.line}`,
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            {/* Sort */}
            <div
              className="flex items-center gap-2 rounded-xl px-3"
              style={{ border: `1px solid ${COLOR.line}` }}
            >
              <ArrowUpDown size={15} style={{ color: COLOR.slate }} />
              <select
                className="py-2.5 outline-none bg-transparent text-sm f-body"
                style={{ color: COLOR.inkSoft }}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="default">Sort by</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result count */}
        <div className="flex items-center justify-between mt-8 mb-4">
          <p className="f-mono text-xs uppercase tracking-wider" style={{ color: COLOR.slate }}>
            {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
          </p>
        </div>

        {/* ---------- Products ---------- */}
        {filteredProducts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-20">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group rounded-2xl overflow-hidden transition"
                style={{
                  background: COLOR.card,
                  border: `1px solid ${COLOR.line}`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = COLOR.brass)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = COLOR.line)}
              >
                <div className="h-56 overflow-hidden" style={{ background: COLOR.paper }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <span
                    className="f-mono text-[11px] uppercase tracking-wider"
                    style={{ color: COLOR.brassDeep }}
                  >
                    {product.category}
                  </span>

                  <h2
                    className="f-display text-lg mt-1.5 mb-4"
                    style={{ color: COLOR.ink, fontWeight: 500 }}
                  >
                    {product.name}
                  </h2>

                  <PriceTicket price={product.price} id={product.id} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center text-center py-24 mb-20 rounded-2xl"
            style={{ border: `1px dashed ${COLOR.line}` }}
          >
            <Tag size={22} style={{ color: COLOR.slate }} />
            <p className="f-display text-xl mt-4" style={{ color: COLOR.ink }}>
              Nothing matches yet
            </p>
            <p className="text-sm mt-1" style={{ color: COLOR.slate }}>
              Try a different search term or category.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}