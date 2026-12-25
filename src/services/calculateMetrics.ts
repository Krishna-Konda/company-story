import type { Rec } from "../types/filings";
import { growth, margin, isUnusual } from "../utils/calculations";
import { startYear, fyName } from "../utils/date";

export function yearly(chosen: Rec[]) {
  if (!chosen.length) return [];
  const first = startYear(chosen[0].fy!), last = startYear(chosen[chosen.length - 1].fy!);
  const rows = Array.from({ length: last - first + 1 }, (_, i) => {
    const fy = fyName(first + i), r = chosen.find(c => c.fy === fy);
    return { fy, id: r?.id, revenue: r?.revenue ?? null, profit: r?.profit ?? null };
  });
  return rows.map((r, i) => {
    const p = rows[i - 1];
    return { ...r, growth: growth(r.revenue, p?.revenue ?? null), margin: margin(r.profit, r.revenue), prevProfit: p?.profit ?? null, unusual: isUnusual(r.revenue, p?.revenue ?? null), prevId: p?.id };
  });
}
type Year = ReturnType<typeof yearly>[number];
