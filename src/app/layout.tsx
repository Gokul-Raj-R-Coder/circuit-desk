import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CircuitDesk — Free ECE Calculator",
  description: "Free open source ECE calculators for students. DC circuits, BJT, Op-Amp, filters and more. No account required.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav style={{
          background: "#0f172a",
          borderBottom: "1px solid #1e293b",
          padding: "0 24px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 100
        }}>
          <a href="/" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: "20px", fontWeight: 700, color: "#60a5fa" }}>Circuit</span>
            <span style={{ fontSize: "20px", fontWeight: 700, color: "#e2e8f0" }}>Desk</span>
          </a>
          <a href="https://github.com/Gokul-Raj-R-Coder/circuit-desk"
            target="_blank"
            style={{
              color: "#94a3b8",
              textDecoration: "none",
              fontSize: "14px",
              border: "1px solid #1e293b",
              padding: "6px 14px",
              borderRadius: "6px"
            }}>
            GitHub ↗
          </a>
        </nav>
        <main style={{ minHeight: "calc(100vh - 60px)" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
