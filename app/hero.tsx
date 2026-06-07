"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const STATS = [
  { n: "2,400+", label: "Students" },
  { n: "98%",    label: "Board pass rate" },
  { n: "AIR 89", label: "Best NEET rank" },
  { n: "12 yrs", label: "Experience" },
];

/* ─── SVG illustrations ─── */

function ImgAtom() {
  return (
    <svg viewBox="0 0 160 130" width="100%" style={{ display: "block" }}>
      <rect width="160" height="130" fill="#0d1f18" />
      <circle cx="80" cy="65" r="9" fill="#1D9E75" />
      <circle cx="80" cy="65" r="4.5" fill="white" opacity="0.4" />
      <ellipse cx="80" cy="65" rx="42" ry="15" fill="none" stroke="#1D9E75" strokeWidth="1.2" opacity="0.7" />
      <circle cx="122" cy="65" r="5" fill="#9FE1CB" />
      <ellipse cx="80" cy="65" rx="42" ry="15" fill="none" stroke="#9FE1CB" strokeWidth="1.2" opacity="0.45" transform="rotate(60 80 65)" />
      <circle cx="101" cy="101" r="5" fill="#9FE1CB" opacity="0.85" />
      <ellipse cx="80" cy="65" rx="42" ry="15" fill="none" stroke="#9FE1CB" strokeWidth="1.2" opacity="0.45" transform="rotate(120 80 65)" />
      <circle cx="59" cy="101" r="5" fill="#1D9E75" opacity="0.7" />
      <text x="8" y="16" fontSize="7" fill="rgba(255,255,255,0.2)" fontFamily="monospace">n=1 s-orbital</text>
      <text x="8" y="26" fontSize="7" fill="rgba(255,255,255,0.2)" fontFamily="monospace">n=2 p-orbital</text>
    </svg>
  );
}

function ImgWave() {
  return (
    <svg viewBox="0 0 180 90" width="100%" style={{ display: "block" }}>
      <rect width="180" height="90" fill="#f0ede6" />
      <line x1="0" y1="45" x2="180" y2="45" stroke="#d5d2c8" strokeWidth="0.6" strokeDasharray="3 3" />
      <path d="M0 45 C22 16,44 16,66 45 C88 74,110 74,132 45 C154 16,176 16,180 45"
        fill="none" stroke="#0a1410" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="0" y1="80" x2="132" y2="80" stroke="#1D9E75" strokeWidth="1" />
      <polygon points="132,80 126,77 126,83" fill="#1D9E75" />
      <polygon points="0,80 6,77 6,83" fill="#1D9E75" />
      <text x="55" y="77" fontSize="9" fill="#1D9E75" fontFamily="monospace" fontWeight="700">λ</text>
      <line x1="170" y1="45" x2="170" y2="16" stroke="#aeada7" strokeWidth="0.8" strokeDasharray="2 2" />
      <text x="173" y="32" fontSize="8" fill="#888" fontFamily="monospace">A</text>
      <text x="8" y="14" fontSize="11" fill="#0a1410" fontFamily="monospace" fontWeight="700">v = f · λ</text>
    </svg>
  );
}

function ImgFormula() {
  return (
    <svg viewBox="0 0 170 110" width="100%" style={{ display: "block" }}>
      <rect width="170" height="110" fill="#1D9E75" />
      <circle cx="145" cy="20" r="40" fill="rgba(255,255,255,0.06)" />
      <circle cx="20" cy="95" r="30" fill="rgba(255,255,255,0.05)" />
      <text x="12" y="20" fontSize="8" fill="rgba(255,255,255,0.45)" fontFamily="monospace" letterSpacing="2">ELECTROSTATICS</text>
      <line x1="12" y1="28" x2="158" y2="28" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
      <text x="12" y="62" fontSize="26" fill="white" fontFamily="monospace" fontWeight="900" letterSpacing="-1">F=kq₁q₂</text>
      <text x="78" y="82" fontSize="20" fill="white" fontFamily="monospace" fontWeight="900">/r²</text>
      <line x1="12" y1="90" x2="90" y2="90" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
      <text x="12" y="103" fontSize="8" fill="rgba(255,255,255,0.45)" fontFamily="monospace">k = 9×10⁹ N·m²/C²</text>
    </svg>
  );
}

