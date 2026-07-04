import { Truck, ShieldCheck, RefreshCcw } from "lucide-react";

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
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
    .f-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .f-body { font-family: 'Inter', sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
    .wcu-card { border: 1px solid #E4E0D6; transition: border-color .3s, transform .3s; }
    .wcu-card:hover { border-color: #A8792E; transform: translateY(-4px); }
  `}</style>
);

function WhyChooseUs() {
  const features = [
    { icon: Truck, title: "Free Shipping", text: "On all orders over $100" },
    { icon: ShieldCheck, title: "Secure Payment", text: "100% protected checkout" },
    { icon: RefreshCcw, title: "Easy Returns", text: "30 days return policy" },
  ];

  return (
    <section className="py-20 f-body" style={{ background: "#FFFFFF" }}>
      {FONTS}

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-6">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="wcu-card text-center rounded-3xl p-10"
              style={{ background: COLOR.paper }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ background: COLOR.ink }}
              >
                <Icon size={26} style={{ color: COLOR.brass }} />
              </div>

              <h3 className="f-display text-xl" style={{ color: COLOR.ink, fontWeight: 600 }}>
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm" style={{ color: COLOR.slate }}>
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WhyChooseUs;