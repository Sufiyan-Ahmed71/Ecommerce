import { ArrowRight, Plus } from "lucide-react";

/* ---------- shared design tokens (match Shop.jsx / Navbar.jsx / Hero.jsx / Categories.jsx) ---------- */
const COLOR = {
  ink: "#14161C",
  paper: "#F6F4EF",
  line: "#E4E0D6",
  brass: "#A8792E",
  brassDeep: "#8C6323",
  slate: "#6B6F76",
  inkSoft: "#33363D",
};

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
    .f-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .f-body { font-family: 'Inter', sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
    .fp-card { border: 1px solid #E4E0D6; transition: border-color .3s, transform .3s; }
    .fp-card:hover { border-color: #A8792E; transform: translateY(-4px); }
    .fp-add { background: #14161C; color: #FFFFFF; transition: background .25s; }
    .fp-add:hover { background: #8C6323; }
  `}</style>
);

const products = [
  { name: "Nike Sneakers", price: "$129", id: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { name: "Smart Watch", price: "$249", id: 2, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
  { name: "Headphones", price: "$199", id: 3, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
  { name: "Gaming Laptop", price: "$1499", id: 4, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" },
];

function FeaturedProducts() {
  return (
    <section className="py-20 f-body" style={{ background: COLOR.paper }}>
      {FONTS}

      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="f-mono text-xs uppercase tracking-[0.2em]" style={{ color: COLOR.brassDeep }}>
              Handpicked
            </span>
            <h2 className="f-display text-4xl mt-2" style={{ color: COLOR.ink, fontWeight: 600 }}>
              Featured Products
            </h2>
          </div>

          <button
            className="flex items-center gap-1.5 text-sm font-medium transition"
            style={{ color: COLOR.inkSoft }}
            onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.brassDeep)}
            onMouseLeave={(e) => (e.currentTarget.style.color = COLOR.inkSoft)}
          >
            View All
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="fp-card rounded-3xl overflow-hidden" style={{ background: "#FFFFFF" }}>
              <div className="h-64 overflow-hidden" style={{ background: COLOR.paper }}>
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>

              <div className="p-6">
                <h3 className="f-display text-lg" style={{ color: COLOR.ink, fontWeight: 600 }}>
                  {product.name}
                </h3>

                <p className="f-mono text-lg mt-2" style={{ color: COLOR.brassDeep }}>
                  {product.price}
                </p>

                <button className="fp-add mt-5 w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium">
                  <Plus size={16} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;