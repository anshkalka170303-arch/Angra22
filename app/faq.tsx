"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What batches do you offer?",
    a: "We run three batches: Class 11, Class 12, and a combined JEE/NEET prep batch. Each has a maximum of 18 students. Timings are fixed per batch — reach out to check availability for the next session.",
  },
  {
    q: "Is there a separate batch for CBSE and Punjab Board students?",
    a: "No. The core Physics and Chemistry curriculum is the same — we cover every topic for both boards within the same batch. Board-specific exam strategy and paper patterns are handled in the final 6 weeks before exams.",
  },
  {
    q: "How is the weekly test structured?",
    a: "Saturday tests are 90 minutes long. The first 10 questions are straightforward application; the next 10 are moderate; the last 5 are difficulty-level questions close to JEE/NEET standard, regardless of which board you're targeting. This keeps every student sharp.",
  },
  {
    q: "My child is already in Class 12 and behind. Is it too late?",
    a: "No. We've had students join mid-year who cleared JEE Mains. What matters is honest assessment of where they are and a focused 4-month plan. We do a free diagnostic session before enrollment to set realistic expectations.",
  },
  {
    q: "Do you provide study material?",
    a: "Class notes are built live — students write their own. We also provide a curated problem set booklet at the start of each chapter. We don't hand out printed solutions; working through problems without a shortcut is part of the process.",
  },
  {
    q: "What's the fee structure?",
    a: "Fees are collected monthly and vary by batch. There are no annual lump-sum requirements. Contact us directly for the current fee schedule — we don't publish it here as it changes with batch availability.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      style={{
        background: "#0a1410",
        padding: "96px 0 112px",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: 1080 }}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">

          {/* left col */}
          <div className="flex flex-col justify-between">
            <div>
              <p style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "1.6px",
                textTransform: "uppercase", color: "#1D9E75", margin: "0 0 14px",
              }}>
                FAQ
              </p>
              <h2 style={{
                fontSize: "clamp(2rem, 5vw, 3.4rem)", fontWeight: 800,
                letterSpacing: "-0.04em", lineHeight: 0.96, color: "#ffffff", margin: "0 0 20px",
              }}>
                Questions
                <br />
                worth asking.
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(255,255,255,0.45)", margin: 0 }}>
                If something isn't answered here, come in for a free 30-minute
                diagnostic session — it's the best way to see if this is the right fit.
              </p>
            </div>

            {/* CTA */}
            <div style={{ marginTop: 48 }}>
              <a
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "13px 24px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#0a1410",
                  background: "#1D9E75",
                  textDecoration: "none",
                  letterSpacing: "-0.1px",
                  transition: "background 0.18s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#22b884";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#1D9E75";
                }}
              >
                Book a free session →
              </a>
            </div>
          </div>

          {/* right col: accordion */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {FAQS.map((f, i) => (
              <div
                key={i}
                style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 16,
                    padding: "20px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{
                    fontSize: 14.5,
                    fontWeight: 600,
                    color: open === i ? "#ffffff" : "rgba(255,255,255,0.65)",
                    letterSpacing: "-0.2px",
                    lineHeight: 1.4,
                    transition: "color 0.18s ease",
                  }}>
                    {f.q}
                  </span>
                  <span style={{
                    width: 20, height: 20, borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, marginTop: 2,
                    transition: "transform 0.25s ease, border-color 0.2s ease",
                    transform: open === i ? "rotate(45deg)" : "rotate(0)",
                    borderColor: open === i ? "rgba(29,158,117,0.6)" : "rgba(255,255,255,0.15)",
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <line x1="5" y1="1" x2="5" y2="9" stroke={open === i ? "#1D9E75" : "rgba(255,255,255,0.5)"} strokeWidth="1.4" strokeLinecap="round" />
                      <line x1="1" y1="5" x2="9" y2="5" stroke={open === i ? "#1D9E75" : "rgba(255,255,255,0.5)"} strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>

                <div style={{
                  maxHeight: open === i ? "300px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
                }}>
                  <p style={{
                    fontSize: 14,
                    lineHeight: 1.8,
                    color: "rgba(255,255,255,0.45)",
                    margin: "0 0 20px",
                    paddingRight: 32,
                  }}>
                    {f.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}