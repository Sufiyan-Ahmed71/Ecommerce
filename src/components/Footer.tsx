import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Code2 } from "lucide-react";

/* ---------- shared design tokens ---------- */
const COLOR = {
  ink: "#14161C",
  inkPanel: "#1D2028",
  line: "#2B2E37",
  brass: "#C79A4B",
  slate: "#9CA0AA",
  slateSoft: "#6B6F76",
};

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
    .f-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .f-body { font-family: 'Inter', sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
    .ft-link { color: #9CA0AA; transition: color .2s; }
    .ft-link:hover { color: #C79A4B; }
    .ft-social { background: #1D2028; color: #9CA0AA; border: 1px solid #2B2E37; transition: all .25s; }
    .ft-social:hover { background: #C79A4B; color: #14161C; border-color: #C79A4B; }
  `}</style>
);

const companyLinks = ["About", "Careers", "Blog", "Contact"];
const supportLinks = ["Help Center", "Privacy Policy", "Terms & Conditions", "Returns"];
const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
];

function Footer() {
  return (
    <footer className="f-body pt-20 pb-8" style={{ background: COLOR.ink, color: COLOR.slate }}>
      {FONTS}

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: COLOR.inkPanel, border: `1px solid ${COLOR.line}` }}
            >
              <Code2 size={19} style={{ color: COLOR.brass }} />
            </div>
            <h2 className="f-display text-2xl" style={{ color: "#FFFFFF", fontWeight: 600 }}>
              DevStore
            </h2>
          </div>

          <p className="mt-5 leading-7 text-sm max-w-xs">
            Premium online shopping experience with quality products and
            fast, reliable delivery.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="f-mono text-xs uppercase tracking-wider mb-5" style={{ color: "#FFFFFF" }}>
            Company
          </h3>
          <ul className="space-y-3 text-sm">
            {companyLinks.map((label) => (
              <li key={label}>
                <a href="#" className="ft-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="f-mono text-xs uppercase tracking-wider mb-5" style={{ color: "#FFFFFF" }}>
            Support
          </h3>
          <ul className="space-y-3 text-sm">
            {supportLinks.map((label) => (
              <li key={label}>
                <a href="#" className="ft-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="f-mono text-xs uppercase tracking-wider mb-5" style={{ color: "#FFFFFF" }}>
            Follow Us
          </h3>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="ft-social p-3 rounded-xl flex items-center justify-center"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto px-8 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-center"
        style={{ borderTop: `1px solid ${COLOR.line}` }}
      >
        <p className="f-mono text-xs" style={{ color: COLOR.slateSoft }}>
          © 2026 DevStore. All rights reserved.
        </p>
        <p className="f-mono text-xs" style={{ color: COLOR.slateSoft }}>
          Crafted with care, worldwide.
        </p>
      </div>
    </footer>
  );
}

export default Footer;