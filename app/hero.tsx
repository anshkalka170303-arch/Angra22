"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const Chalkboard = dynamic(() => import("./chalkboard"), { ssr: false });

const STATS = [
  { n: "2,400+", label: "Students" },
  { n: "98%",    label: "Board pass rate" },
  { n: "AIR 89", label: "Best NEET rank" },
  { n: "12 yrs", label: "Experience" },
];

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

  // counting animation for stats
  const [counted, setCounted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setCounted(true); obs.disconnect(); }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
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
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center"
        >

          {/* ── LEFT: text ── */}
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

            {/* stats */}
            <div ref={statsRef} className="flex flex-wrap gap-6 pt-6" style={{ borderTop: "1px solid #dddbd2" }}>
              {STATS.map(s => (
                <div key={s.n}>
                  <div style={{
                    fontSize: 20, fontWeight: 800, color: "#0a1410",
                    letterSpacing: "-0.5px", lineHeight: 1,
                    opacity: counted ? 1 : 0,
                    transform: counted ? "translateY(0)" : "translateY(8px)",
                    transition: "opacity 0.5s ease, transform 0.5s ease",
                  }}>{s.n}</div>
                  <div style={{ fontSize: 11, color: "#aeada7", marginTop: 4, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: chalkboard ── */}
          <div style={{ width: "100%" }}>
            <Chalkboard />
            {/* chalk tray label */}
            <p style={{
              textAlign: "center", marginTop: 12,
              fontSize: 11, color: "#aeada7", fontWeight: 500,
              letterSpacing: "0.3px",
            }}>
              What we cover — every equation, every class.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}