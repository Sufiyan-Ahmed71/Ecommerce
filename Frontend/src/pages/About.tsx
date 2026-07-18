import { Target, Eye, Sparkles } from "lucide-react";

/* ---------- shared design tokens ---------- */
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
    .ab-card { border: 1px solid #E4E0D6; transition: border-color .3s, transform .3s; }
    .ab-card:hover { border-color: #A8792E; transform: translateY(-4px); }
  `}</style>
);

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "Deliver high-quality products at fair prices, backed by a shopping experience that respects your time.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "Become one of the world's most trusted online shopping platforms — one honest order at a time.",
  },
  {
    icon: Sparkles,
    title: "Why Choose Us",
    text: "Fast shipping, secure payment, easy returns, and a support team that actually answers.",
  },
];

const stats = [
  { value: "2018", label: "Founded" },
  { value: "12k+", label: "Happy customers" },
  { value: "30+", label: "Countries shipped" },
  { value: "4.9", label: "Average rating" },
];

function About() {
  return (
    <section className="min-h-screen f-body pt-36 pb-24" style={{ background: COLOR.paper }}>
      {FONTS}

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="h-px w-8" style={{ background: COLOR.brass }} />
          <span className="f-mono text-xs tracking-[0.2em] uppercase" style={{ color: COLOR.brassDeep }}>
            About DevStore
          </span>
          <span className="h-px w-8" style={{ background: COLOR.brass }} />
        </div>

        <h1
          className="f-display text-5xl text-center leading-tight"
          style={{ color: COLOR.ink, fontWeight: 600 }}
        >
          Good products, chosen
          <br />
          with care.
        </h1>

        <p className="mt-7 text-lg text-center max-w-2xl mx-auto leading-8" style={{ color: COLOR.slate }}>
          DevStore started as a small edit of things worth owning. We still
          run it that way — premium quality, fast delivery, and a customer
          service team that treats every order like it matters.
        </p>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="ab-card rounded-2xl p-8" style={{ background: "#FFFFFF" }}>
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: COLOR.ink }}
                >
                  <Icon size={24} style={{ color: COLOR.brass }} />
                </div>

                <h2 className="f-display text-xl mb-3" style={{ color: COLOR.ink, fontWeight: 600 }}>
                  {item.title}
                </h2>

                <p className="leading-7 text-sm" style={{ color: COLOR.slate }}>
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats strip */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 rounded-2xl p-10"
          style={{ background: COLOR.ink }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="f-display text-3xl" style={{ color: "#FFFFFF", fontWeight: 600 }}>
                {stat.value}
              </p>
              <p
                className="f-mono text-[10px] uppercase tracking-wider mt-2"
                style={{ color: COLOR.brass }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;