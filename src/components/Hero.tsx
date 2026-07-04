import { ArrowRight, ShoppingBag } from "lucide-react";

/* ---------- shared design tokens (match Shop.jsx / Navbar.jsx / Categories.jsx) ---------- */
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
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
    .f-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .f-body { font-family: 'Inter', sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
  `}</style>
);

function Hero() {
  return (
    <section className="f-body pt-36 pb-24" style={{ background: COLOR.paper }}>
      {FONTS}

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left side */}
        <div>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full f-mono text-xs uppercase tracking-wider"
            style={{ background: COLOR.ink, color: COLOR.brass }}
          >
            <ShoppingBag size={15} />
            New Collection — 2026
          </span>

          <h1
            className="mt-7 f-display text-5xl lg:text-6xl leading-[1.08]"
            style={{ color: COLOR.ink, fontWeight: 600 }}
          >
            Discover your
            <br />
            <span style={{ color: COLOR.brassDeep }}>perfect style</span>
          </h1>

          <p className="mt-6 text-lg leading-8 max-w-md" style={{ color: COLOR.slate }}>
            Explore premium fashion, electronics and lifestyle products,
            chosen for quality — with fast worldwide delivery.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <button
              className="flex items-center gap-2 transition px-7 py-4 rounded-xl f-body font-medium text-sm"
              style={{ background: COLOR.ink, color: "#FFFFFF" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = COLOR.brassDeep)}
              onMouseLeave={(e) => (e.currentTarget.style.background = COLOR.ink)}
            >
              Shop Now
              <ArrowRight size={18} />
            </button>

            <button
              className="transition px-7 py-4 rounded-xl f-body font-medium text-sm"
              style={{ border: `1px solid ${COLOR.line}`, color: COLOR.inkSoft }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = COLOR.brass;
                e.currentTarget.style.color = COLOR.brassDeep;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = COLOR.line;
                e.currentTarget.style.color = COLOR.inkSoft;
              }}
            >
              Explore
            </button>
          </div>

          {/* trust markers */}
          <div className="flex gap-8 mt-12">
            <div>
              <p className="f-display text-2xl" style={{ color: COLOR.ink, fontWeight: 600 }}>12k+</p>
              <p className="f-mono text-[10px] uppercase tracking-wider mt-1" style={{ color: COLOR.slate }}>
                Happy customers
              </p>
            </div>
            <div>
              <p className="f-display text-2xl" style={{ color: COLOR.ink, fontWeight: 600 }}>4.9</p>
              <p className="f-mono text-[10px] uppercase tracking-wider mt-1" style={{ color: COLOR.slate }}>
                Average rating
              </p>
            </div>
            <div>
              <p className="f-display text-2xl" style={{ color: COLOR.ink, fontWeight: 600 }}>30+</p>
              <p className="f-mono text-[10px] uppercase tracking-wider mt-1" style={{ color: COLOR.slate }}>
                Countries shipped
              </p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="relative">
          <div
            className="absolute -inset-4 rounded-[2rem] -z-10"
            style={{ background: COLOR.line, opacity: 0.5 }}
          />

          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900"
            alt="Model wearing featured seasonal collection"
            className="rounded-3xl object-cover w-full"
            style={{ boxShadow: "0 30px 60px -25px rgba(20,22,28,0.4)" }}
          />

          {/* price ticket — signature element shared with the shop grid */}
          <div
            className="absolute bottom-6 left-6 flex items-stretch rounded-xl overflow-hidden"
            style={{ boxShadow: "0 12px 24px -12px rgba(20,22,28,0.4)" }}
          >
            <div className="flex items-center gap-3 pl-5 pr-6 py-4" style={{ background: COLOR.ink }}>
              <span className="block rounded-full" style={{ width: 7, height: 7, background: COLOR.paper }} />
              <div>
                <h3 className="f-display text-xl" style={{ color: "#FFFFFF", fontWeight: 600 }}>
                  $199
                </h3>
                <p className="f-mono text-[10px] uppercase tracking-wider mt-0.5" style={{ color: COLOR.brass }}>
                  Premium Collection
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;