import { useState } from "react";
import { Search, Heart, ShoppingCart, User, Menu, X, Code2 } from "lucide-react";
import { Link } from "react-router-dom";

/* ---------- shared design tokens (match Shop.jsx) ---------- */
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
  `}</style>
);

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 w-full z-50 f-body backdrop-blur-xl"
      style={{
        background: "rgba(246,244,239,0.92)",
        borderBottom: `1px solid ${COLOR.line}`,
      }}
    >
      {FONTS}

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: COLOR.ink }}
          >
            <Code2 style={{ color: COLOR.brass }} size={22} />
          </div>

          <div>
            <h1 className="f-display text-xl leading-none" style={{ color: COLOR.ink, fontWeight: 600 }}>
              DevStore
            </h1>
            <p
              className="f-mono text-[10px] uppercase tracking-[0.15em] mt-1"
              style={{ color: COLOR.slate }}
            >
              Premium Shopping
            </p>
          </div>
        </Link>

        {/* Search */}
        <div className="hidden lg:flex w-full max-w-[420px] relative">
          <input
            type="text"
            placeholder="Search products…"
            className="w-full rounded-full py-3 pl-5 pr-12 outline-none text-sm f-body transition"
            style={{
              border: `1px solid ${COLOR.line}`,
              background: "#FFFFFF",
              color: COLOR.inkSoft,
            }}
            onFocus={(e) => (e.target.style.borderColor = COLOR.brass)}
            onBlur={(e) => (e.target.style.borderColor = COLOR.line)}
          />
          <Search
            className="absolute right-4 top-1/2 -translate-y-1/2"
            size={18}
            style={{ color: COLOR.slate }}
          />
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex gap-8 f-body text-sm font-medium shrink-0">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative py-1 transition"
              style={{ color: COLOR.inkSoft }}
              onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.brassDeep)}
              onMouseLeave={(e) => (e.currentTarget.style.color = COLOR.inkSoft)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            className="relative transition"
            style={{ color: COLOR.inkSoft }}
            aria-label="Wishlist"
          >
            <Heart size={21} />
            <span
              className="absolute -top-2 -right-2 text-white w-4.5 h-4.5 rounded-full text-[10px] flex items-center justify-center f-mono"
              style={{ background: COLOR.brassDeep, width: 18, height: 18 }}
            >
              2
            </span>
          </button>

          <button
            className="relative transition"
            style={{ color: COLOR.inkSoft }}
            aria-label="Cart"
          >
            <ShoppingCart size={21} />
            <span
              className="absolute -top-2 -right-2 text-white rounded-full text-[10px] flex items-center justify-center f-mono"
              style={{ background: COLOR.ink, width: 18, height: 18 }}
            >
              3
            </span>
          </button>

          <button
            className="hidden md:flex w-10 h-10 rounded-full items-center justify-center transition"
            style={{ background: COLOR.paper, border: `1px solid ${COLOR.line}`, color: COLOR.inkSoft }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = COLOR.ink;
              e.currentTarget.style.color = "#FFFFFF";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = COLOR.paper;
              e.currentTarget.style.color = COLOR.inkSoft;
            }}
            aria-label="Account"
          >
            <User size={19} />
          </button>

          <button
            className="lg:hidden"
            style={{ color: COLOR.inkSoft }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{ borderTop: `1px solid ${COLOR.line}`, background: COLOR.paper }}
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search products…"
              className="w-full rounded-full py-3 pl-5 pr-12 outline-none text-sm f-body"
              style={{ border: `1px solid ${COLOR.line}`, background: "#FFFFFF", color: COLOR.inkSoft }}
            />
            <Search
              className="absolute right-4 top-1/2 -translate-y-1/2"
              size={18}
              style={{ color: COLOR.slate }}
            />
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="f-body text-sm font-medium py-1"
              style={{ color: COLOR.inkSoft }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;