function ImgBenzene() {
  return (
    <svg viewBox="0 0 160 130" width="100%" style={{ display: "block" }}>
      <rect width="160" height="130" fill="white" />
      <text x="10" y="16" fontSize="7.5" fill="#aeada7" fontFamily="monospace" letterSpacing="1.5">ORGANIC · C₆H₆</text>
      <polygon points="80,28 114,47 114,85 80,104 46,85 46,47" fill="none" stroke="#0a1410" strokeWidth="2.2" />
      <circle cx="80" cy="66" r="20" fill="none" stroke="#1D9E75" strokeWidth="1.4" strokeDasharray="4 2.5" />
      {[[80,24],[118,44],[118,88],[80,108],[42,88],[42,44]].map(([x,y]) => (
        <circle key={`c${x}${y}`} cx={x} cy={y} r="6" fill="#f0ede6" stroke="#aeada7" strokeWidth="1" />
      ))}
      {[[80,24],[118,44],[118,88],[80,108],[42,88],[42,44]].map(([x,y]) => (
        <text key={`t${x}${y}`} x={x-3.5} y={y+3} fontSize="7" fill="#333" fontFamily="monospace">C</text>
      ))}
      {[[80,10],[134,36],[134,96],[80,122],[26,96],[26,36]].map(([x,y]) => (
        <text key={`h${x}${y}`} x={x-2.5} y={y+2.5} fontSize="6" fill="#ccc" fontFamily="monospace">H</text>
      ))}
    </svg>
  );
}

function ImgNewton() {
  return (
    <svg viewBox="0 0 160 110" width="100%" style={{ display: "block" }}>
      <rect width="160" height="110" fill="#0d1f18" />
      <text x="10" y="18" fontSize="7.5" fill="#1D9E75" fontFamily="monospace" letterSpacing="1.5">MECHANICS</text>
      <text x="10" y="62" fontSize="38" fill="white" fontFamily="monospace" fontWeight="900" letterSpacing="-2">F=ma</text>
      <rect x="30" y="70" width="46" height="26" rx="5" fill="rgba(29,158,117,0.15)" stroke="#1D9E75" strokeWidth="1" />
      <line x1="76" y1="83" x2="108" y2="83" stroke="#1D9E75" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="108,83 100,78 100,88" fill="#1D9E75" />
      <text x="90" y="78" fontSize="9" fill="#1D9E75" fontFamily="monospace" fontWeight="700">F</text>
      <line x1="14" y1="96" x2="146" y2="96" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      {[18,26,34,42,50,58,66,74,82,90,98,106,114,122,130,138].map(x => (
        <line key={x} x1={x} y1="96" x2={x-4} y2="102" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
      ))}
      <text x="10" y="109" fontSize="7" fill="rgba(255,255,255,0.2)" fontFamily="monospace">Newton&apos;s Second Law</text>
    </svg>
  );
}

function ImgThermo() {
  return (
    <svg viewBox="0 0 160 120" width="100%" style={{ display: "block" }}>
      <rect width="160" height="120" fill="#f9f8f6" />
      <text x="10" y="16" fontSize="7.5" fill="#aeada7" fontFamily="monospace" letterSpacing="1.5">THERMODYNAMICS</text>
      <line x1="18" y1="95" x2="150" y2="95" stroke="#0a1410" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="18" y1="95" x2="18" y2="22" stroke="#0a1410" strokeWidth="1.2" strokeLinecap="round" />
      <polygon points="150,95 143,91 143,99" fill="#0a1410" />
      <polygon points="18,22 14,29 22,29" fill="#0a1410" />
      <text x="152" y="99" fontSize="8" fill="#0a1410" fontFamily="monospace">V</text>
      <text x="10" y="20" fontSize="8" fill="#0a1410" fontFamily="monospace">P</text>
      <path d="M28 88 Q55 40 130 30" fill="none" stroke="#1D9E75" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M40 88 Q70 55 130 48" fill="none" stroke="#1D9E75" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
      <path d="M55 88 Q85 68 130 62" fill="none" stroke="#1D9E75" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <text x="10" y="108" fontSize="10" fill="#0a1410" fontFamily="monospace" fontWeight="700">PV = nRT</text>
    </svg>
  );
}

