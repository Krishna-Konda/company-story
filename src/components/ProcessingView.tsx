import { CheckCircle2, Circle, Loader2, XCircle } from "lucide-react";
import { primary } from "../utils/styles";

export function ProcessingView({ steps, done, error, home }: { steps: string[]; done: number; error: string; home: () => void }) {
  return (
    <main className="mx-auto max-w-md px-4 py-14" aria-live="polite">
      <h1 className="text-2xl font-bold">Uncovering your company's story...</h1><p className="mb-6 mt-2 text-[#66636B]">We're examining your filings and turning them into meaningful business insights.</p>
      <ul className="space-y-3">{steps.map((s, i) => <li key={s} className="flex items-center gap-3">{i < done ? <CheckCircle2 aria-label="Completed" className="text-[#A35FB1]" /> : i === done ? (error ? <XCircle aria-label="Error" className="text-[#DC2626]" /> : <Loader2 aria-label="Processing" className="animate-spin text-[#A35FB1]" />) : <Circle aria-label="Pending" className="text-[#E8E5EA]" />}{s}</li>)}</ul>
      {error && <div role="alert" className="mt-6 space-y-3"><p className="text-[#DC2626]">{error}</p><button className={primary} onClick={home}>Return to upload</button></div>}
    </main>
  );
}
