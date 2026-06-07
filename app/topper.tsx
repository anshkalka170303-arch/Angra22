"use client";

import Image from "next/image";
import { useState } from "react";

type Topper = {
  name: string;
  exam: string;
  marks: string;
  percentage: string;
  rank?: string;
  subject: string;
  year: string;
  quote: string;
  // Set photo to a real path like "/toppers/arjun.jpg" once photos are ready.
  // Leave as null to show the initials fallback.
  photo: string | null;
};

const TOPPERS: Topper[] = [
  {
    name: "Arjun Rao",
    exam: "JEE Advanced",
    marks: "312 / 360",
    percentage: "86.7%",
    rank: "AIR 142",
    subject: "Physics & Chemistry",
    year: "2024",
    quote: "The way concepts were broken down here — I never had to mug up a single formula.",
    photo: null,
  },
  {
    name: "Priya Sharma",
    exam: "NEET UG",
    marks: "710 / 720",
    percentage: "98.6%",
    rank: "AIR 89",
    subject: "Chemistry",
    year: "2024",
    quote: "Organic chemistry finally made sense. Every reaction had a reason.",
    photo: null,
  },
  {
    name: "Nikhil Kulkarni",
    exam: "CBSE Board",
    marks: "490 / 500",
    percentage: "98%",
    subject: "Physics",
    year: "2024",
    quote: "I came here struggling with mechanics. I left with a 98% and a love for the subject.",
    photo: null,
  },
  {
    name: "Sneha Mishra",
    exam: "JEE Mains",
    marks: "285 / 300",
    percentage: "95%",
    rank: "AIR 610",
    subject: "Physics & Chemistry",
    year: "2023",
    quote: "The problem-solving approach here is different — you actually think, not just memorise.",
    photo: null,
  },
  {
    name: "Rahul Tiwari",
    exam: "NEET UG",
    marks: "695 / 720",
    percentage: "96.5%",
    rank: "AIR 244",
    subject: "Chemistry",
    year: "2023",
    quote: "Sir's notes alone are worth more than three different textbooks combined.",
    photo: null,
  },
  {
    name: "Aditi More",
    exam: "Punjab Board",
    marks: "485 / 500",
    percentage: "97%",
    subject: "Physics",
    year: "2023",
    quote: "Small batch size meant every doubt got answered. No one gets left behind.",
    photo: null,
  },
];

// Numbers shown above the cards
const BOARD_STATS = [
  { n: "94%",   label: "CBSE avg score" },
  { n: "96%",   label: "Punjab Board avg" },
  { n: "AIR 89", label: "Best NEET rank" },
  { n: "AIR 142", label: "Best JEE rank" },
];

const YEARS = ["All", "2024", "2023"];

