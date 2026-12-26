import { it, expect } from "vitest";
import SAMPLE from "../data/sampleData.json";
import { stages } from "./pipeline";
import type { Year } from "./calculateMetrics";
import { toINR } from "../utils/currency";
import { toISO } from "../utils/date";
import { growth, margin, isUnusual } from "../utils/calculations";
import { parseFilings } from "./parseFilings";

const run = () => { const c: any = {}; stages({ data: SAMPLE, name: "", from: "", to: "" }).forEach(s => s[1](c)); return c; };
const year = (fy: string) => run().years.find((y: Year) => y.fy === fy);
it("converts units", () => { expect(toINR(96.4, "lakhs")).toBe(9640000); expect(toINR(6.38, "crores")).toBe(63800000); expect(toINR(null, "lakhs")).toBeNull(); });
it("normalizes dates", () => { expect(toISO("29/10/2019")).toBe("2019-10-29"); expect(toISO("31/02/2019")).toBeNull(); });
it("counts the duplicate once", () => { const c = run(); expect(c.count).toBe(18); expect(c.original).toHaveLength(19); });
it("uses revised accounts", () => expect(year("2021-22").id).toBe("S1171"));
it("handles growth, margin and zero revenue", () => { expect(growth(150, 100)).toBe(50); expect(growth(1, 0)).toBeNull(); expect(margin(10, 100)).toBe(10); expect(margin(10, 0)).toBeNull(); });
it("keeps losses negative", () => expect(year("2016-17").profit).toBe(-310000));
it("leaves the missing year empty", () => expect(year("2020-21").revenue).toBeNull());
it("flags unusual changes", () => { expect(year("2023-24").unusual).toBe(true); expect(isUnusual(120, 100)).toBe(false); });
it("rejects unknown fields and oversized uploads", () => {
  expect(() => parseFilings(JSON.stringify({ company: "X", filings: [{ id: "1", form: "Incorporation", filed: "2020-01-01", extra: true }] }))).toThrow();
  expect(() => parseFilings("x".repeat(5 * 1024 * 1024 + 1))).toThrow("too large");
});
