import type { Rec } from "../types/filings";
import type { Issue, Insight } from "../types/report";
import { inr, pct } from "../utils/currency";
import { niceDate } from "../utils/date";
import type { Year } from "./calculateMetrics";
import { eventText } from "./buildTimeline";

export function describe_(y: Year) {
  if (!y.id) return "No accounts filing for this year.";
  if (y.profit != null && y.prevProfit != null && y.prevProfit < 0 && y.profit > 0) return "Moved from a loss to a profit.";
  if (y.revenue == null || y.profit == null) return "Some figures are not available.";
  const loss = y.profit < 0 ? `Made a loss of ${inr(-y.profit)}.` : "";
  if (y.growth == null || y.prevProfit == null) return loss || "Profitable. No prior year to compare.";
  const up = y.growth > 0, better = y.profit > y.prevProfit;
  const text = up && better ? "Revenue and profit both improved." : up ? "Revenue rose, but profit weakened." : better ? "Revenue did not grow, but profit improved." : "Revenue and profit did not improve.";
  return `${loss} ${text}`.trim();
}

export function generateInsights(unique: Rec[], years: Year[], issues: Issue[]) {
  const insights: Insight[] = [];
  const g = years.filter(y => y.growth != null).sort((a, b) => b.growth! - a.growth!);
  if (g[0]?.growth! > 0) insights.push({ title: "Strongest revenue growth", text: `FY ${g[0].fy}: ${pct(g[0].growth)}.`, check: g[0].unusual });
  const low = g[g.length - 1];
  if (low && low.growth! < 0) insights.push({ title: "Biggest revenue fall", text: `FY ${low.fy}: ${pct(low.growth)}.`, check: low.unusual });
  const losses = years.filter(y => y.profit != null && y.profit < 0);
  if (losses.length) insights.push({ title: "Loss-making years", text: losses.map(y => `FY ${y.fy} (${inr(y.profit)})`).join(", ") });
  years.filter(y => y.profit! > 0 && y.prevProfit != null && y.prevProfit < 0).forEach(y => insights.push({ title: "Return to profit", text: `FY ${y.fy}: from ${inr(y.prevProfit)} to ${inr(y.profit)}.` }));
  const odd = years.filter(y => y.unusual);
  if (odd.length) insights.push({ title: "Figures to verify", text: `Unusually large revenue changes in ${odd.map(y => `FY ${y.fy} (${pct(y.growth)})`).join(", ")}.`, check: true });
  const major = unique.filter(r => ["Share allotment", "Loan registered", "Loan repaid", "Director joined", "Director left"].includes(r.form));
  if (major.length) insights.push({ title: "Corporate events", text: major.map(r => `${eventText(r)[0]} (${niceDate(r.date)})`).join("; ") + ". The filings do not show whether these affected results." });

  const have = years.filter(y => y.revenue != null), a = have[0], z_ = have[have.length - 1];
  const summary = !a ? "No revenue figures are available for this period." :
    `Reported revenue went from ${inr(a.revenue)} in FY ${a.fy} to ${inr(z_.revenue)} in FY ${z_.fy}. The latest year shows ${z_.profit == null ? "no profit figure" : `a ${z_.profit < 0 ? "loss" : "profit"} of ${inr(Math.abs(z_.profit))}`}. ${losses.length ? `Losses were reported in ${losses.map(y => y.fy).join(" and ")}. ` : "No losses were reported. "}${major.length ? `${major.length} major corporate events were filed. ` : ""}${issues.some(i => i.level !== "info") ? "Some records need checking before you rely on the trend." : ""}`;
  return { insights, summary };
}
