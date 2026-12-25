import type { FilingData } from "../types/filings";
import { schema } from "./validateFilings";

export function parseFilings(text: string) {
  if (!text.trim()) throw new Error("This file is empty.");
  let raw: any;
  try { raw = JSON.parse(text); } catch { throw new Error("This file is not valid JSON."); }
  const r = schema.safeParse(raw);
  if (!r.success) throw new Error(r.error.issues.slice(0, 4).map(i => `${i.path.join(".") || "File"}: ${i.message}`).join(" · "));
  return raw as FilingData;
}
