import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const T = {
  dark: "#0A0F1C",
  darkAlt: "#0F172A",
  blue: "#00E5FF",
  gold: "#FFC857",
  purple: "#7C3AED",
  green: "#00FFA3",
  white: "#FFFFFF",
  muted: "#94A3B8",
};

/* ─────────────────────────────────────────────
   GLOBAL STYLES (injected once)
───────────────────────────────────────────── */
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&family=Inter:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }

  body {
    background: ${T.dark};
    color: ${T.white};
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${T.darkAlt}; }
  ::-webkit-scrollbar-thumb { background: ${T.blue}; border-radius: 3px; }

  /* Utility animations */
  @keyframes float {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-18px); }
  }
  @keyframes pulse-ring {
    0%   { transform: scale(0.9); opacity: 0.7; }
    100% { transform: scale(1.6); opacity: 0; }
  }
  @keyframes grid-move {
    0%   { background-position: 0 0; }
    100% { background-position: 60px 60px; }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes neon-flicker {
    0%,100% { opacity: 1; }
    92%      { opacity: 1; }
    93%      { opacity: 0.4; }
    94%      { opacity: 1; }
    96%      { opacity: 0.6; }
    97%      { opacity: 1; }
  }
  @keyframes slide-up {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes rotate-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes particle-drift {
    0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
    50%  { opacity: 1; }
    100% { transform: translateY(-120px) translateX(40px) scale(0.5); opacity: 0; }
  }

  .fade-in { animation: slide-up 0.7s ease forwards; }
  .delay-1 { animation-delay: 0.15s; opacity: 0; }
  .delay-2 { animation-delay: 0.30s; opacity: 0; }
  .delay-3 { animation-delay: 0.45s; opacity: 0; }
  .delay-4 { animation-delay: 0.60s; opacity: 0; }
`;

function InjectGlobalCSS() {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = globalCSS;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
}

/* ─────────────────────────────────────────────
   SHARED SUB-COMPONENTS
───────────────────────────────────────────── */

/* Animated grid background */
function GridBg({ children, style = {} }) {
  return (
    <div style={{
      position: "relative",
      background: `
        radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,229,255,0.18) 0%, transparent 65%),
        ${T.dark}
      `,
      ...style,
    }}>
      {/* animated grid lines */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(0,229,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,229,255,0.05) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        animation: "grid-move 8s linear infinite",
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

/* Glass card */
function GlassCard({ children, style = {}, hoverGlow = T.blue, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: `1px solid ${hovered ? hoverGlow : "rgba(255,255,255,0.08)"}`,
        borderRadius: 20,
        boxShadow: hovered
          ? `0 0 32px ${hoverGlow}44, 0 8px 32px rgba(0,0,0,0.4)`
          : "0 4px 24px rgba(0,0,0,0.3)",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* Gradient button */
function Btn({ children, variant = "primary", onClick, style = {} }) {
  const [hovered, setHovered] = useState(false);
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "14px 32px", borderRadius: 12, fontFamily: "'Inter', sans-serif",
    fontWeight: 600, fontSize: 15, cursor: "pointer", border: "none",
    transition: "all 0.25s ease", letterSpacing: 0.3,
    transform: hovered ? "translateY(-2px)" : "translateY(0)",
    ...style,
  };
  if (variant === "primary") return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        ...base,
        background: hovered
          ? "linear-gradient(135deg,#00E5FF,#7C3AED,#00FFA3)"
          : "linear-gradient(135deg,#00E5FF,#7C3AED)",
        color: "#fff",
        boxShadow: hovered ? `0 0 24px ${T.blue}88` : `0 0 12px ${T.blue}44`,
      }}>{children}</button>
  );
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        ...base,
        background: "transparent",
        color: T.blue,
        border: `2px solid ${T.blue}`,
        boxShadow: hovered ? `0 0 18px ${T.blue}55` : "none",
      }}>{children}</button>
  );
}

/* Section header */
function SectionTitle({ sub, main, accent, align = "center" }) {
  return (
    <div style={{ textAlign: align, marginBottom: 56 }}>
      {sub && <p style={{ color: T.blue, fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>{sub}</p>}
      <h2 style={{
        fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,44px)",
        lineHeight: 1.15, color: T.white,
      }}>
        {main}{" "}
        {accent && <span style={{ color: T.blue, animation: "neon-flicker 6s ease-in-out infinite" }}>{accent}</span>}
      </h2>
    </div>
  );
}

/* Neon icon circle */
function NeonIcon({ emoji, color = T.blue }) {
  return (
    <div style={{
      width: 56, height: 56, borderRadius: "50%", display: "flex",
      alignItems: "center", justifyContent: "center", fontSize: 24,
      background: `${color}18`,
      border: `1.5px solid ${color}55`,
      boxShadow: `0 0 18px ${color}44`,
      marginBottom: 20,
      flexShrink: 0,
    }}>{emoji}</div>
  );
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Home", "Services", "Security", "Why Us", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      padding: "0 5%",
      background: scrolled ? "rgba(10,15,28,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid rgba(0,229,255,0.1)` : "none",
      transition: "all 0.4s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 72,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: "linear-gradient(135deg,#00E5FF,#7C3AED)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, fontWeight: 900, color: "#fff", fontFamily: "'Poppins',sans-serif",
          boxShadow: `0 0 20px ${T.blue}66`,
        }}>V</div>
        <div>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 17, color: T.white, lineHeight: 1 }}>Vick Technologies</div>
          <div style={{ fontSize: 10, color: T.muted, letterSpacing: 1.5, textTransform: "uppercase" }}>Innovate · Secure · Grow</div>
        </div>
      </div>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {links.map(l => (
          <a key={l} href={`#${l.replace(" ", "")}`} style={{
            color: T.muted, fontFamily: "'Inter',sans-serif", fontSize: 14,
            fontWeight: 500, textDecoration: "none", transition: "color 0.2s",
          }}
            onMouseEnter={e => e.target.style.color = T.blue}
            onMouseLeave={e => e.target.style.color = T.muted}
          >{l}</a>
        ))}
        <Btn variant="primary" style={{ padding: "10px 22px", fontSize: 13 }}>Get Started</Btn>
      </div>
    </nav>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <GridBg id="Home" style={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2,
          borderRadius: "50%",
          background: [T.blue, T.purple, T.green][i % 3],
          left: `${10 + i * 11}%`, top: `${20 + (i % 4) * 15}%`,
          animation: `particle-drift ${4 + i}s ease-in-out ${i * 0.6}s infinite`,
          opacity: 0.7,
        }} />
      ))}

      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "140px 5% 80px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80,
        alignItems: "center",
      }}>
        {/* Left */}
        <div>
          <div className="fade-in" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: `${T.blue}15`, border: `1px solid ${T.blue}44`,
            borderRadius: 100, padding: "6px 16px", marginBottom: 28,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, boxShadow: `0 0 8px ${T.green}` }} />
            <span style={{ color: T.green, fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>Available for New Projects</span>
          </div>

          <h1 className="fade-in delay-1" style={{
            fontFamily: "'Poppins',sans-serif", fontWeight: 900,
            fontSize: "clamp(36px,5vw,64px)", lineHeight: 1.08,
            color: T.white, marginBottom: 24,
          }}>
            Smart IT Solutions<br />
            <span style={{
              background: "linear-gradient(90deg,#00E5FF,#7C3AED,#FFC857)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>for a Stronger</span><br />Tomorrow
          </h1>

          <p className="fade-in delay-2" style={{
            color: T.muted, fontSize: 17, lineHeight: 1.75,
            maxWidth: 480, marginBottom: 40,
          }}>
            We engineer cutting-edge digital solutions — from scalable web platforms to enterprise-grade cybersecurity — to help your business lead the future.
          </p>

          <div className="fade-in delay-3" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Btn variant="primary">🚀 Get Started</Btn>
            <Btn variant="outline">📞 Contact Us</Btn>
          </div>

          {/* Stats */}
          <div className="fade-in delay-4" style={{ display: "flex", gap: 40, marginTop: 52 }}>
            {[["50+", "Projects Done"], ["5★", "Client Rating"], ["24/7", "Support"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 26, color: T.blue }}>{n}</div>
                <div style={{ color: T.muted, fontSize: 12, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – shield graphic */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
          {/* Orbit rings */}
          {[160, 220, 280].map((r, i) => (
            <div key={r} style={{
              position: "absolute", width: r * 2, height: r * 2, borderRadius: "50%",
              border: `1px solid ${[T.blue, T.purple, T.green][i]}33`,
              animation: `rotate-slow ${12 + i * 4}s linear infinite ${i % 2 === 0 ? "" : "reverse"}`,
            }} />
          ))}

          {/* Center shield */}
          <div style={{
            width: 200, height: 200, position: "relative", zIndex: 2,
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "float 4s ease-in-out infinite",
          }}>
            <div style={{
              width: 160, height: 160, borderRadius: "50% 50% 50% 50% / 50% 50% 50% 50%",
              background: "linear-gradient(135deg,rgba(0,229,255,0.15),rgba(124,58,237,0.25))",
              backdropFilter: "blur(20px)",
              border: `2px solid ${T.blue}66`,
              boxShadow: `0 0 60px ${T.blue}44, inset 0 0 40px ${T.purple}22`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 80,
            }}>🛡️</div>
          </div>

          {/* Orbit nodes */}
          {[
            { emoji: "💻", angle: 0, color: T.blue },
            { emoji: "🔒", angle: 120, color: T.purple },
            { emoji: "⚡", angle: 240, color: T.gold },
          ].map(({ emoji, angle, color }) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <GlassCard key={angle} style={{
                position: "absolute",
                left: `calc(50% + ${Math.cos(rad) * 220}px - 30px)`,
                top: `calc(50% + ${Math.sin(rad) * 220}px - 30px)`,
                width: 60, height: 60, display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 24,
                borderRadius: "50%",
              }} hoverGlow={color}>{emoji}</GlassCard>
            );
          })}
        </div>
      </div>
    </GridBg>
  );
}

/* ─────────────────────────────────────────────
   SERVICES
───────────────────────────────────────────── */
const SERVICES = [
  { emoji: "🌐", title: "Web Development", desc: "Pixel-perfect, performant websites and web apps built with modern frameworks.", color: T.blue },
  { emoji: "⚙️", title: "System Development", desc: "Robust backend systems and enterprise software engineered for scale.", color: T.purple },
  { emoji: "🛡️", title: "Cybersecurity", desc: "Advanced threat protection, penetration testing, and security audits.", color: T.green, featured: true },
  { emoji: "🧪", title: "System Testing", desc: "Comprehensive QA — unit, integration, and end-to-end testing pipelines.", color: T.gold },
  { emoji: "🔧", title: "Maintenance", desc: "Proactive monitoring and lifecycle management for your digital assets.", color: "#FF6B6B" },
];

function Services() {
  return (
    <section id="Services" style={{ padding: "120px 5%", background: T.darkAlt }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle sub="What We Offer" main="Tailored Digital Solutions" accent="for Your Business" />
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
          gap: 24,
        }}>
          {SERVICES.map(s => (
            <GlassCard key={s.title} hoverGlow={s.color} style={{
              padding: 28,
              ...(s.featured ? {
                border: `1.5px solid ${s.color}88`,
                boxShadow: `0 0 40px ${s.color}33`,
              } : {}),
            }}>
              {s.featured && (
                <div style={{
                  marginBottom: 12,
                  display: "inline-block",
                  background: `${s.color}22`, border: `1px solid ${s.color}66`,
                  borderRadius: 100, padding: "3px 12px",
                  color: s.color, fontSize: 11, fontWeight: 700, letterSpacing: 1,
                }}>★ FEATURED</div>
              )}
              <NeonIcon emoji={s.emoji} color={s.color} />
              <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 10, color: T.white }}>{s.title}</h3>
              <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.65 }}>{s.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CYBERSECURITY HIGHLIGHT
───────────────────────────────────────────── */
function CyberSection() {
  return (
    <section id="Security" style={{
      padding: "120px 5%",
      background: `radial-gradient(ellipse 70% 60% at 30% 50%, rgba(0,229,255,0.08) 0%, transparent 60%), ${T.dark}`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Particle dots */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{
          position: "absolute", width: 3, height: 3, borderRadius: "50%",
          background: T.blue, opacity: 0.4,
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          animation: `particle-drift ${5 + i}s ease-in-out ${i * 0.4}s infinite`,
        }} />
      ))}

      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        {/* Left */}
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: `${T.blue}15`, border: `1px solid ${T.blue}44`,
            borderRadius: 100, padding: "6px 16px", marginBottom: 24,
          }}>
            <span style={{ color: T.blue, fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>🔒 Threat Defense</span>
          </div>
          <h2 style={{
            fontFamily: "'Poppins',sans-serif", fontWeight: 700,
            fontSize: "clamp(28px,3.5vw,48px)", color: T.white, lineHeight: 1.15, marginBottom: 24,
          }}>
            Advanced<br />
            <span style={{ color: T.blue, animation: "neon-flicker 7s ease-in-out infinite" }}>Cybersecurity</span><br />
            Protection
          </h2>
          <p style={{ color: T.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 36, maxWidth: 420 }}>
            We build layered defense architectures — zero-trust models, real-time threat monitoring, penetration testing, and incident response — so your business stays safe and compliant.
          </p>
          {[
            "Zero-Trust Architecture", "24/7 Threat Monitoring",
            "Penetration Testing", "Incident Response & Recovery",
          ].map(f => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${T.green}22`, border: `1px solid ${T.green}66`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: T.green, flexShrink: 0 }}>✓</div>
              <span style={{ color: T.white, fontSize: 15 }}>{f}</span>
            </div>
          ))}
          <div style={{ marginTop: 40 }}>
            <Btn variant="primary">🛡️ Secure My Business</Btn>
          </div>
        </div>

        {/* Right – visual */}
        <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
          <GlassCard style={{ padding: 40, width: "100%", maxWidth: 400, textAlign: "center" }}>
            <div style={{ fontSize: 80, marginBottom: 24, filter: `drop-shadow(0 0 20px ${T.blue})`, animation: "float 3s ease-in-out infinite" }}>🔐</div>
            <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: T.white, marginBottom: 8 }}>Security Score</div>

            {/* Gauge bar */}
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 100, height: 10, marginBottom: 8, overflow: "hidden" }}>
              <div style={{
                height: "100%", width: "94%", borderRadius: 100,
                background: `linear-gradient(90deg,${T.blue},${T.green})`,
                boxShadow: `0 0 12px ${T.green}`,
                animation: "shimmer 2.5s linear infinite",
                backgroundSize: "400px 100%",
              }} />
            </div>
            <div style={{ color: T.green, fontWeight: 700, marginBottom: 28 }}>94/100 – Excellent</div>

            {[["Firewall", T.green, "Active"], ["Encryption", T.blue, "AES-256"], ["Monitoring", T.gold, "Live"]].map(([l, c, v]) => (
              <div key={l} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 14px", marginBottom: 10,
                border: `1px solid ${c}22`,
              }}>
                <span style={{ color: T.muted, fontSize: 13 }}>{l}</span>
                <span style={{ color: c, fontSize: 13, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   WHY CHOOSE US
───────────────────────────────────────────── */
const WHY = [
  { emoji: "💡", title: "Custom Web & Software Development", desc: "Bespoke solutions built from scratch — no templates, no shortcuts." },
  { emoji: "🛡️", title: "Cybersecurity Solutions", desc: "Enterprise-grade protection tailored to your threat profile." },
  { emoji: "🧪", title: "System Testing & Maintenance", desc: "Rigorous QA pipelines that catch issues before your users do." },
  { emoji: "📋", title: "IT Consultancy & Strategy", desc: "Expert guidance to align your technology with business goals." },
  { emoji: "🎨", title: "UI/UX Design", desc: "Interfaces that delight users and drive conversions." },
  { emoji: "📈", title: "Growth-Oriented Mindset", desc: "We build for today and architect for tomorrow's scale." },
];

function WhyUs() {
  return (
    <section id="WhyUs" style={{ padding: "120px 5%", background: T.darkAlt }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle sub="Our Advantage" main="Why Choose" accent="Vick Technologies?" />
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24,
        }}>
          {WHY.map((w, i) => (
            <GlassCard key={w.title} style={{ padding: 28, display: "flex", gap: 20 }} hoverGlow={[T.blue, T.purple, T.green, T.gold, T.blue, T.purple][i]}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                background: `${[T.blue, T.purple, T.green, T.gold, T.blue, T.purple][i]}18`,
                border: `1px solid ${[T.blue, T.purple, T.green, T.gold, T.blue, T.purple][i]}44`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>{w.emoji}</div>
              <div>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: T.white, marginBottom: 8 }}>{w.title}</h3>
                <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.6 }}>{w.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA BANNER
───────────────────────────────────────────── */
function CTABanner() {
  return (
    <section id="Contact" style={{
      padding: "100px 5%",
      background: `linear-gradient(135deg, rgba(0,229,255,0.12) 0%, rgba(124,58,237,0.16) 50%, rgba(255,200,87,0.08) 100%), ${T.dark}`,
      position: "relative", overflow: "hidden", textAlign: "center",
    }}>
      {/* Glow blobs */}
      <div style={{ position: "absolute", top: "10%", left: "15%", width: 300, height: 300, borderRadius: "50%", background: `${T.blue}0A`, filter: "blur(80px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "15%", width: 300, height: 300, borderRadius: "50%", background: `${T.gold}0A`, filter: "blur(80px)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 700, margin: "0 auto" }}>
        <h2 style={{
          fontFamily: "'Poppins',sans-serif", fontWeight: 900,
          fontSize: "clamp(32px,5vw,58px)", lineHeight: 1.1, marginBottom: 20,
          background: "linear-gradient(90deg,#fff,#00E5FF,#FFC857,#fff)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Let's Build Your<br />Success Story!
        </h2>
        <p style={{ color: T.muted, fontSize: 17, marginBottom: 40, lineHeight: 1.7 }}>
          Ready to transform your business with world-class IT solutions? Let's talk.
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
          <GlassCard style={{ padding: "14px 24px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>📞</span>
            <a href="tel:0748249194" style={{ color: T.blue, fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 18, textDecoration: "none" }}>0748 249 194</a>
          </GlassCard>
          <Btn variant="primary" style={{ fontSize: 16, padding: "16px 36px" }}>📋 Request a Quote</Btn>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  const cols = [
    {
      head: "Services",
      items: ["Web Development", "System Development", "Cybersecurity", "System Testing", "Maintenance"],
    },
    {
      head: "Contact",
      items: ["0748 249 194", "info@vicktechnologies.co.ke", "Available 24/7"],
    },
    {
      head: "Location",
      items: ["Kenya & Beyond", "Remote-first Team", "Global Delivery"],
    },
  ];

  return (
    <footer style={{ background: "#060A14", padding: "72px 5% 40px", borderTop: `1px solid rgba(0,229,255,0.08)` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#00E5FF,#7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Poppins',sans-serif", fontWeight: 900, color: "#fff", fontSize: 20 }}>V</div>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: T.white }}>Vick Technologies</div>
            </div>
            <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.8, maxWidth: 260, marginBottom: 20 }}>
              Innovate. Secure. Optimize. Grow. — empowering businesses across Kenya and beyond with world-class digital solutions.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["𝕏", "in", "fb", "ig"].map(s => (
                <div key={s} style={{
                  width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)", display: "flex",
                  alignItems: "center", justifyContent: "center", fontSize: 13,
                  color: T.muted, cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${T.blue}22`; e.currentTarget.style.color = T.blue; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = T.muted; }}
                >{s}</div>
              ))}
            </div>
          </div>

          {cols.map(c => (
            <div key={c.head}>
              <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: T.white, marginBottom: 20 }}>{c.head}</div>
              {c.items.map(i => (
                <div key={i} style={{ color: T.muted, fontSize: 13, marginBottom: 12, lineHeight: 1.5, cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = T.blue}
                  onMouseLeave={e => e.target.style.color = T.muted}
                >{i}</div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: T.muted, fontSize: 13 }}>© 2025 Vick Technologies. All rights reserved.</p>
          <p style={{ color: T.muted, fontSize: 13 }}>Built with ❤️ in Kenya</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   ROOT
───────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <InjectGlobalCSS />
      <Navbar />
      <Hero />
      <Services />
      <CyberSection />
      <WhyUs />
      <CTABanner />
      <Footer />
    </>
  );
}