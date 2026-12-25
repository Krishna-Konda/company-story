export const UNITS = { rupees: 1, lakhs: 1e5, crores: 1e7 } as const;
export const toINR = (v: number | null | undefined, unit: keyof typeof UNITS) => v == null ? null : Math.round(v * UNITS[unit] * 100) / 100;
export const inr = (v: number | null) => {
  if (v == null) return "Not available";
  const a = Math.abs(v), s = v < 0 ? "−" : "";
  const n = (x: number) => x.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return a >= 1e7 ? `${s}₹${n(a / 1e7)} Cr` : a >= 1e5 ? `${s}₹${n(a / 1e5)} L` : `${s}₹${n(a)}`;
};
export const pct = (v: number | null) => v == null ? "Not available" : `${v > 0 ? "+" : ""}${v.toLocaleString("en-IN", { maximumFractionDigits: 1 })}%`;
