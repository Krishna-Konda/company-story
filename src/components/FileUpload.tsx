import { useState } from "react";
import { UploadCloud, X } from "lucide-react";
import sample from "../data/sampleData.json";
import { parseFilings } from "../services/parseFilings";
import type { Input, FilingData } from "../types/filings";
import { toISO, fyOfDate } from "../utils/date";
import { btn, primary, ghost, card } from "../utils/styles";

export function FileUpload({ start }: { start: (i: Input) => void }) {
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [data, setData] = useState<FilingData | null>(null);
  const [error, setError] = useState(""), [name, setName] = useState(""), [from, setFrom] = useState(""), [to, setTo] = useState("");
  const clear = () => { setFile(null); setData(null); setError(""); setName(""); setFrom(""); setTo(""); };
  const accept = (text: string, meta: { name: string; size: number }) => {
    clear(); setFile(meta);
    try { const d = parseFilings(text); setData(d); setName(d.company); } catch (e) { setError((e as Error).message); }
  };
  const read = async (f?: File) => {
    if (!f) return;
    if (!f.name.toLowerCase().endsWith(".json")) { clear(); setError("Choose a .json file."); return; }
    if (f.size > 5 * 1024 * 1024) { clear(); setError("File is too large (max 5 MB)."); return; }
    try { accept(await f.text(), f); } catch { setError("The file could not be read."); }
  };
  const fys = [...new Set((data?.filings ?? []).map(f => f.financial_year ?? fyOfDate(toISO(f.filed)!)))].sort() as string[];
  const input = "min-h-11 w-full rounded-lg border border-[#E8E5EA] px-3 font-normal";
  const select = (label: string, value: string, set: (v: string) => void) =>
    <label className="text-sm font-semibold">{label}<select className={input} value={value} onChange={e => set(e.target.value)}><option value="">All available</option>{fys.map(y => <option key={y} value={y}>FY {y}</option>)}</select></label>;
  return (
    <div id="upload" className={`${card} space-y-4`}>
      <h2 className="text-lg font-bold">Upload company filings (JSON, required)</h2>
      <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); read(e.dataTransfer.files[0]); }} className="rounded-xl border-2 border-dashed border-[#A35FB1]/40 bg-[#F8F6F9] p-6 text-center">
        <UploadCloud className="mx-auto mb-2 text-[#A35FB1]" /><p className="mb-3 text-sm text-[#66636B]">Drag and drop a .json file here</p>
        <label className={`${ghost} cursor-pointer focus-within:outline-2`}>Browse files<input type="file" accept=".json" className="sr-only" onChange={e => { read(e.target.files?.[0]); e.target.value = ""; }} /></label>
      </div>
      {file && <div className="flex items-center justify-between rounded-lg bg-[#F8F6F9] px-3"><span className="break-all text-sm">{file.name} ({(file.size / 1024).toFixed(1)} KB)</span><button aria-label="Remove file" onClick={clear} className={btn}><X size={16} /></button></div>}
      {error && <p role="alert" className="text-sm text-[#DC2626]">{error}</p>}
      {data && <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold sm:col-span-2">Company name<input className={input} value={name} onChange={e => setName(e.target.value)} /></label>{select("Period from", from, setFrom)}{select("Period to", to, setTo)}</div>}
      <div className="flex flex-wrap justify-between gap-3">
        <button className={`${btn} text-[#A35FB1]`} onClick={() => { const t = JSON.stringify(sample, null, 1); accept(t, { name: "filings.json (sample)", size: new Blob([t]).size }); }}>Try Sample Company</button>
        <button className={primary} disabled={!data || (!!from && !!to && from > to)} onClick={() => start({ data: data!, name, from, to })}>Generate Company Story</button>
      </div>
    </div>
  );
}
