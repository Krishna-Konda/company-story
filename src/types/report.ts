import type { Year } from "../services/calculateMetrics";
import type { FilingData } from "./filings";

export type Issue = { level: "error" | "warning" | "info"; category: string; ids: string[]; when: string; found: string; action: string; affects: boolean };
export type TimelineEvent = { sort: string; when: string; title: string; text: string; money: boolean; ids: string[] };
export type Insight = { title: string; text: string; check?: boolean };
export type ReportData = { name: string; original: FilingData["filings"]; count: number; years: Year[]; issues: Issue[]; events: TimelineEvent[]; insights: Insight[]; summary: string };
