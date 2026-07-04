import { Send } from "lucide-react";

/* ---------- shared design tokens ---------- */
const COLOR = {
  ink: "#14161C",
  paper: "#F6F4EF",
  line: "#E4E0D6",
  brass: "#A8792E",
  brassDeep: "#8C6323",
  slate: "#9CA0AA",
};

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
    .f-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .f-body { font-family: 'Inter', sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
    .nl-input { border: 1px solid transparent; transition: box-shadow .25s; }
    .nl-input:focus { box-shadow: 0 0 0 2px #A8792E; }
    .nl-btn { background: #A8792E; transition: background .25s; }
    .nl-btn:hover { background: #8C6323; }
  `}</style>
);

function Newsletter() {
  return (
    <section className="py-24 f-body" style={{ background: COLOR.ink }}>
      {FONTS}

      <div className="max-w-5xl mx-auto px-8 text-center">
        <span className="f-mono text-xs uppercase tracking-[0.2em]" style={{ color: COLOR.brass }}>
          The mailing list
        </span>

        <h2 className="f-display text-5xl mt-4" style={{ color: "#FFFFFF", fontWeight: 700 }}>
          Stay Updated
        </h2>

        <p className="mt-5 text-lg" style={{ color: COLOR.slate }}>
          Subscribe to receive exclusive offers, discounts and new arrivals.
        </p>

        <form
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="nl-input w-full sm:w-[420px] px-6 py-4 rounded-xl outline-none text-sm f-body"
            style={{ background: "#FFFFFF", color: "#14161C" }}
          />

          <button
            type="submit"
            className="nl-btn flex items-center justify-center gap-2 text-white px-8 py-4 rounded-xl text-sm font-medium"
          >
            Subscribe
            <Send size={17} />
          </button>
        </form>

        <p className="f-mono text-[10px] uppercase tracking-wider mt-5" style={{ color: "#6B6F76" }}>
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}

export default Newsletter;