const PALETTES = [
  { bg: "#dff0e8", text: "#0a5e42" },
  { bg: "#dce8f5", text: "#1a4a7a" },
  { bg: "#f0e8dc", text: "#6b3a12" },
  { bg: "#ece8f5", text: "#3d2a7a" },
  { bg: "#f5dce8", text: "#7a1a3d" },
  { bg: "#e8f5dc", text: "#3a7a1a" },
];

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export default function TopperSection() {
  const [year, setYear] = useState("All");
  const list = year === "All" ? TOPPERS : TOPPERS.filter((t) => t.year === year);

  return (
    <section
      style={{
        background: "#ffffff",
        borderTop: "1px solid #e6e4dc",
        padding: "96px 0 112px",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: 1080 }}>

        {/* ── header row ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div style={{ maxWidth: 520 }}>
            <p style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "1.6px",
              textTransform: "uppercase", color: "#1D9E75", margin: "0 0 14px",
            }}>
              Our Results
            </p>
            <h2 style={{
              fontSize: "clamp(2rem, 5vw, 3.4rem)", fontWeight: 800,
              letterSpacing: "-0.04em", lineHeight: 0.96, color: "#0a1410", margin: "0 0 18px",
            }}>
              Students who
              <br />
              made it.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "#6b6b66", margin: 0 }}>
              Real scores. Real ranks. Across CBSE boards, Punjab boards, JEE and NEET —
              from students who sat in the same classroom you're looking at right now.
            </p>
          </div>

          {/* tutor tagline */}
          <div style={{
            background: "#f9f8f6", border: "1px solid #e6e4dc",
            borderRadius: 16, padding: "22px 24px", maxWidth: 300, flexShrink: 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "linear-gradient(135deg, #1D9E75, #0a5e42)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                  <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.8" />
                  <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.8" transform="rotate(60 14 14)" />
                  <ellipse cx="14" cy="14" rx="12" ry="5" stroke="white" strokeWidth="1.8" transform="rotate(120 14 14)" />
                  <circle cx="14" cy="14" r="2.5" fill="white" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1410", letterSpacing: "-0.2px" }}>
                  Angra Sir
                </div>
                <div style={{ fontSize: 11, color: "#aeada7", fontWeight: 500, marginTop: 1 }}>
                  Physics & Chemistry · 12 yrs
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "#58574f", margin: 0, fontStyle: "italic" }}>
              "I don't teach to the exam. I teach until the concept is yours — then the exam takes care of itself."
            </p>
          </div>
        </div>

        {/* ── board numbers strip ── */}
        <div
          className="grid grid-cols-2 md:grid-cols-4"
          style={{
            background: "#f9f8f6",
            border: "1px solid #e6e4dc",
            borderRadius: 14,
            marginBottom: 32,
            overflow: "hidden",
          }}
        >
          {BOARD_STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: "20px 24px",
                borderRight: i < BOARD_STATS.length - 1 ? "1px solid #e6e4dc" : "none",
              }}
            >
              <div style={{
                fontSize: 22, fontWeight: 800, color: "#0a1410",
                letterSpacing: "-0.5px", lineHeight: 1,
              }}>
                {s.n}
              </div>
              <div style={{ fontSize: 11.5, color: "#aeada7", marginTop: 5, fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── year filter ── */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {YEARS.map((y) => (
            <button
              key={y}
              onClick={() => setYear(y)}
              style={{
                padding: "6px 16px", borderRadius: 8, fontSize: 13,
                fontWeight: 600, cursor: "pointer", border: "1px solid",
                borderColor: year === y ? "#0a1410" : "#dddcd5",
                background: year === y ? "#0a1410" : "transparent",
                color: year === y ? "#fff" : "#888885",
                transition: "all 0.18s ease", letterSpacing: "-0.1px",
              }}
            >
              {y === "All" ? "All batches" : `Batch ${y}`}
            </button>
          ))}
        </div>

        {/* ── cards grid ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ gap: 1, border: "1px solid #e6e4dc", borderRadius: 16, overflow: "hidden" }}
        >
          {list.map((t, i) => {
            const pal = PALETTES[i % PALETTES.length];
            return <Card key={t.name} t={t} pal={pal} />;
          })}
        </div>

      </div>
    </section>
  );
}

function Card({ t, pal }: { t: Topper; pal: { bg: string; text: string } }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#fafaf8" : "#ffffff",
        padding: "28px 24px",
        borderRight: "1px solid #e6e4dc",
        borderBottom: "1px solid #e6e4dc",
        display: "flex", flexDirection: "column", gap: 16,
        transition: "background 0.18s ease", cursor: "default",
      }}
    >
      {/* photo / initials */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {t.photo ? (
          /* Real photo — add student images to /public/toppers/<filename>.jpg */
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            overflow: "hidden", flexShrink: 0, position: "relative",
          }}>
            <Image
              src={t.photo}
              alt={t.name}
              fill
              sizes="52px"
              style={{ objectFit: "cover" }}
            />
          </div>
        ) : (
          /* Initials fallback until photo is provided */
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: pal.bg, display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 16, fontWeight: 700,
            color: pal.text, flexShrink: 0, letterSpacing: "0.5px",
          }}>
            {initials(t.name)}
          </div>
        )}
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0a1410", letterSpacing: "-0.25px", lineHeight: 1.2 }}>
            {t.name}
          </div>
          <div style={{ fontSize: 11.5, color: "#aeada7", marginTop: 3, fontWeight: 500 }}>
            {t.subject} · {t.year}
          </div>
        </div>
      </div>

      {/* quote */}
      <p style={{ fontSize: 13.5, lineHeight: 1.75, color: "#58574f", margin: 0, fontStyle: "italic", flexGrow: 1 }}>
        "{t.quote}"
      </p>

      {/* score strip */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingTop: 14, borderTop: "1px solid #eeece5",
      }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#aeada7", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 2 }}>
            {t.exam}
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#0a1410", letterSpacing: "-0.5px", lineHeight: 1 }}>
            {t.marks}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#1D9E75", letterSpacing: "-0.5px", lineHeight: 1 }}>
            {t.percentage}
          </div>
          {t.rank && (
            <div style={{ fontSize: 11, fontWeight: 600, color: "#aeada7", marginTop: 3 }}>
              {t.rank}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}