import { ArrowRight, BarChart3, ShieldCheck, UploadCloud } from "lucide-react";
import { primary, card } from "../utils/styles";

const steps = [
  {
    number: "01",
    title: "Add company filings",
    text: "Choose a JSON file with company filings, or try the included sample to explore the report.",
    Icon: UploadCloud,
  },
  {
    number: "02",
    title: "Review and analyze",
    text: "Company Story checks and compares the records in your browser, then calculates year-by-year figures.",
    Icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Explore the story",
    text: "Review financial trends, company events, and insights. Follow source links to see the records behind the analysis.",
    Icon: BarChart3,
  },
];

export function HowItWorksPage({ navigate }: { navigate: (path: string) => void }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:py-20">
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#A35FB1]">How it works</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">From filings to a clearer picture</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#66636B]">
          Turn company records into a readable overview of financial performance, important events, and changes over time.
        </p>
      </section>

      <section aria-label="Analysis steps" className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map(({ number, title, text, Icon }) => (
          <article key={number} className={`${card} p-6`}>
            <div className="mb-6 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F6F9] text-[#A35FB1]"><Icon size={21} /></span>
              <span className="text-sm font-bold tracking-wider text-[#B6A2BC]">{number}</span>
            </div>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-2 leading-7 text-[#66636B]">{text}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#A35FB1]/20 bg-[#F8F6F9] p-6 md:flex-row md:items-center md:p-8">
        <div>
          <h2 className="text-xl font-bold">Ready to explore a company?</h2>
          <p className="mt-1 text-[#66636B]">Start with your own JSON filing data or use the sample.</p>
        </div>
        <button onClick={() => navigate("/#upload")} className={primary}>Analyze a company <ArrowRight size={17} /></button>
      </section>
    </main>
  );
}
