import { Section } from "./Section";
import type { FilingData } from "../types/filings";

export function RecordLinks({ ids }: { ids: string[] }) {
  const open = (id: string) => document.querySelectorAll<HTMLDetailsElement>(`[data-ref="${id}"]`).forEach(d => { d.open = true; });
  return <span className="text-xs">{[...new Set(ids)].map(i => <a key={i} href={`#ref-${i}`} onClick={() => open(i)} className="mr-2 text-[#A35FB1] underline">{i}</a>)}</span>;
}

export function FilingReferences({ filings }: { filings: FilingData["filings"] }) {
  return (
    <Section id="references" title="Filing references">{filings.map((f: any, i: number) => <details key={i} id={filings.findIndex((x: any) => x.id === f.id) === i ? `ref-${f.id}` : undefined} data-ref={f.id} className="rounded-lg border border-[#E8E5EA] p-3"><summary className="cursor-pointer font-semibold">{f.id} · {f.form} · {f.filed}</summary><pre className="mt-2 overflow-x-auto text-xs">{JSON.stringify(f, null, 2)}</pre></details>)}</Section>
  );
}