/* ─── background board ─── */
function BoardBg() {
  return (
    <svg
      aria-hidden
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", borderRadius: "inherit" }}
      viewBox="0 0 460 520"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* dot grid */}
      {Array.from({ length: 11 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <circle key={`d${row}${col}`} cx={col * 42 + 10} cy={row * 50 + 10} r="1.5" fill="rgba(29,158,117,0.15)" />
        ))
      )}
      {/* concentric orbit rings */}
      <circle cx="230" cy="260" r="180" fill="none" stroke="rgba(29,158,117,0.07)" strokeWidth="1.2" />
      <circle cx="230" cy="260" r="125" fill="none" stroke="rgba(29,158,117,0.09)" strokeWidth="1" />
      <circle cx="230" cy="260" r="72" fill="none" stroke="rgba(29,158,117,0.1)" strokeWidth="1" strokeDasharray="5 4" />
      {/* horizontal rules */}
      {[110, 220, 330, 440].map(y => (
        <line key={y} x1="0" y1={y} x2="460" y2={y} stroke="rgba(29,158,117,0.06)" strokeWidth="0.8" />
      ))}
      {/* corner atom sketches */}
      <circle cx="36" cy="480" r="6" fill="none" stroke="rgba(29,158,117,0.18)" strokeWidth="1.2" />
      <ellipse cx="36" cy="480" rx="16" ry="6" fill="none" stroke="rgba(29,158,117,0.14)" strokeWidth="1" />
      <ellipse cx="36" cy="480" rx="16" ry="6" fill="none" stroke="rgba(29,158,117,0.14)" strokeWidth="1" transform="rotate(60 36 480)" />
      <circle cx="424" cy="42" r="6" fill="none" stroke="rgba(29,158,117,0.18)" strokeWidth="1.2" />
      <ellipse cx="424" cy="42" rx="16" ry="6" fill="none" stroke="rgba(29,158,117,0.14)" strokeWidth="1" />
      <ellipse cx="424" cy="42" rx="16" ry="6" fill="none" stroke="rgba(29,158,117,0.14)" strokeWidth="1" transform="rotate(60 424 42)" />
      {/* watermark formulas */}
      <text x="14" y="512" fontSize="11" fill="rgba(29,158,117,0.1)" fontFamily="monospace" fontWeight="700">E = mc²</text>
      <text x="310" y="14" fontSize="11" fill="rgba(29,158,117,0.1)" fontFamily="monospace" fontWeight="700">PV = nRT</text>
      <text x="10" y="255" fontSize="9.5" fill="rgba(29,158,117,0.07)" fontFamily="monospace">∇²Ψ + (2m/ℏ²)(E−V)Ψ = 0</text>
    </svg>
  );
}

/* ─── polaroid wrapper ─── */
type PolaroidProps = {
  children: React.ReactNode;
  label: string;
  rotate: string;
  /* absolute layout (desktop) */
  top?: string; left?: string; right?: string; bottom?: string;
  z?: number;
};

function Polaroid({ children, label, rotate, top, left, right, bottom, z = 2 }: PolaroidProps) {
  return (
    <div
      style={{
        position: "absolute",
        top, left, right, bottom,
        background: "#fff",
        borderRadius: 10,
        padding: "6px 6px 26px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)",
        transform: `rotate(${rotate})`,
        zIndex: z,
        transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease",
        cursor: "default",
        width: "auto",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "rotate(0deg) scale(1.08)";
        el.style.boxShadow = "0 24px 64px rgba(0,0,0,0.24), 0 4px 12px rgba(0,0,0,0.1)";
        el.style.zIndex = "30";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = `rotate(${rotate}) scale(1)`;
        el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)";
        el.style.zIndex = String(z);
      }}
    >
      <div style={{ borderRadius: 5, overflow: "hidden", lineHeight: 0 }}>
        {children}
      </div>
      <div style={{
        textAlign: "center", fontSize: 9.5, fontWeight: 600,
        color: "#bbb", marginTop: 5, letterSpacing: "0.5px",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}>
        {label}
      </div>
    </div>
  );
}

