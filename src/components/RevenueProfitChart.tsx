import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import type { Year } from "../services/calculateMetrics";
import { inr } from "../utils/currency";
import { card } from "../utils/styles";

export function RevenueProfitChart({ years }: { years: Year[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">{(["revenue", "profit"] as const).map(k => <div key={k} className={card}><h2 className="mb-3 font-bold capitalize">{k === "profit" ? "Net profit or loss" : k}</h2>
      <ResponsiveContainer width="100%" height={260}><BarChart data={years}><CartesianGrid vertical={false} stroke="#E8E5EA" /><XAxis dataKey="fy" fontSize={11} /><YAxis width={70} fontSize={11} tickFormatter={v => inr(v)} /><ReferenceLine y={0} stroke="#66636B" /><Tooltip formatter={v => `₹${Number(v).toLocaleString("en-IN")}`} />
        <Bar dataKey={k} fill="#A35FB1">{years.map(y => <Cell key={y.fy} fill={k === "revenue" ? "#A35FB1" : (y.profit ?? 0) < 0 ? "#DC2626" : "#16A34A"} />)}</Bar></BarChart></ResponsiveContainer>
      <p className="text-xs text-[#66636B]">Empty years have no filed figure.</p></div>)}</div>
  );
}
