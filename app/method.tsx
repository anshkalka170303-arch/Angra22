"use client";

import { useState, useEffect, useCallback } from "react";

const STEPS = [
  {
    num: "01",
    title: "Concept first, formula later",
    body: "Every topic starts with the why — not the equation. We build mental models so that formulas become obvious, not memorised.",
    detail: "Most coaching centres hand you a formula sheet on day one. We don't touch a formula until you can explain the phenomenon it describes. That order matters.",
  },
  {
    num: "02",
    title: "Daily problem sets — graded by difficulty",
    body: "Each class ends with a set of 5–8 problems: 2 straightforward, 3 moderate, and at least one that makes you think hard.",
    detail: "The hard problem is never skipped. It's the one that shows you whether you understood the concept or just memorised the steps.",
  },
  {
    num: "03",
    title: "Weekly test series",
    body: "Every Saturday is a timed test — CBSE, JEE, or NEET pattern depending on your batch. Results are reviewed question by question on Monday.",
    detail: "We track which question types trip you up across tests. Patterns in your mistakes reveal the gaps — and those get targeted specifically.",
  },
  {
    num: "04",
    title: "1-on-1 doubt sessions",
    body: "Every student gets dedicated one-on-one time. No queue of 40 students waiting. Doubt sessions are booked by the student, not squeezed at the end of class.",
    detail: "A doubt that stays unresolved for more than 24 hours compounds into confusion across three more topics. We treat doubt resolution as urgent.",
  },
  {
    num: "05",
    title: "Handwritten notes — yours to keep",
    body: "We don't hand out pre-printed PDFs. Notes are built live on the board, and students write them down. The act of writing is part of the learning.",
    detail: "Research backs this up, but so does 12 years of watching students. The ones who write their own notes consistently outperform the ones who photograph the board.",
  },
  {
    num: "06",
    title: "Parent progress reports",
    body: "Monthly written summaries go to every parent — test scores, attendance, topics covered, and a candid note on where the student needs to push harder.",
    detail: "Not a generic report card. A real note from the teacher. Parents should know what's happening in the classroom.",
  },
];

const INTERVAL = 3500;

export default function MethodSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  const advance = useCallback((next: number) => {
    setAnimating(true);
    setTimeout(() => {
      setActive(next);
      setAnimating(false);
    }, 220);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      advance((active + 1) % STEPS.length);
    }, INTERVAL);
    return () => clearInterval(t);
  }, [active, paused, advance]);

  const handleClick = (i: number) => {
    setPaused(true);
    advance(i);
  };

  return (
    <section
      style={{
        background: "#f9f8f6",
        borderTop: "1px solid #e6e4dc",
        padding: "96px 0 112px",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: 1080 }}>

        {/* header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "1.6px",
              textTransform: "uppercase", color: "#1D9E75", margin: "0 0 14px",
            }}>
              How we teach
            </p>
            <h2 style={{
              fontSize: "clamp(2rem, 5vw, 3.4rem)", fontWeight: 800,
              letterSpacing: "-0.04em", lineHeight: 0.96, color: "#0a1410", margin: 0,
            }}>
              The method
              <br />
              behind the marks.
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#6b6b66",
              maxWidth: 380, margin: 0, textAlign: "right",
            }}>
              Six things we do differently — and why each one shows up in the results.
            </p>
            {/* auto-play toggle */}
            <button
              onClick={() => setPaused((p) => !p)}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                background: "none", border: "1px solid #dddcd5",
                borderRadius: 8, padding: "5px 12px",
                fontSize: 12, fontWeight: 600, color: "#888885",
                cursor: "pointer", letterSpacing: "-0.1px",
                transition: "border-color 0.18s ease, color 0.18s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "#1D9E75";
                el.style.color = "#1D9E75";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "#dddcd5";
                el.style.color = "#888885";
              }}
            >
              {paused ? (
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <polygon points="2,1 10,5.5 2,10" fill="currentColor" />
                </svg>
              ) : (
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <rect x="1.5" y="1" width="3" height="9" rx="1" fill="currentColor" />
                  <rect x="6.5" y="1" width="3" height="9" rx="1" fill="currentColor" />
                </svg>
              )}
              {paused ? "Resume" : "Pause"}
            </button>
          </div>
        </div>

        {/* two-column */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 2 }}>

          {/* left: step list */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {STEPS.map((s, i) => (
              <button
                key={s.num}
                onClick={() => handleClick(i)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  padding: "20px 24px",
                  background: active === i ? "#ffffff" : "transparent",
                  border: "none",
                  borderBottom: "1px solid #e6e4dc",
                  borderLeft: active === i ? "3px solid #1D9E75" : "3px solid transparent",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background 0.25s ease, border-color 0.25s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* progress bar — only on active, only when not paused */}
                {active === i && !paused && (
                  <span
                    key={`bar-${i}-${paused}`}
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      height: 2,
                      background: "#1D9E75",
                      animation: `progress ${INTERVAL}ms linear forwards`,
                    }}
                  />
                )}

                <span style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.5px",
                  color: active === i ? "#1D9E75" : "#c8c6be",
                  marginTop: 2, flexShrink: 0,
                  transition: "color 0.25s ease",
                }}>
                  {s.num}
                </span>
                <div>
                  <div style={{
                    fontSize: 14, fontWeight: 600,
                    color: active === i ? "#0a1410" : "#58574f",
                    letterSpacing: "-0.2px", marginBottom: 4,
                    transition: "color 0.25s ease",
                  }}>
                    {s.title}
                  </div>
                  <div style={{
                    fontSize: 13, lineHeight: 1.65, color: "#aeada7",
                    display: active === i ? "none" : "block",
                  }}>
                    {s.body.split("—")[0].trim()}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* right: detail panel */}
          <div style={{
            background: "#ffffff",
            border: "1px solid #e6e4dc",
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minHeight: 360,
          }}>
            <div style={{
              opacity: animating ? 0 : 1,
              transform: animating ? "translateY(8px)" : "translateY(0)",
              transition: "opacity 0.22s ease, transform 0.22s ease",
            }}>
              <span style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "1.2px",
                textTransform: "uppercase", color: "#1D9E75",
                marginBottom: 16, display: "block",
              }}>
                {STEPS[active].num}
              </span>
              <h3 style={{
                fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 700,
                letterSpacing: "-0.03em", color: "#0a1410",
                lineHeight: 1.2, margin: "0 0 16px",
              }}>
                {STEPS[active].title}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "#58574f", margin: "0 0 20px" }}>
                {STEPS[active].body}
              </p>
              <p style={{
                fontSize: 14, lineHeight: 1.8, color: "#aeada7", margin: 0,
                paddingTop: 20, borderTop: "1px solid #eeece5",
              }}>
                {STEPS[active].detail}
              </p>
            </div>
          </div>

        </div>

        {/* dot indicators */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 28 }}>
          {STEPS.map((s, i) => (
            <button
              key={`dot-${s.num}`}
              onClick={() => handleClick(i)}
              aria-label={`Go to step ${i + 1}`}
              style={{
                width: active === i ? 20 : 7,
                height: 7,
                borderRadius: 9999,
                background: active === i ? "#1D9E75" : "#dddcd5",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "width 0.3s cubic-bezier(0.34,1.56,0.64,1), background 0.2s ease",
              }}
            />
          ))}
        </div>

      </div>

      {/* keyframe for progress bar */}
      <style>{`
        @keyframes progress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </section>
  );
}