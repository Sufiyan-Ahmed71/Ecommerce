import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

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
    .ct-card { border: 1px solid #E4E0D6; transition: border-color .3s, transform .3s; }
    .ct-card:hover { border-color: #A8792E; transform: translateY(-3px); }
    .ct-input { border: 1px solid #E4E0D6; transition: border-color .2s; background: #FFFFFF; }
    .ct-input:focus { border-color: #A8792E; outline: none; }
    .ct-submit { background: #14161C; transition: background .25s; }
    .ct-submit:hover { background: #8C6323; }
  `}</style>
);

const info = [
  { icon: MapPin, title: "Visit Us", text: "24 Harbourfront Lane, Karachi, Pakistan" },
  { icon: Phone, title: "Call Us", text: "+92 300 1234567" },
  { icon: Mail, title: "Email Us", text: "hello@devstore.com" },
  { icon: Clock, title: "Working Hours", text: "Mon – Sat, 9am – 7pm" },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="min-h-screen f-body pt-36 pb-24" style={{ background: COLOR.paper }}>
      {FONTS}

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="h-px w-8" style={{ background: COLOR.brass }} />
          <span className="f-mono text-xs tracking-[0.2em] uppercase" style={{ color: COLOR.brassDeep }}>
            Get in Touch
          </span>
          <span className="h-px w-8" style={{ background: COLOR.brass }} />
        </div>

        <h1 className="f-display text-5xl text-center leading-tight" style={{ color: COLOR.ink, fontWeight: 600 }}>
          We'd love to
          <br />
          hear from you.
        </h1>

        <p className="mt-7 text-lg text-center max-w-2xl mx-auto leading-8" style={{ color: COLOR.slate }}>
          Questions about an order, a product, or just want to say hello?
          Send us a message and a real person will get back to you.
        </p>

        {/* Info cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
          {info.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="ct-card rounded-2xl p-6" style={{ background: "#FFFFFF" }}>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: COLOR.ink }}
                >
                  <Icon size={20} style={{ color: COLOR.brass }} />
                </div>
                <h3 className="f-display text-base mb-1.5" style={{ color: COLOR.ink, fontWeight: 600 }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-6" style={{ color: COLOR.slate }}>
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Form + side panel */}
        <div className="grid lg:grid-cols-5 gap-6 mt-8">
          <form
            onSubmit={handleSubmit}
            className="ct-card lg:col-span-3 rounded-2xl p-8 sm:p-10"
            style={{ background: "#FFFFFF" }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center text-center py-16">
                <CheckCircle2 size={40} style={{ color: COLOR.brassDeep }} />
                <h3 className="f-display text-2xl mt-5" style={{ color: COLOR.ink, fontWeight: 600 }}>
                  Message sent
                </h3>
                <p className="mt-2 text-sm max-w-xs" style={{ color: COLOR.slate }}>
                  Thanks for reaching out — we typically reply within one
                  business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-6 text-sm font-medium"
                  style={{ color: COLOR.brassDeep }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="f-display text-2xl mb-6" style={{ color: COLOR.ink, fontWeight: 600 }}>
                  Send a message
                </h2>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="f-mono text-[10px] uppercase tracking-wider" style={{ color: COLOR.slate }}>
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="ct-input w-full rounded-xl px-4 py-3 mt-2 text-sm"
                      style={{ color: COLOR.inkSoft }}
                    />
                  </div>

                  <div>
                    <label className="f-mono text-[10px] uppercase tracking-wider" style={{ color: COLOR.slate }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@email.com"
                      className="ct-input w-full rounded-xl px-4 py-3 mt-2 text-sm"
                      style={{ color: COLOR.inkSoft }}
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label className="f-mono text-[10px] uppercase tracking-wider" style={{ color: COLOR.slate }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Order question, feedback, partnership…"
                    className="ct-input w-full rounded-xl px-4 py-3 mt-2 text-sm"
                    style={{ color: COLOR.inkSoft }}
                  />
                </div>

                <div className="mt-5">
                  <label className="f-mono text-[10px] uppercase tracking-wider" style={{ color: COLOR.slate }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit more…"
                    className="ct-input w-full rounded-xl px-4 py-3 mt-2 text-sm resize-none"
                    style={{ color: COLOR.inkSoft }}
                  />
                </div>

                <button
                  type="submit"
                  className="ct-submit mt-6 w-full sm:w-auto flex items-center justify-center gap-2 text-white px-8 py-3.5 rounded-xl text-sm font-medium"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </>
            )}
          </form>

          {/* Map / side panel */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden" style={{ border: `1px solid ${COLOR.line}` }}>
            <iframe
              title="DevStore location"
              className="w-full h-full min-h-[280px]"
              style={{ border: 0, filter: "grayscale(0.4) contrast(1.05)" }}
              loading="lazy"
              src="https://www.google.com/maps?q=Karachi,Pakistan&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;