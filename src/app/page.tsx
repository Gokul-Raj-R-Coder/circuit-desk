"use client";

const categories = [
  {
    title: "DC Circuits",
    description: "Ohm's Law, voltage divider, Thevenin, power",
    icon: "⚡",
    color: "#1d4ed8",
    href: "/calculators/dc-circuits",
    count: 8
  },
  {
    title: "AC Circuits",
    description: "Impedance, reactance, power factor, phasors",
    icon: "〜",
    color: "#7c3aed",
    href: "/calculators/ac-circuits",
    count: 7
  },
  {
    title: "BJT & MOSFET",
    description: "Biasing, Q-point, gain, transconductance",
    icon: "🔧",
    color: "#065f46",
    href: "/calculators/bjt-mosfet",
    count: 7
  },
  {
    title: "Op-Amp",
    description: "Inverting, non-inverting, summing, filters",
    icon: "△",
    color: "#92400e",
    href: "/calculators/op-amp",
    count: 7
  },
  {
    title: "Filters",
    description: "Low pass, high pass, band pass, Butterworth",
    icon: "◎",
    color: "#831843",
    href: "/calculators/filters",
    count: 5
  },
  {
    title: "Digital Electronics",
    description: "Number systems, logic gates, flip-flops",
    icon: "01",
    color: "#1e3a5f",
    href: "/calculators/digital",
    count: 5
  },
  {
    title: "Signals & Systems",
    description: "Nyquist rate, energy, power, Fourier",
    icon: "∿",
    color: "#3b1f6e",
    href: "/calculators/signals",
    count: 4
  },
  {
    title: "Communication",
    description: "AM/FM, bandwidth, SNR, modulation index",
    icon: "📡",
    color: "#134e4a",
    href: "/calculators/communication",
    count: 6
  },
];

export default function Home() {
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px" }}>

      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: "64px" }}>
        <div style={{
          display: "inline-block",
          background: "#1e3a5f",
          color: "#60a5fa",
          fontSize: "13px",
          fontWeight: 600,
          padding: "6px 16px",
          borderRadius: "999px",
          marginBottom: "20px",
          letterSpacing: "0.05em"
        }}>
          FREE & OPEN SOURCE
        </div>
        <h1 style={{
          fontSize: "clamp(32px, 5vw, 52px)",
          fontWeight: 800,
          color: "#f1f5f9",
          lineHeight: 1.15,
          marginBottom: "20px"
        }}>
          Every ECE Calculator<br />
          <span style={{ color: "#60a5fa" }}>in One Place</span>
        </h1>
        <p style={{
          fontSize: "18px",
          color: "#94a3b8",
          maxWidth: "520px",
          margin: "0 auto 32px",
          lineHeight: 1.6
        }}>
          No account. No ads. No scattered websites.<br />
          Formulas shown. Solve for any variable.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          {["✓ Solve for any variable", "✓ Formula with steps", "✓ Circuit diagrams", "✓ Shareable links"].map(f => (
            <span key={f} style={{
              background: "#1e293b",
              color: "#94a3b8",
              fontSize: "13px",
              padding: "6px 14px",
              borderRadius: "6px",
              border: "1px solid #334155"
            }}>{f}</span>
          ))}
        </div>
      </div>

      {/* Category Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "16px"
      }}>
        {categories.map((cat) => (
          <a key={cat.title} href={cat.href} style={{ textDecoration: "none" }}>
            <div style={{
              background: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "12px",
              padding: "24px",
              cursor: "pointer",
              transition: "border-color 0.2s",
              height: "100%"
            }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "#60a5fa")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "#334155")}
            >
              <div style={{
                width: "44px", height: "44px",
                background: cat.color,
                borderRadius: "10px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px",
                marginBottom: "16px"
              }}>
                {cat.icon}
              </div>
              <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>
                {cat.title}
              </h2>
              <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.5, marginBottom: "16px" }}>
                {cat.description}
              </p>
              <span style={{ fontSize: "12px", color: "#475569" }}>
                {cat.count} calculators →
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center",
        marginTop: "80px",
        paddingTop: "32px",
        borderTop: "1px solid #1e293b",
        color: "#475569",
        fontSize: "13px"
      }}>
        Open source · Built for ECE students · MIT License
      </div>
    </div>
  );
}