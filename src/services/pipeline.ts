import type { Input, Rec } from "../types/filings";
import { fyOfDate } from "../utils/date";
import { parseFilings } from "./parseFilings";
import { normalize, dedupe, selectAccounts } from "./normalizeFilings";
import { yearly } from "./calculateMetrics";
import { dataChecks } from "./validateFilings";
import { buildTimeline } from "./buildTimeline";
import { generateInsights } from "./generateInsights";

export function stages(input: Input): [string, (c: any) => void][] {
  return [
    ["Reading company filings", c => { c.data = parseFilings(JSON.stringify(input.data)); }],
    ["Extracting company information", c => { c.name = input.name.trim() || c.data.company; }],
    ["Identifying duplicate records", c => {
      const inRange = (r: Rec) => { const y = r.fy ?? fyOfDate(r.date); return (!input.from || y >= input.from) && (!input.to || y <= input.to); };
      c.original = c.data.filings; Object.assign(c, dedupe(normalize(c.data.filings).filter(inRange)));
      if (!c.unique.length) throw new Error("No filings fall in the selected period.");
    }],
    ["Normalizing financial units", c => { c.unique.forEach((r: Rec) => { if (r.form === "Accounts" && r.raw.revenue != null && r.revenue == null) throw new Error("Unit conversion failed."); }); }],
    ["Validating financial records", c => { const s = selectAccounts(c.unique); c.chosen = s.chosen; c.issues.push(...s.issues); }],
    ["Organizing corporate events chronologically", c => { c.unique.sort((a: Rec, b: Rec) => a.date.localeCompare(b.date)); }],
    ["Calculating financial metrics", c => { c.years = yearly(c.chosen); }],
    ["Identifying unusual financial changes", c => { c.issues.push(...dataChecks(c.unique, c.years)); }],
    ["Generating company insights", c => { c.events = buildTimeline(c.unique, c.years); Object.assign(c, generateInsights(c.unique, c.years, c.issues)); }],
    ["Preparing the final report", c => { c.count = c.unique.length; }],
  ];
}