/* ─── mobile grid card (no absolute) ─── */
function GridCard({ children, label, rotate }: { children: React.ReactNode; label: string; rotate: string }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 10,
      padding: "5px 5px 22px",
      boxShadow: "0 6px 24px rgba(0,0,0,0.13), 0 2px 5px rgba(0,0,0,0.07)",
      transform: `rotate(${rotate})`,
      transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease",
      cursor: "default",
    }}
    onMouseEnter={e => {
      const el = e.currentTarget as HTMLDivElement;
      el.style.transform = "rotate(0deg) scale(1.05)";
      el.style.boxShadow = "0 18px 48px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={e => {
      const el = e.currentTarget as HTMLDivElement;
      el.style.transform = `rotate(${rotate}) scale(1)`;
      el.style.boxShadow = "0 6px 24px rgba(0,0,0,0.13), 0 2px 5px rgba(0,0,0,0.07)";
    }}>
      <div style={{ borderRadius: 5, overflow: "hidden", lineHeight: 0 }}>{children}</div>
      <div style={{
        textAlign: "center", fontSize: 9, fontWeight: 600,
        color: "#bbb", marginTop: 4, letterSpacing: "0.4px",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}>{label}</div>
    </div>
  );
}

/* ─── hero ─── */
export default function HeroSection() {
  const [isMd, setIsMd] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = (e: MediaQueryListEvent) => setIsMd(e.matches);
    setIsMd(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section style={{
      minHeight: "100svh",
      background: "#f4f2ec",
      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      display: "flex",
      alignItems: "center",
      padding: "96px 0 72px",
    }}>
      <div className="mx-auto w-full px-6 md:px-12" style={{ maxWidth: 1140 }}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_460px] gap-12 lg:gap-20 items-center">

          {/* ── text ── */}
          <div style={{ position: "relative", zIndex: 2 }}>
            <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "#1D9E75" }}>Est. 2012</span>
              <span style={{ width: 1, height: 10, background: "#c8c6be" }} />
              <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase", color: "#aeada7" }}>Kapurthala, Jalandhar</span>
              <span style={{ width: 1, height: 10, background: "#c8c6be" }} />
              <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase", color: "#aeada7" }}>Physics · Chemistry</span>
            </div>

            <h1 style={{
              fontSize: "clamp(2.8rem, 6vw, 5.4rem)",
              fontWeight: 900, lineHeight: 0.95,
              letterSpacing: "-0.045em", color: "#0a1410", margin: "0 0 22px",
            }}>
              Physics &amp;<br />Chemistry<br />
              that <span style={{ color: "#1D9E75" }}>sticks.</span>
            </h1>

            <div style={{ width: 36, height: 3, borderRadius: 2, background: "#1D9E75", marginBottom: 22 }} />

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#58574f", margin: "0 0 24px", maxWidth: 400 }}>
              Since 2012, we&apos;ve helped thousands of students build real
              understanding — the kind that holds up under boards, JEE and NEET.
            </p>

            <div className="flex flex-wrap gap-2" style={{ marginBottom: 32 }}>
              {["Class 11 & 12", "JEE Mains & Advanced", "NEET Prep", "CBSE · Punjab Board"].map(tag => (
                <span key={tag} style={{
                  padding: "5px 12px", borderRadius: 7,
                  fontSize: 12.5, fontWeight: 500, color: "#3a3a38",
                  background: "#e8e5dc", letterSpacing: "-0.1px",
                }}>{tag}</span>
              ))}
            </div>

            <div className="flex items-center flex-wrap gap-3" style={{ marginBottom: 44 }}>
              <Link href="/contact" style={{
                padding: "13px 30px", borderRadius: 12,
                fontSize: 14, fontWeight: 700, letterSpacing: "-0.2px",
                color: "#fff", background: "#0a1410", textDecoration: "none",
                boxShadow: "0 4px 16px rgba(10,20,16,0.2)",
                transition: "background 0.2s ease, transform 0.22s cubic-bezier(0.34,1.56,0.64,1)",
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#1D9E75"; el.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#0a1410"; el.style.transform = "translateY(0)"; }}>
                Enroll for 2025–26
              </Link>
              <Link href="/about" style={{
                padding: "13px 4px", fontSize: 14, fontWeight: 500,
                color: "#888885", textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: 5,
                transition: "color 0.18s ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#1D9E75"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#888885"; }}>
                How we teach →
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 pt-6" style={{ borderTop: "1px solid #dddbd2" }}>
              {STATS.map(s => (
                <div key={s.n}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#0a1410", letterSpacing: "-0.5px", lineHeight: 1 }}>{s.n}</div>
                  <div style={{ fontSize: 11, color: "#aeada7", marginTop: 4, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── collage board ── */}
          <div style={{
            position: "relative",
            borderRadius: 24,
            background: "#dff0e8",
            overflow: "hidden",
            /* fixed height on desktop, auto on mobile */
            height: isMd ? 560 : "auto",
            padding: isMd ? 0 : "28px 18px 28px",
          }}>

            {/* background pattern always visible */}
            <BoardBg />

            {/* centre glow */}
            <div style={{
              position: "absolute", top: "15%", left: "10%",
              width: "80%", height: "70%", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(29,158,117,0.18) 0%, transparent 65%)",
              pointerEvents: "none",
            }} />

            {isMd ? (
              /* ── DESKTOP: scattered absolute cards — all inside board, bg shows in gaps ── */
              <>
                <Polaroid label="Atomic Structure"  rotate="-6deg"  top="3%"   left="3%"    z={3}>
                  <div style={{ width: 162 }}><ImgAtom /></div>
                </Polaroid>
                <Polaroid label="Coulomb's Law"     rotate="5deg"   top="2%"   right="3%"   z={4}>
                  <div style={{ width: 150 }}><ImgFormula /></div>
                </Polaroid>
                <Polaroid label="Wave Motion"       rotate="-2deg"  top="33%"  left="20%"   z={6}>
                  <div style={{ width: 172 }}><ImgWave /></div>
                </Polaroid>
                <Polaroid label="Thermodynamics"    rotate="4deg"   top="30%"  right="3%"   z={2}>
                  <div style={{ width: 148 }}><ImgThermo /></div>
                </Polaroid>
                <Polaroid label="Newton's 2nd Law"  rotate="6deg"   bottom="3%" left="3%"   z={3}>
                  <div style={{ width: 155 }}><ImgNewton /></div>
                </Polaroid>
                <Polaroid label="Organic Chemistry" rotate="-5deg"  bottom="3%" right="3%"  z={4}>
                  <div style={{ width: 148 }}><ImgBenzene /></div>
                </Polaroid>
              </>
            ) : (
              /* ── MOBILE: 2-col grid, bg visible in gaps ── */
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "18px 12px",
                position: "relative",
                zIndex: 2,
              }}>
                {[
                  { img: <ImgAtom />,    label: "Atomic Structure",  rotate: "-4deg" },
                  { img: <ImgFormula />, label: "Coulomb's Law",     rotate: "3deg"  },
                  { img: <ImgWave />,    label: "Wave Motion",       rotate: "3deg"  },
                  { img: <ImgNewton />,  label: "Newton's 2nd Law",  rotate: "-3deg" },
                  { img: <ImgBenzene />, label: "Organic Chemistry", rotate: "-2deg" },
                  { img: <ImgThermo />,  label: "Thermodynamics",    rotate: "4deg"  },
                ].map(({ img, label, rotate }) => (
                  <GridCard key={label} label={label} rotate={rotate}>{img}</GridCard>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}