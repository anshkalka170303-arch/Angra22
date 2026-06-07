"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0a1410",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "64px 0 40px",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: 1080 }}>

        {/* top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

          {/* brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: "linear-gradient(135deg, #1D9E75, #0a5e42)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg width="18" height="18" viewBox="0 0 28 28" fill="none">
                  <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.8" />
                  <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.8" transform="rotate(60 14 14)" />
                  <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.8" transform="rotate(120 14 14)" />
                  <circle cx="14" cy="14" r="2.5" fill="white" />
                </svg>
              </div>
              <div style={{ lineHeight: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.3px", color: "#fff" }}>
                  AngraPhysics
                </div>
                <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.5px", color: "#1D9E75", marginTop: 2, textTransform: "uppercase" }}>
                  Classes
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.8, color: "rgba(255,255,255,0.38)", margin: "0 0 20px", maxWidth: 240 }}>
              Expert Physics & Chemistry coaching for Class 11, 12, JEE and NEET. Est. 2012.
            </p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", margin: 0 }}>
              Kapurthala, Jalandhar, Punjab
            </p>
          </div>

          {/* links */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", margin: "0 0 18px" }}>
              Navigate
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  style={{
                    fontSize: 14, fontWeight: 500,
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 0.18s ease",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)"; }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* contact */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", margin: "0 0 18px" }}>
              Get in touch
            </p>
            <a
              href="tel:+918437900309"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                fontSize: 18, fontWeight: 700, color: "#fff",
                letterSpacing: "-0.4px", textDecoration: "none",
                marginBottom: 8, transition: "color 0.18s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#1D9E75"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2.5C2 2.22 2.22 2 2.5 2h2.7l1.1 3.1-1.5 1.5a9 9 0 003.6 3.6l1.5-1.5 3.1 1.1v2.7c0 .28-.22.5-.5.5C6.4 13.5 2 9.1 2 2.5z" fill="currentColor" />
              </svg>
              +91 84379 00309
            </a>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", margin: "0 0 20px" }}>
              Mon – Sat, 9 am – 7 pm
            </p>
            <Link
              href="/contact"
              style={{
                display: "inline-flex", alignItems: "center",
                padding: "9px 18px", borderRadius: 9,
                fontSize: 13, fontWeight: 600, color: "#0a1410",
                background: "#1D9E75", textDecoration: "none",
                transition: "background 0.18s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#22b884"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#1D9E75"; }}
            >
              Enroll Now →
            </Link>
          </div>

        </div>

        {/* bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", margin: 0 }}>
            © 2026 Angra Physics & Chemistry Classes. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", margin: 0 }}>
            Kapurthala, Jalandhar
          </p>
        </div>

      </div>
    </footer>
  );
}