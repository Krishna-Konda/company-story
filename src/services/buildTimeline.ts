import type { Rec } from "../types/filings";
import type { TimelineEvent } from "../types/report";
import { inr } from "../utils/currency";
import { niceDate, startYear } from "../utils/date";
import type { Year } from "./calculateMetrics";
import { describe_ } from "./generateInsights";

export function eventText(r: Rec): [string, string] {
  const x = r.raw;
  switch (r.form) {
    case "Incorporation": return ["Company incorporated", `Directors: ${x.directors?.join(", ") || "not stated"}. Capital ${inr(x.capital_inr ?? null)}.`];
    case "Director joined": return ["Director joined", x.name];
    case "Director left": return ["Director left", x.name];
    case "Share allotment": return ["Shares allotted", `${x.shares.toLocaleString("en-IN")} shares, raising ${inr(x.raised_inr ?? null)}.`];
    case "Loan registered": return ["Loan registered", `${inr(x.amount_inr)} from ${x.lender}.`];
    case "Loan repaid": return ["Loan repaid", `${inr(x.amount_inr)} to ${x.lender}.`];
    default: return ["Annual return", `${x.shareholders ?? "Unstated number of"} shareholders.`];
  }
}

export function buildTimeline(unique: Rec[], years: Year[]): TimelineEvent[] {
  let holders: number | undefined;
  const timeline = [...unique].filter(r => r.form !== "Accounts").map(r => {
    let [title, text] = eventText(r);
    return { r, sort: r.fy ? `${startYear(r.fy) + 1}-03-31` : r.date, when: r.fy ? `FY ${r.fy}` : niceDate(r.date), title, text, money: false, ids: [r.id] };
  }).sort((a, b) => a.sort.localeCompare(b.sort)).map(e => {
    const n = e.r.raw.shareholders;
    if (n != null) { if (holders != null && n !== holders) { e.title = "Shareholders changed"; e.text = `From ${holders} to ${n}.`; } holders = n; }
    return e;
  });
  const fin = years.filter(y => y.id).map(y => ({ sort: `${startYear(y.fy) + 1}-03-31`, when: `FY ${y.fy}`, title: `Revenue ${inr(y.revenue)}, ${y.profit != null && y.profit < 0 ? "loss" : "profit"} ${inr(y.profit == null ? null : Math.abs(y.profit))}`, text: describe_(y), money: true, ids: [y.id!] }));
  const events = [...timeline, ...fin].sort((a, b) => a.sort.localeCompare(b.sort));
  return events;
}
