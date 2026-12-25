import { Section } from "./Section";
import type { Insight } from "../types/report";
import { card } from "../utils/styles";

export function InsightsSection({ insights }: { insights: Insight[] }) {
  return (
    <Section id="insights" title="Business insights"><div className="grid gap-4 md:grid-cols-2">{insights.map(i => <div key={i.title} className={card}><h3 className="font-bold">{i.title}</h3><p className="text-sm">{i.text}</p><p className={`mt-2 text-xs ${i.check ? "text-[#D97706]" : "text-[#66636B]"}`}>{i.check ? "Possible data problem, verify" : "Calculated from filings"}</p></div>)}</div></Section>
  );
}
