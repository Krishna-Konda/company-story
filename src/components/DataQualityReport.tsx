import { XCircle, AlertTriangle, Info } from "lucide-react";
import { Section } from "./Section";
import { RecordLinks } from "./FilingReferences";
import type { Issue } from "../types/report";
import { card } from "../utils/styles";

export function DataQualityReport({ issues }: { issues: Issue[] }) {
  return (
    <Section id="quality" title={`Data quality (${issues.length} findings)`}>{issues.map((i: Issue, n: number) => { const Icon = i.level === "error" ? XCircle : i.level === "warning" ? AlertTriangle : Info; return <div key={n} className={`${card} flex gap-3`}><Icon className={`shrink-0 ${i.level === "error" ? "text-[#DC2626]" : i.level === "warning" ? "text-[#D97706]" : "text-[#A35FB1]"}`} /><div className="min-w-0 break-words text-sm"><h3 className="font-bold">{i.category}: {i.when}</h3><p>{i.found}</p><p className="text-[#66636B]">{i.action} {i.affects ? "Affects financial calculations." : "Does not change calculated figures."}</p><RecordLinks ids={i.ids} /></div></div>; })}</Section>
  );
}
