import { Laptop, Shirt, Smartphone, Watch, Headphones, Sofa } from "lucide-react";

/* ---------- shared design tokens (match Shop.jsx / Navbar.jsx) ---------- */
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
    .cat-card .cat-title { color: #14161C; transition: color .3s; }
    .cat-card .cat-count { color: #6B6F76; transition: color .3s; }
    .cat-card:hover .cat-title { color: #FFFFFF; }
    .cat-card:hover .cat-count { color: #D8CBB0; }
  `}</style>
);

const categories = [
  { name: "Electronics", icon: Laptop, count: "128 items" },
  { name: "Fashion", icon: Shirt, count: "94 items" },
  { name: "Mobiles", icon: Smartphone, count: "61 items" },
  { name: "Accessories", icon: Watch, count: "77 items" },
  { name: "Audio", icon: Headphones, count: "45 items" },
  { name: "Furniture", icon: Sofa, count: "33 items" },
];

function Categories() {
  return (
    <section className="py-20 f-body" style={{ background: "#FFFFFF" }}>
      {FONTS}

      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center gap-3 mb-4 justify-center">
          <span className="h-px w-8" style={{ background: COLOR.brass }} />
          <span
            className="f-mono text-xs tracking-[0.2em] uppercase"
            style={{ color: COLOR.brassDeep }}
          >
            Browse the edit
          </span>
          <span className="h-px w-8" style={{ background: COLOR.brass }} />
        </div>

        <div className="text-center mb-14">
          <h2 className="f-display text-4xl" style={{ color: COLOR.ink, fontWeight: 600 }}>
            Shop by Category
          </h2>
          <p className="mt-3" style={{ color: COLOR.slate }}>
            Find products from your favorite categories.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                className="cat-card rounded-2xl p-7 text-center transition duration-300 cursor-pointer"
                style={{
                  background: COLOR.paper,
                  border: `1px solid ${COLOR.line}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = COLOR.ink;
                  e.currentTarget.style.borderColor = COLOR.ink;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = COLOR.paper;
                  e.currentTarget.style.borderColor = COLOR.line;
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "#FFFFFF", border: `1px solid ${COLOR.line}` }}
                >
                  <Icon size={26} style={{ color: COLOR.brassDeep }} />
                </div>

                <h3 className="cat-title f-display text-base" style={{ fontWeight: 600 }}>
                  {item.name}
                </h3>

                <p className="cat-count f-mono text-[10px] uppercase tracking-wider mt-1.5">
                  {item.count}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;