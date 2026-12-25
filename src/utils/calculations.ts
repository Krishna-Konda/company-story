export const growth = (cur: number | null, prev: number | null) => cur == null || prev == null || prev <= 0 ? null : (cur - prev) / prev * 100;
export const margin = (profit: number | null, rev: number | null) => profit == null || !rev || rev < 0 ? null : profit / rev * 100;
/* Flag: revenue at least triples, or falls to a third or less */
export const isUnusual = (cur: number | null, prev: number | null) => cur != null && prev != null && prev > 0 && (cur >= prev * 3 || cur <= prev / 3);
export const tone = (v: number | null | undefined) => v == null ? "" : v < 0 ? "text-[#DC2626]" : "text-[#16A34A]";
