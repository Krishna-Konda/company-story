export function toISO(s: string): string | null {
  const a = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s), b = /^(\d\d)\/(\d\d)\/(\d{4})$/.exec(s);
  const iso = a ? s : b ? `${b[3]}-${b[2]}-${b[1]}` : null;
  const d = iso ? new Date(iso + "T00:00:00Z") : null;
  return d && !isNaN(+d) && d.toISOString().startsWith(iso!) ? iso : null;
}
export const niceDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const startYear = (fy: string) => +fy.slice(0, 4);
export const fyName = (y: number) => `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
export const fyOfDate = (iso: string) => fyName(+iso.slice(0, 4) - (+iso.slice(5, 7) < 4 ? 1 : 0));
