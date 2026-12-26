import {
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  Lightbulb,
  Printer,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { RevenueProfitChart } from "../components/RevenueProfitChart";
import { CompanyTimeline } from "../components/CompanyTimeline";
import { CorporateEvents } from "../components/CorporateEvents";
import { FinancialTable } from "../components/FinancialTable";
import { InsightsSection } from "../components/InsightsSection";
import { DataQualityReport } from "../components/DataQualityReport";
import { FilingReferences } from "../components/FilingReferences";
import type { ReportData } from "../types/report";
import { inr, pct } from "../utils/currency";
import { tone } from "../utils/calculations";
import { card, ghost, primary } from "../utils/styles";

const sections = [
  { id: "overview", label: "Overview", Icon: BarChart3 },
  { id: "timeline", label: "Company timeline", Icon: CalendarDays },
  { id: "events", label: "Corporate events", Icon: Building2 },
  { id: "financials", label: "Financials", Icon: BarChart3 },
  { id: "insights", label: "Business insights", Icon: Lightbulb },
  { id: "quality", label: "Data quality", Icon: ShieldCheck },
  { id: "references", label: "Filing references", Icon: FileText },
];

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export function CompanyReport({ r, back }: { r: ReportData; back: () => void }) {
  const years = r.years, have = years.filter(y => y.id), last = have[have.length - 1];
  const kpis: [string, string, number | null | undefined][] = [
    ["Latest revenue", inr(last?.revenue ?? null), null],
    ["Latest profit or loss", inr(last?.profit ?? null), last?.profit],
    ["Revenue growth", pct(last?.growth ?? null), last?.growth],
    ["Net profit margin", pct(last?.margin ?? null)?.replace("+", ""), last?.margin],
  ];

  return (
    <div className="min-h-screen bg-[#FBFAFC] text-[#172334]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-[#E8E5EA] bg-white lg:flex print:hidden">
        <button type="button" onClick={() => document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" })} className="flex h-[72px] items-center gap-3 border-b border-[#E8E5EA] px-6 text-left">
          <img src="/company-story-logo.png" alt="" className="h-9 w-9 rounded-xl object-contain" />
          <span><span className="block font-bold">Company Story</span><span className="text-xs text-[#66636B]">Financial dashboard</span></span>
        </button>
        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#96919B]">Report</p>
          <nav aria-label="Report sections" className="space-y-1">
            {sections.map(({ id, label, Icon }, index) => (
              <button key={id} type="button" onClick={() => scrollToSection(id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${index === 0 ? "bg-[#F8F6F9] font-semibold text-[#A35FB1]" : "text-[#66636B] hover:bg-[#F8F6F9] hover:text-[#172334]"}`}>
                <Icon size={17} />{label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto border-t border-[#E8E5EA] p-4">
          <p className="mb-3 text-xs leading-relaxed text-[#66636B]">Your filing data stays on this device.</p>
          <button onClick={back} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#A35FB1] hover:bg-[#F8F6F9]"><Upload size={16} />Analyze another company</button>
        </div>
      </aside>

      <div className="min-w-0 lg:pl-64 print:pl-0">
        <header className="sticky top-0 z-10 flex min-h-[72px] items-center justify-between gap-4 border-b border-[#E8E5EA] bg-white/95 px-4 backdrop-blur md:px-8 print:hidden">
          <div className="min-w-0">
            <p className="text-xs text-[#66636B]">Company Story <span className="px-1 text-[#C7C2CB]">/</span> Report</p>
            <p className="truncate text-sm font-semibold">{r.name}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => window.print()} className={`${ghost} min-h-10 px-3 text-sm`}><Printer size={16} /><span className="hidden sm:inline">Print report</span></button>
            <button onClick={back} className={`${primary} min-h-10 px-3 text-sm`}><Upload size={16} /><span className="hidden sm:inline">Analyze another</span></button>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] space-y-8 px-4 py-7 md:px-8 md:py-9 print:max-w-none print:px-0">
          <nav aria-label="Report sections" className="flex gap-2 overflow-x-auto pb-1 lg:hidden print:hidden">
            {sections.map(({ id, label }) => <button key={id} type="button" onClick={() => scrollToSection(id)} className="shrink-0 rounded-full border border-[#E8E5EA] bg-white px-3 py-2 text-xs font-medium text-[#66636B] hover:border-[#A35FB1]/40 hover:text-[#A35FB1]">{label}</button>)}
          </nav>

          <section id="overview" className="scroll-mt-24 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#A35FB1]">Company dashboard</p>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Your report, at a glance</h1>
                <p className="mt-2 text-sm text-[#66636B]">{r.name} <span className="px-1">·</span> {have.length ? `FY ${have[0].fy} to ${last.fy}` : "No financial years"} <span className="px-1">·</span> {r.original.length} source records</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A35FB1]/20 bg-white px-3 py-2 text-sm font-medium text-[#A35FB1]"><CheckCircle2 size={16} />Analysis complete</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 print:hidden">
              <button type="button" onClick={() => scrollToSection("financials")} className="inline-flex items-center gap-2 rounded-full bg-[#A35FB1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8F509D]"><BarChart3 size={16} />Financial overview</button>
              <button type="button" onClick={() => scrollToSection("timeline")} className="inline-flex items-center gap-2 rounded-full bg-[#F0EEF2] px-4 py-2 text-sm font-medium text-[#4F4A55] hover:bg-[#E8E5EA]"><CalendarDays size={16} />Company timeline</button>
              <button type="button" onClick={() => scrollToSection("references")} className="inline-flex items-center gap-2 rounded-full bg-[#F0EEF2] px-4 py-2 text-sm font-medium text-[#4F4A55] hover:bg-[#E8E5EA]"><FileText size={16} />Source records</button>
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.7fr)]">
              <article className="rounded-2xl border border-[#A35FB1]/20 bg-white p-5 shadow-sm md:p-6">
                <p className="mb-2 text-sm font-semibold text-[#A35FB1]">The company story</p>
                <p className="max-w-4xl text-base leading-7 text-[#393541]">{r.summary}</p>
              </article>
              <article className="rounded-2xl border border-[#E8E5EA] bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-sm font-semibold text-[#66636B]">Report snapshot</h2>
                <dl className="grid grid-cols-2 gap-4">
                  <div><dt className="text-xs text-[#66636B]">Source records</dt><dd className="mt-1 text-xl font-bold">{r.original.length}</dd></div>
                  <div><dt className="text-xs text-[#66636B]">Years with accounts</dt><dd className="mt-1 text-xl font-bold">{have.length}</dd></div>
                  <div><dt className="text-xs text-[#66636B]">Records counted</dt><dd className="mt-1 text-xl font-bold">{r.count}</dd></div>
                  <div><dt className="text-xs text-[#66636B]">Data findings</dt><dd className="mt-1 text-xl font-bold">{r.issues.length}</dd></div>
                </dl>
              </article>
            </div>
          </section>

          <section aria-label="Key financial metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map(([label, value, v]) => (
              <div key={label} className={card}>
                <p className="text-sm text-[#66636B]">{last ? `${label} (FY ${last.fy})` : label}</p>
                <p className={`mt-2 text-2xl font-bold ${tone(v)}`}>{value}</p>
                {last?.unusual && label === "Revenue growth" && <p className="text-sm text-[#D97706]">Unusual change, verify</p>}
              </div>
            ))}
          </section>

          <RevenueProfitChart years={years} />

          <div className="grid items-start gap-6 xl:grid-cols-2">
            <CompanyTimeline events={r.events} />
            <CorporateEvents events={r.events} />
          </div>

          <FinancialTable years={years} />
          <InsightsSection insights={r.insights} />
          <DataQualityReport issues={r.issues} />
          <FilingReferences filings={r.original} />
        </main>
      </div>
    </div>
  );
}
