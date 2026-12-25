import type { Rec } from "../types/filings";
import type { Issue } from "../types/report";
import { toISO } from "../utils/date";
import { toINR } from "../utils/currency";

export const normalize = (filings: any[]): Rec[] => filings.map(f => ({ id: f.id, form: f.form, fy: f.financial_year ?? null, date: toISO(f.filed)!,
  revenue: f.form === "Accounts" ? toINR(f.revenue, f.unit) : null, profit: f.form === "Accounts" ? toINR(f.profit, f.unit) : null, raw: f }));
export function dedupe(recs: Rec[]) {
  const seen = new Map<string, Rec>(), ids = new Set<string>(), unique: Rec[] = [], issues: Issue[] = [];
  for (const r of recs) {
    const { id, filed, unit, revenue, profit, ...rest } = r.raw;
    const key = JSON.stringify([id, r.date, r.revenue, r.profit, Object.entries(rest).sort()]);
    if (seen.has(key)) {
      issues.push({ level: "warning", category: "Duplicate record", ids: [id, id], when: r.fy ?? r.date, found: `Appears twice with the same content (dates written as ${seen.get(key)!.raw.filed} and ${filed}).`, action: "Counted once. Both originals are kept in the references.", affects: false });
      continue;
    }
    if (ids.has(id)) issues.push({ level: "error", category: "Conflicting ID", ids: [id], when: r.fy ?? r.date, found: "Same filing ID with different content.", action: "Both kept. Please check the source.", affects: true });
    seen.set(key, r); ids.add(id); unique.push(r);
  }
  return { unique, issues };
}

export function selectAccounts(recs: Rec[]) {
  const groups = new Map<string, Rec[]>(), issues: Issue[] = [];
  recs.filter(r => r.form === "Accounts").forEach(r => groups.set(r.fy!, [...(groups.get(r.fy!) ?? []), r]));
  const chosen = [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([fy, list]) => {
    const revised = list.filter(r => /^revised/i.test(r.raw.note ?? ""));
    const pick = [...(revised.length ? revised : list)].sort((a, b) => b.date.localeCompare(a.date))[0];
    if (list.length > 1) issues.push({ level: "info", category: revised.length ? "Revised accounts" : "Multiple accounts", ids: list.map(r => r.id), when: fy, found: `${list.length} accounts filings for one year.`, action: `Used ${pick.id} (${revised.length ? "marked Revised" : "latest filed"}). Earlier figures are kept for comparison.`, affects: true });
    return pick;
  });
  return { chosen, issues };
}
