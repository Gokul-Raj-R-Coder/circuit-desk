export function ohmsLaw(values: {
  V?: number;
  I?: number;
  R?: number;
}): { result: number; variable: string; unit: string; steps: string[] } {
  const { V, I, R } = values;

  if (V === undefined && I !== undefined && R !== undefined) {
    const result = I * R;
    return {
      result,
      variable: "V",
      unit: "V",
      steps: [
        "Formula: V = I × R",
        `Substituting: V = ${I} × ${R}`,
        `Result: V = ${result} V`
      ]
    };
  }
  if (I === undefined && V !== undefined && R !== undefined) {
    const result = V / R;
    return {
      result,
      variable: "I",
      unit: "A",
      steps: [
        "Formula: I = V / R",
        `Substituting: I = ${V} / ${R}`,
        `Result: I = ${result.toFixed(4)} A`
      ]
    };
  }
  if (R === undefined && V !== undefined && I !== undefined) {
    const result = V / I;
    return {
      result,
      variable: "R",
      unit: "Ω",
      steps: [
        "Formula: R = V / I",
        `Substituting: R = ${V} / ${I}`,
        `Result: R = ${result.toFixed(4)} Ω`
      ]
    };
  }

  throw new Error("Provide exactly two values to solve for the third.");
}