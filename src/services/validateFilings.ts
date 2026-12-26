import { z } from "zod";
import type { Rec } from "../types/filings";
import type { Issue } from "../types/report";
import { toISO, niceDate } from "../utils/date";
import { pct } from "../utils/currency";
import type { Year } from "./calculateMetrics";

export const base = { id: z.string().trim().min(1).max(64), filed: z.string().refine(s => !!toISO(s), "Date must be YYYY-MM-DD or DD/MM/YYYY"),
  financial_year: z.string().regex(/^\d{4}-\d{2}$/, "Use a year like 2018-19").nullish() };
export const money = { lender: z.string().trim().min(1).max(200), amount_inr: z.number().nonnegative().finite() };
const strict = <T extends z.ZodRawShape>(shape: T) => z.object(shape).strict();
export const filingSchema = z.discriminatedUnion("form", [
  strict({ ...base, form: z.literal("Accounts"), financial_year: z.string().regex(/^\d{4}-\d{2}$/), unit: z.enum(["rupees", "lakhs", "crores"], { message: "Unsupported unit (use rupees, lakhs or crores)" }), revenue: z.number().finite().nullish(), profit: z.number().finite().nullish(), note: z.string().max(500).optional() }),
  strict({ ...base, form: z.literal("Incorporation"), directors: z.array(z.string().trim().min(1).max(120)).max(200).optional(), capital_inr: z.number().nonnegative().finite().optional() }),
  strict({ ...base, form: z.literal("Annual return"), shareholders: z.number().int().nonnegative().finite().optional() }),
  strict({ ...base, form: z.literal("Share allotment"), shares: z.number().int().nonnegative().finite(), raised_inr: z.number().nonnegative().finite().optional() }),
  strict({ ...base, form: z.literal("Director joined"), name: z.string().trim().min(1).max(120) }),
  strict({ ...base, form: z.literal("Director left"), name: z.string().trim().min(1).max(120) }),
  strict({ ...base, form: z.literal("Loan registered"), ...money }),
  strict({ ...base, form: z.literal("Loan repaid"), ...money }),
]);
export const schema = z.object({ company: z.string({ message: "Company name is missing" }).trim().min(1, "Company name is missing").max(200),
  note: z.string().max(500).optional(),
  filings: z.array(filingSchema, { message: "The filings array is missing" }).min(1, "The filings array is empty").max(5000) }).strict();

export function dataChecks(unique: Rec[], years: Year[]): Issue[] {
  const out: Issue[] = [], accounts = unique.filter(r => r.form === "Accounts");
  const units = [...new Set(accounts.map(r => r.raw.unit))];
  if (units.length > 1) out.push({ level: "info", category: "Mixed units", ids: accounts.map(r => r.id), when: "All accounts", found: `Figures use ${units.join(", ")}.`, action: "Converted to rupees. Originals are unchanged.", affects: true });
  years.filter(y => !y.id).forEach(y => out.push({ level: "warning", category: "Missing year", ids: [], when: y.fy, found: "No accounts filing.", action: "Shown as a gap. Nothing was estimated.", affects: true }));
  accounts.filter(r => r.revenue == null || r.profit == null).forEach(r => out.push({ level: "warning", category: "Missing value", ids: [r.id], when: r.fy!, found: "Revenue or profit is absent.", action: "Left unavailable, not treated as zero.", affects: true }));
  years.filter(y => y.unusual).forEach(y => out.push({ level: "warning", category: "Unusual change", ids: [y.prevId!, y.id!], when: y.fy, found: `Revenue changed ${pct(y.growth)} after unit conversion (flagged at 3× up or down).`, action: "Used as reported. Verify the value and unit.", affects: true }));
  unique.filter(r => r.form === "Loan repaid").forEach(r => {
    const reg = unique.find(x => x.form === "Loan registered" && x.raw.lender === r.raw.lender && x.raw.amount_inr === r.raw.amount_inr);
    if (reg && r.date < reg.date) out.push({ level: "error", category: "Chronology", ids: [r.id, reg.id], when: r.date, found: `Repayment (${niceDate(r.date)}) is dated before registration (${niceDate(reg.date)}).`, action: "Both dates left as filed.", affects: false });
  });
  return out;
}
