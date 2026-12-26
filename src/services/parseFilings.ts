import type { FilingData } from "../types/filings";
import { schema } from "./validateFilings";

export function parseFilings(text: string) {
  if (text.length > 5 * 1024 * 1024) throw new Error("This file is too large (max 5 MB).");
  if (!text.trim()) throw new Error("This file is empty.");
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { throw new Error("This file is not valid JSON."); }
  const r = schema.safeParse(raw);
  if (!r.success) throw new Error(r.error.issues.slice(0, 4).map(i => `${i.path.join(".") || "File"}: ${i.message}`).join(" | "));
  return raw as FilingData;
}
