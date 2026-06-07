"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const PHONE = "+918437900309";
const PHONE_DISPLAY = "+91 84379 00309";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMd, setIsMd] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // track breakpoint in JS so we never fight CSS specificity
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setIsMd(mq.matches);
      if (mq.matches) setOpen(false);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const dark = scrolled;

  return (
    <div
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        zIndex: 999,
        display: "flex",
        justifyContent: "center",
        padding: scrolled ? "12px 20px" : `0 clamp(20px, 6vw, 120px)`,
        pointerEvents: "none",
        transition: "padding 0.45s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      <nav
        style={{
          width: "100%",
          maxWidth: scrolled ? "860px" : "100%",
          borderRadius: scrolled ? "18px" : "0px",
          background: scrolled ? "rgba(8,18,14,0.93)" : "transparent",
          backdropFilter: scrolled ? "blur(22px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(22px) saturate(180%)" : "none",
          border: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
          boxShadow: scrolled
            ? "0 0 0 1px rgba(29,158,117,0.12), 0 16px 48px rgba(0,0,0,0.32)"
            : "none",
          padding: scrolled ? "0 10px 0 22px" : "0",
          pointerEvents: "all",
          fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
          transition: [
            "max-width 0.45s cubic-bezier(0.4,0,0.2,1)",
            "border-radius 0.45s cubic-bezier(0.4,0,0.2,1)",
            "background 0.38s ease",
            "border 0.38s ease",
            "box-shadow 0.38s ease",
            "padding 0.45s cubic-bezier(0.4,0,0.2,1)",
          ].join(","),
          overflow: "hidden",
        }}
      >
        {/* ── main row — three columns: logo | links | right ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          height: scrolled ? "52px" : "66px",
          transition: "height 0.45s cubic-bezier(0.4,0,0.2,1)",
        }}>

          {/* col 1 — Logo */}
          <Link
            href="/"
            style={{
              display: "flex", alignItems: "center", gap: 9,
              textDecoration: "none", flexShrink: 0,
              flex: isMd ? 1 : "0 0 auto",
            }}
          >
            <div style={{
              width: 30, height: 30, borderRadius: 9,
              background: "linear-gradient(135deg,#1D9E75,#0a5e42)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, boxShadow: "0 2px 6px rgba(29,158,117,0.35)",
            }}>
              <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
                <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.9" />
                <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.9" transform="rotate(60 14 14)" />
                <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.9" transform="rotate(120 14 14)" />
                <circle cx="14" cy="14" r="2.4" fill="white" />
              </svg>
            </div>
            <div style={{ lineHeight: 1 }}>
              <div style={{
                fontSize: 13.5, fontWeight: 700, letterSpacing: "-0.35px",
                color: dark ? "#fff" : "#0a1e16",
                transition: "color 0.38s ease",
              }}>
                AngraPhysics
              </div>
              <div style={{
                fontSize: 9.5, fontWeight: 600, letterSpacing: "0.8px",
                textTransform: "uppercase",
                color: dark ? "rgba(29,158,117,0.85)" : "#1D9E75",
                marginTop: 1.5, transition: "color 0.38s ease",
              }}>
                Classes
              </div>
            </div>
          </Link>

          {/* col 2 — Nav links (desktop only, centered) */}
          {isMd && (
            <ul style={{
              display: "flex", alignItems: "center", gap: 1,
              listStyle: "none", margin: 0, padding: 0, flexShrink: 0,
            }}>
              {LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      style={{
                        display: "flex", alignItems: "center",
                        padding: "5px 13px", borderRadius: 9,
                        fontSize: 13.5, fontWeight: active ? 600 : 450,
                        letterSpacing: "-0.15px",
                        color: dark
                          ? active ? "#fff" : "rgba(255,255,255,0.5)"
                          : active ? "#0a1e16" : "#666662",
                        background: active
                          ? dark ? "rgba(29,158,117,0.18)" : "rgba(29,158,117,0.09)"
                          : "transparent",
                        textDecoration: "none",
                        transition: "background 0.18s ease, color 0.18s ease, transform 0.2s cubic-bezier(0.34,1.56,0.64,1)",
                      }}
                      onMouseEnter={(e) => {
                        if (active) return;
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.background = dark ? "rgba(255,255,255,0.07)" : "rgba(29,158,117,0.07)";
                        el.style.color = dark ? "rgba(255,255,255,0.88)" : "#0a1e16";
                        el.style.transform = "translateY(-1px)";
                      }}
                      onMouseLeave={(e) => {
                        if (active) return;
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.background = "transparent";
                        el.style.color = dark ? "rgba(255,255,255,0.5)" : "#666662";
                        el.style.transform = "translateY(0)";
                      }}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          {/* col 3 — right side */}
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            flex: isMd ? 1 : "0 0 auto",
            justifyContent: "flex-end",
            marginLeft: isMd ? 0 : "auto",
          }}>
            {/* Phone — desktop only */}
            {isMd && (
              <a
                href={`tel:${PHONE}`}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "6px 12px", borderRadius: 9,
                  fontSize: 12.5, fontWeight: 600, letterSpacing: "-0.1px",
                  color: dark ? "rgba(255,255,255,0.65)" : "#3a3a38",
                  textDecoration: "none", flexShrink: 0, whiteSpace: "nowrap",
                  transition: "color 0.18s ease, background 0.18s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = dark ? "#fff" : "#1D9E75";
                  el.style.background = dark ? "rgba(255,255,255,0.07)" : "rgba(29,158,117,0.07)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = dark ? "rgba(255,255,255,0.65)" : "#3a3a38";
                  el.style.background = "transparent";
                }}
              >
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M1.5 2C1.5 1.72 1.72 1.5 2 1.5h2.4l.95 2.7-1.3 1.3a8 8 0 003.2 3.2l1.3-1.3 2.7.95V10.5c0 .28-.22.5-.5.5C5 11 1.5 7.5 1.5 2z" fill="currentColor" />
                </svg>
                {PHONE_DISPLAY}
              </a>
            )}

            {/* Enroll CTA — desktop only */}
            {isMd && (
              <Link
                href="/contact"
                style={{
                  display: "inline-flex", alignItems: "center",
                  padding: "8px 18px", borderRadius: 11,
                  fontSize: 13.5, fontWeight: 600, letterSpacing: "-0.1px",
                  color: "#fff", background: "#1D9E75", textDecoration: "none",
                  flexShrink: 0, whiteSpace: "nowrap",
                  boxShadow: "0 0 0 1px rgba(29,158,117,0.45), 0 3px 12px rgba(29,158,117,0.28)",
                  transition: "transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease, background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.transform = "translateY(-2px) scale(1.03)";
                  el.style.boxShadow = "0 0 0 1px rgba(29,158,117,0.6), 0 8px 20px rgba(29,158,117,0.38)";
                  el.style.background = "#22b884";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.transform = "translateY(0) scale(1)";
                  el.style.boxShadow = "0 0 0 1px rgba(29,158,117,0.45), 0 3px 12px rgba(29,158,117,0.28)";
                  el.style.background = "#1D9E75";
                }}
              >
                Enroll Now →
              </Link>
            )}

            {/* Hamburger — mobile only */}
            {!isMd && (
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                style={{
                  background: open
                    ? dark ? "rgba(29,158,117,0.18)" : "rgba(29,158,117,0.1)"
                    : "transparent",
                  border: "none", cursor: "pointer",
                  width: 40, height: 40, borderRadius: 10,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                  transition: "background 0.2s ease",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <line x1="3.5" y1={open ? "10" : "6"} x2="16.5" y2={open ? "10" : "6"}
                    stroke={dark ? "white" : "#0a1e16"} strokeWidth="1.7" strokeLinecap="round"
                    style={{ transformOrigin: "10px 10px", transform: open ? "rotate(45deg)" : "none", transition: "transform 0.28s cubic-bezier(0.34,1.56,0.64,1)" }} />
                  <line x1="3.5" y1="10" x2="16.5" y2="10"
                    stroke={dark ? "white" : "#0a1e16"} strokeWidth="1.7" strokeLinecap="round"
                    style={{ opacity: open ? 0 : 1, transition: "opacity 0.18s ease" }} />
                  <line x1="3.5" y1={open ? "10" : "14"} x2="16.5" y2={open ? "10" : "14"}
                    stroke={dark ? "white" : "#0a1e16"} strokeWidth="1.7" strokeLinecap="round"
                    style={{ transformOrigin: "10px 10px", transform: open ? "rotate(-45deg)" : "none", transition: "transform 0.28s cubic-bezier(0.34,1.56,0.64,1)" }} />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* ── Mobile drawer (only renders when !isMd) ── */}
        {!isMd && (
          <div style={{
            maxHeight: open ? "480px" : "0px",
            overflow: "hidden",
            transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)",
          }}>
            <div style={{
              borderTop: dark ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.08)",
              background: dark ? "rgba(8,18,14,0.97)" : "#ffffff",
              padding: "12px 8px 18px",
              display: "flex", flexDirection: "column", gap: 3,
            }}>
              {LINKS.map((l, i) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "11px 16px", borderRadius: 11,
                      fontSize: 15, fontWeight: active ? 600 : 500,
                      color: dark
                        ? active ? "#fff" : "rgba(255,255,255,0.6)"
                        : active ? "#0a1e16" : "#444441",
                      background: active
                        ? dark ? "rgba(29,158,117,0.2)" : "rgba(29,158,117,0.09)"
                        : "transparent",
                      textDecoration: "none",
                      opacity: open ? 1 : 0,
                      transform: open ? "translateX(0)" : "translateX(-10px)",
                      transition: `opacity 0.28s ease ${i * 45}ms, transform 0.32s cubic-bezier(0.34,1.56,0.64,1) ${i * 45}ms`,
                    }}
                  >
                    <span style={{
                      width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                      background: active ? "#1D9E75" : dark ? "rgba(255,255,255,0.15)" : "#d5d5d0",
                    }} />
                    {l.label}
                  </Link>
                );
              })}

              <a
                href={`tel:${PHONE}`}
                onClick={() => setOpen(false)}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "11px 16px", borderRadius: 11,
                  fontSize: 15, fontWeight: 500,
                  color: dark ? "rgba(255,255,255,0.6)" : "#444441",
                  textDecoration: "none",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-10px)",
                  transition: `opacity 0.28s ease ${LINKS.length * 45}ms, transform 0.32s cubic-bezier(0.34,1.56,0.64,1) ${LINKS.length * 45}ms`,
                }}
              >
                <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
                  <path d="M1.5 2C1.5 1.72 1.72 1.5 2 1.5h2.4l.95 2.7-1.3 1.3a8 8 0 003.2 3.2l1.3-1.3 2.7.95V10.5c0 .28-.22.5-.5.5C5 11 1.5 7.5 1.5 2z" fill="currentColor" />
                </svg>
                {PHONE_DISPLAY}
              </a>

              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginTop: 6, padding: "13px 16px", borderRadius: 11,
                  fontSize: 15, fontWeight: 600, color: "#fff",
                  background: "#1D9E75", textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(29,158,117,0.32)",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-10px)",
                  transition: `opacity 0.28s ease ${(LINKS.length + 1) * 45}ms, transform 0.32s cubic-bezier(0.34,1.56,0.64,1) ${(LINKS.length + 1) * 45}ms`,
                }}
              >
                Enroll Now →
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}