import { Section } from "./Section";
import type { Year } from "../services/calculateMetrics";
import { describe_ } from "../services/generateInsights";
import { inr, pct } from "../utils/currency";
import { tone } from "../utils/calculations";

export function FinancialTable({ years }: { years: Year[] }) {
  return (
    <Section id="financials" title="Year by year"><div className="overflow-x-auto rounded-xl border border-[#E8E5EA]"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-[#F8F6F9]"><tr>{["Year", "Revenue", "Profit / loss", "Growth", "Margin", "Summary"].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead>
      <tbody>{years.map(y => <tr key={y.fy} className="border-t border-[#E8E5EA]"><th className="p-3">{y.fy}</th><td className="p-3">{inr(y.revenue)}</td><td className={`p-3 ${tone(y.profit)}`}>{inr(y.profit)}</td><td className={`p-3 ${tone(y.growth)}`}>{pct(y.growth)}</td><td className="p-3">{pct(y.margin).replace("+", "")}</td><td className="p-3">{describe_(y)}{y.unusual && " Verify this change."}</td></tr>)}</tbody></table></div></Section>
  );
}
