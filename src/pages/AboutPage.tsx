import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { primary, card } from "../utils/styles";

export function AboutPage({ navigate }: { navigate: (path: string) => void }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:py-20">
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#A35FB1]">About Company Story</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Company filings, made easier to understand</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#66636B]">
          Company Story helps turn structured filing data into a plain-language view of a company’s financial history and milestones.
        </p>
      </section>

      <section aria-label="Our approach" className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
        <article className={`${card} p-6 md:p-8`}>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F6F9] text-[#A35FB1]"><ShieldCheck size={21} /></span>
          <h2 className="mt-5 text-xl font-bold">Your data stays with you</h2>
          <p className="mt-2 leading-7 text-[#66636B]">Filing data is analyzed in your browser and is not uploaded to a Company Story server.</p>
        </article>
        <article className={`${card} p-6 md:p-8`}>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F6F9] text-[#A35FB1]"><FileText size={21} /></span>
          <h2 className="mt-5 text-xl font-bold">Insights with a source trail</h2>
          <p className="mt-2 leading-7 text-[#66636B]">The report keeps references to the original records, so you can check the information behind an event or finding.</p>
        </article>
      </section>

      <section className="mx-auto mt-8 flex max-w-4xl flex-col items-start justify-between gap-5 rounded-2xl border border-[#A35FB1]/20 bg-[#F8F6F9] p-6 md:flex-row md:items-center md:p-8">
        <div>
          <h2 className="text-xl font-bold">See a company’s story</h2>
          <p className="mt-1 text-[#66636B]">Create a report from your filings or the sample data.</p>
        </div>
        <button onClick={() => navigate("/#upload")} className={primary}>Get started <ArrowRight size={17} /></button>
      </section>
    </main>
  );
}
