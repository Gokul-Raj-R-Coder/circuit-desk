"use client";
import { useState } from "react";
import Link from "next/link";
import { ohmsLaw } from "@/lib/math/dc-circuits";

const variables = [
  { key: "V", label: "Voltage", unit: "V", symbol: "V" },
  { key: "I", label: "Current", unit: "A", symbol: "I" },
  { key: "R", label: "Resistance", unit: "Ω", symbol: "R" },
];

export default function OhmsLaw() {
  const [solveFor, setSolveFor] = useState("V");
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ result: number; unit: string; steps: string[] } | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const activeVars = variables.filter(v => v.key !== solveFor);

  function calculate() {
    setError("");
    setResult(null);
    try {
      const values: Record<string, number> = {};
      for (const v of activeVars) {
        const val = parseFloat(inputs[v.key] || "");
        if (isNaN(val)) throw new Error(`Please enter a valid value for ${v.label}`);
        if (val === 0 && (v.key === "R" || v.key === "I")) throw new Error(`${v.label} cannot be zero`);
        values[v.key] = val;
      }
      const res = ohmsLaw(values);
      setResult(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    }
  }

  function reset() {
    setInputs({});
    setResult(null);
    setError("");
  }

  function copyLink() {
    const params = new URLSearchParams({ solveFor, ...inputs });
    const base = window.location.origin + window.location.pathname;
    navigator.clipboard.writeText(`${base}?${params.toString()}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 24px" }}>

      {/* Breadcrumb */}
      <div style={{ fontSize: "13px", color: "#475569", marginBottom: "24px" }}>
        <Link href="/" style={{ color: "#475569", textDecoration: "none" }}>Home</Link>
        {" → "}
        <Link href="/calculators/dc-circuits" style={{ color: "#475569", textDecoration: "none" }}>DC Circuits</Link>
        {" → "}
        <span style={{ color: "#94a3b8" }}>Ohm&apos;s Law</span>
      </div>

      {/* Header */}
      <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#f1f5f9", marginBottom: "8px" }}>
        Ohm&apos;s Law Calculator
      </h1>
      <p style={{ color: "#64748b", fontSize: "15px", marginBottom: "32px", lineHeight: 1.6 }}>
        Calculate Voltage, Current, or Resistance using Ohm&apos;s Law:{" "}
        <strong style={{ color: "#93c5fd" }}>V = I × R</strong>.
        Select the variable you want to solve for, then enter the other two values.
      </p>

      {/* Calculator Card */}
      <div style={{
        background: "#1e293b",
        border: "1px solid #334155",
        borderRadius: "16px",
        padding: "32px",
        marginBottom: "24px"
      }}>

        {/* Solve For Toggle */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ fontSize: "13px", fontWeight: 600, color: "#94a3b8", letterSpacing: "0.05em", display: "block", marginBottom: "10px" }}>
            SOLVE FOR
          </label>
          <div style={{ display: "flex", gap: "8px" }}>
            {variables.map(v => (
              <button
                key={v.key}
                onClick={() => { setSolveFor(v.key); setResult(null); setError(""); }}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  border: "1px solid",
                  borderColor: solveFor === v.key ? "#3b82f6" : "#334155",
                  background: solveFor === v.key ? "#1d4ed8" : "#0f172a",
                  color: solveFor === v.key ? "#fff" : "#64748b",
                  fontWeight: 600,
                  fontSize: "14px",
                  cursor: "pointer"
                }}
              >
                {v.symbol} ({v.unit})
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
          {activeVars.map(v => (
            <div key={v.key}>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "#94a3b8", display: "block", marginBottom: "8px" }}>
                {v.label} ({v.unit})
              </label>
              <input
                type="number"
                placeholder={`Enter ${v.label} in ${v.unit}`}
                value={inputs[v.key] || ""}
                onChange={e => setInputs(prev => ({ ...prev, [v.key]: e.target.value }))}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  background: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#f1f5f9",
                  fontSize: "15px",
                  outline: "none"
                }}
              />
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={calculate}
            style={{
              flex: 1,
              padding: "12px",
              background: "#1d4ed8",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Calculate
          </button>
          <button
            onClick={reset}
            style={{
              padding: "12px 20px",
              background: "#0f172a",
              color: "#64748b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "15px",
              cursor: "pointer"
            }}
          >
            Reset
          </button>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            marginTop: "16px",
            padding: "12px 16px",
            background: "#450a0a",
            border: "1px solid #7f1d1d",
            borderRadius: "8px",
            color: "#fca5a5",
            fontSize: "14px"
          }}>
            {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div style={{
            marginTop: "20px",
            padding: "20px",
            background: "#0f172a",
            border: "1px solid #1d4ed8",
            borderRadius: "12px"
          }}>
            <div style={{ fontSize: "13px", color: "#64748b", marginBottom: "8px", fontWeight: 600 }}>RESULT</div>
            <div style={{ fontSize: "32px", fontWeight: 800, color: "#60a5fa", marginBottom: "16px" }}>
              {variables.find(v => v.key === solveFor)?.symbol} = {result.result.toFixed(4)} {result.unit}
            </div>

            {/* Steps */}
            <div style={{ borderTop: "1px solid #1e293b", paddingTop: "16px" }}>
              <div style={{ fontSize: "13px", color: "#64748b", marginBottom: "10px", fontWeight: 600 }}>SOLUTION STEPS</div>
              {result.steps.map((step, i) => (
                <div key={i} style={{
                  fontSize: "13px",
                  color: i === result.steps.length - 1 ? "#86efac" : "#94a3b8",
                  fontFamily: "monospace",
                  marginBottom: "4px"
                }}>
                  {step}
                </div>
              ))}
            </div>

            {/* Share */}
            <button
              onClick={copyLink}
              style={{
                marginTop: "16px",
                padding: "8px 16px",
                background: copied ? "#166534" : "#1e293b",
                color: copied ? "#86efac" : "#64748b",
                border: "1px solid #334155",
                borderRadius: "6px",
                fontSize: "13px",
                cursor: "pointer"
              }}
            >
              {copied ? "✓ Link copied!" : "⎘ Copy shareable link"}
            </button>
          </div>
        )}
      </div>

      {/* Formula Reference */}
      <div style={{
        background: "#1e293b",
        border: "1px solid #334155",
        borderRadius: "12px",
        padding: "24px"
      }}>
        <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9", marginBottom: "16px" }}>
          Formula Reference
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            ["Voltage", "V = I × R"],
            ["Current", "I = V / R"],
            ["Resistance", "R = V / I"],
          ].map(([label, formula]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
              <span style={{ color: "#64748b" }}>{label}</span>
              <span style={{ color: "#93c5fd", fontFamily: "monospace" }}>{formula}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}