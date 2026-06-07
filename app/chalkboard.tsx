"use client";

function ChalkPath({ d, len, delay = 0, duration = 1.2, opacity = 0.92, color = "rgba(255,255,255,0.92)", sw = 2.4 }:
  { d: string; len: number; delay?: number; duration?: number; opacity?: number; color?: string; sw?: number }) {
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      style={{
        strokeDasharray: len, strokeDashoffset: len,
        ["--len" as string]: len, opacity,
        animation: `chalkDraw ${duration}s ease forwards ${delay}s`,
        filter: "url(#chalk)",
      }} />
  );
}

function ChalkText({ x, y, children, delay = 0, fontSize = 13, opacity = 0.9, color = "rgba(255,255,255,0.92)", anchor = "start" }:
  { x: number; y: number; children: React.ReactNode; delay?: number; fontSize?: number; opacity?: number; color?: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={fontSize} fill={color} fontFamily="monospace" fontWeight="400" textAnchor={anchor}
      style={{ opacity: 0, animation: `chalkFade 0.5s ease forwards ${delay}s`, filter: "url(#chalk)" }}>
      {children}
    </text>
  );
}

function Smudge({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} fill="rgba(255,255,255,0.025)" rx="4" filter="url(#chalk)" />;
}

export default function Chalkboard() {
  const Y = "#ffe033";
  const G = "rgba(140,255,170,0.95)";

  return (
    <div style={{
      width: "100%", borderRadius: 20, overflow: "hidden",
      background: "#17302500",
      boxShadow: "0 28px 72px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
      position: "relative",
    }}>
      {/* wooden frame */}
      <div style={{
        position: "absolute", inset: 0, borderRadius: 20,
        border: "14px solid #2a1a0e",
        boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.04), inset 0 0 20px rgba(0,0,0,0.4)",
        pointerEvents: "none", zIndex: 2,
      }} />
      {/* chalk tray */}
      <div style={{
        position: "absolute", bottom: 14, left: 14, right: 14, height: 10,
        background: "#1a0e06", borderRadius: "0 0 4px 4px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.4)",
        display: "flex", alignItems: "center", gap: 8, padding: "0 12px",
        zIndex: 3,
      }}>
        {["#f5f0e8","#f5d76e","rgba(160,240,190,0.9)","#f5f0e8","#f5f0e8"].map((c,i) => (
          <div key={i} style={{ width: 28, height: 6, borderRadius: 3, background: c, opacity: 0.7 }} />
        ))}
      </div>

      <svg viewBox="0 0 520 400" width="100%" style={{ display: "block", background: "#1c3a2a" }}
        aria-label="Chalkboard with physics and chemistry equations">
        <defs>
          <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="smudge" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
            <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
          </filter>
          <pattern id="boardTexture" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#1c3a2a" />
            <rect width="1" height="1" x="0" y="0" fill="rgba(255,255,255,0.008)" />
          </pattern>
        </defs>

        <rect width="520" height="400" fill="url(#boardTexture)" />

        {[55, 110, 170, 230, 285, 345].map(y => (
          <line key={y} x1="16" y1={y} x2="504" y2={y}
            stroke="rgba(255,255,255,0.03)" strokeWidth="0.6" strokeDasharray="6 8" />
        ))}

        <line x1="262" y1="18" x2="262" y2="382"
          stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" strokeDasharray="4 8" />

        <Smudge x={140} y={140} w={80} h={20} />
        <Smudge x={320} y={240} w={60} h={16} />
        <Smudge x={60} y={300} w={50} h={14} />

        {/* LEFT COLUMN */}
        <ChalkText x={22} y={32} delay={0} fontSize={9} opacity={0.4}>01  Newton&apos;s Second Law of Motion</ChalkText>
        <ChalkPath d="M22 36 L240 36" len={218} delay={0.05} duration={0.6} opacity={0.15} />
        <ChalkPath d="M30 50 L30 86 M30 50 L52 50 M30 66 L48 66" len={74} delay={0.2} duration={0.6} />
        <ChalkPath d="M60 68 L72 68 M60 76 L72 76" len={26} delay={0.8} duration={0.3} />
        <ChalkPath d="M80 86 L80 58 C80 48 90 48 90 58 L90 86 M90 58 C90 48 100 48 100 58 L100 86" len={96} delay={1.1} duration={0.7} />
        <ChalkPath d="M112 86 C110 68 120 56 128 60 C136 64 136 86 136 86 M122 82 C122 74 136 74 136 86" len={82} delay={1.7} duration={0.6} />
        <ChalkPath d="M38 108 L90 108" len={52} delay={2.2} duration={0.5} opacity={0.5} />
        {[42,52,62,72,82].map(x => (
          <ChalkPath key={x} d={`M${x} 108 L${x-5} 116`} len={10} delay={2.7} duration={0.15} opacity={0.3} />
        ))}
        <ChalkPath d="M50 86 L80 86 L80 108 L50 108 Z" len={88} delay={2.9} duration={0.7} opacity={0.6} />
        <ChalkPath d="M80 97 L108 97" len={28} delay={3.6} duration={0.4} color={Y} />
        <ChalkPath d="M108 97 L100 92 M108 97 L100 102" len={18} delay={4} duration={0.2} color={Y} />
        <ChalkText x={112} y={101} delay={4.2} fontSize={12} color={Y}>F</ChalkText>
        <ChalkPath d="M65 80 L65 72" len={8} delay={4.4} duration={0.2} color={Y} />
        <ChalkPath d="M65 72 L61 78 M65 72 L69 78" len={12} delay={4.6} duration={0.2} color={Y} />
        <ChalkText x={68} y={74} delay={4.8} fontSize={9} color={Y}>a</ChalkText>

        <ChalkText x={22} y={148} delay={0.3} fontSize={9} opacity={0.4}>02  Coulomb&apos;s Law — Electrostatics</ChalkText>
        <ChalkPath d="M22 152 L240 152" len={218} delay={0.35} duration={0.6} opacity={0.15} />
        <ChalkText x={22} y={174} delay={0.8} fontSize={14}>F  =  k ·</ChalkText>
        <ChalkText x={106} y={170} delay={1.4} fontSize={12}>q₁q₂</ChalkText>
        <ChalkPath d="M104 174 L134 174" len={30} delay={1.9} duration={0.3} />
        <ChalkText x={112} y={186} delay={2.2} fontSize={12}>r²</ChalkText>
        <ChalkPath d="M32 212 a12,12 0 1,0 24,0 a12,12 0 1,0 -24,0" len={76} delay={2.6} duration={0.6} />
        <ChalkText x={40} y={217} delay={3.2} fontSize={11} color={Y}>+</ChalkText>
        <ChalkPath d="M100 212 a12,12 0 1,0 24,0 a12,12 0 1,0 -24,0" len={76} delay={3.4} duration={0.6} />
        <ChalkPath d="M106 212 L118 212" len={12} delay={4} duration={0.2} />
        <ChalkPath d="M56 212 L72 212" len={16} delay={4.2} duration={0.3} color={Y} />
        <ChalkPath d="M72 212 L64 207 M72 212 L64 217" len={16} delay={4.5} duration={0.2} color={Y} />
        <ChalkPath d="M100 212 L84 212" len={16} delay={4.7} duration={0.3} color={Y} />
        <ChalkPath d="M84 212 L92 207 M84 212 L92 217" len={16} delay={5} duration={0.2} color={Y} />
        <ChalkText x={70} y={232} delay={5.2} fontSize={9} opacity={0.45}>attractive force</ChalkText>

        <ChalkText x={22} y={262} delay={0.5} fontSize={9} opacity={0.4}>03  Thermodynamics</ChalkText>
        <ChalkPath d="M22 266 L240 266" len={218} delay={0.55} duration={0.6} opacity={0.15} />
        <ChalkText x={22} y={292} delay={1} fontSize={16} color={Y}>PV = nRT</ChalkText>
        <ChalkText x={22} y={316} delay={1.8} fontSize={13}>ΔG = ΔH − TΔS</ChalkText>
        <ChalkText x={22} y={338} delay={2.5} fontSize={11} opacity={0.45}>G&lt;0 → spontaneous reaction</ChalkText>
        <ChalkPath d="M30 368 L30 348" len={20} delay={3} duration={0.3} opacity={0.5} />
        <ChalkPath d="M30 348 L26 355 M30 348 L34 355" len={14} delay={3.3} duration={0.2} opacity={0.5} />
        <ChalkText x={32} y={349} delay={3.5} fontSize={8} opacity={0.45}>P</ChalkText>
        <ChalkPath d="M30 368 L130 368" len={100} delay={3.7} duration={0.5} opacity={0.5} />
        <ChalkPath d="M130 368 L123 364 M130 368 L123 372" len={14} delay={4.2} duration={0.2} opacity={0.5} />
        <ChalkText x={133} y={372} delay={4.4} fontSize={8} opacity={0.45}>V</ChalkText>
        <ChalkPath d="M36 362 Q70 320 120 312" len={100} delay={4.6} duration={0.8} color={G} />
        <ChalkPath d="M36 370 Q70 340 120 334" len={88} delay={5.4} duration={0.7} color={G} opacity={0.55} />

        {/* RIGHT COLUMN */}
        <ChalkText x={274} y={32} delay={0.1} fontSize={9} opacity={0.4}>04  Wave Motion &amp; Optics</ChalkText>
        <ChalkPath d="M274 36 L504 36" len={230} delay={0.15} duration={0.6} opacity={0.15} />
        <ChalkPath
          d="M274 70 C287 46,300 46,313 70 C326 94,339 94,352 70 C365 46,378 46,391 70 C404 94,417 94,430 70 C443 46,456 46,469 70"
          len={290} delay={0.4} duration={2} />
        <ChalkPath d="M270 46 L270 94" len={48} delay={2.3} duration={0.4} opacity={0.35} />
        <ChalkPath d="M268 46 L272 46 M268 94 L272 94" len={8} delay={2.7} duration={0.2} opacity={0.35} />
        <ChalkText x={254} y={73} delay={2.9} fontSize={10} color={Y}>A</ChalkText>
        <ChalkPath d="M274 102 L352 102" len={78} delay={3.1} duration={0.5} opacity={0.4} />
        <ChalkPath d="M274 100 L274 104 M352 100 L352 104" len={8} delay={3.6} duration={0.2} opacity={0.4} />
        <ChalkText x={305} y={114} delay={3.8} fontSize={11} color={Y}>λ</ChalkText>
        <ChalkText x={274} y={132} delay={4} fontSize={13}>v = fλ       c = 3×10⁸ m/s</ChalkText>
        <ChalkPath d="M360 148 L360 196" len={48} delay={4.4} duration={0.4} opacity={0.3} />
        <ChalkPath d="M360 148 L360 144 M360 148 L358 148 M360 148 L362 148" len={10} delay={4.8} duration={0.2} opacity={0.3} />
        <ChalkPath d="M320 148 L360 172" len={46} delay={5} duration={0.5} color={Y} />
        <ChalkPath d="M360 172 L400 148" len={46} delay={5.5} duration={0.5} color={Y} />
        <ChalkPath d="M360 172 L380 196" len={30} delay={6} duration={0.4} color={G} />
        <ChalkText x={322} y={167} delay={6.4} fontSize={9} opacity={0.5}>θ₁</ChalkText>
        <ChalkText x={364} y={190} delay={6.6} fontSize={9} color={G} opacity={0.7}>θ₂</ChalkText>
        <ChalkText x={390} y={207} delay={6.8} fontSize={10} color={G}>n₁sinθ₁ = n₂sinθ₂</ChalkText>

        <ChalkText x={274} y={232} delay={0.6} fontSize={9} opacity={0.4}>05  Atomic Structure — Bohr Model</ChalkText>
        <ChalkPath d="M274 236 L504 236" len={230} delay={0.65} duration={0.6} opacity={0.15} />
        <ChalkPath d="M362 280 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0" len={64} delay={1.1} duration={0.5} />
        <ChalkText x={364} y={284} delay={1.6} fontSize={9} color={Y}>p⁺n</ChalkText>
        <ChalkPath d="M340 280 a32,32 0 1,0 64,0 a32,32 0 1,0 -64,0" len={202} delay={1.8} duration={1.1} opacity={0.5} />
        <ChalkPath d="M404 280 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0" len={32} delay={2.9} duration={0.4} color={Y} />
        <ChalkPath d="M320 280 a52,52 0 1,0 104,0 a52,52 0 1,0 -104,0" len={328} delay={3.3} duration={1.4} opacity={0.4} />
        <ChalkPath d="M424 280 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0" len={32} delay={4.7} duration={0.4} color={Y} />
        <ChalkPath d="M307 280 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0" len={32} delay={4.9} duration={0.4} color={Y} />
        <ChalkPath d="M297 280 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0" len={472} delay={5.1} duration={1.8} opacity={0.3} />
        <ChalkText x={276} y={256} delay={6.9} fontSize={9} opacity={0.4}>K  L  M  shells</ChalkText>
        <ChalkText x={274} y={370} delay={7.2} fontSize={11} color={Y}>Eₙ = −13.6 / n²  eV</ChalkText>
        <ChalkText x={274} y={388} delay={7.5} fontSize={9} opacity={0.35}>E=mc²   KE=hf−φ   λ=h/mv</ChalkText>
      </svg>
    </div>
  );
}