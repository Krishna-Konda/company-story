import { tone } from "../utils/calculations";
import { card } from "../utils/styles";

export function StatCard({ label, value, trend, warning }: { label: string; value: string; trend?: number | null; warning?: boolean }) {
  return (
    <div className={card}>
      <p className="text-sm text-[#66636B]">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${tone(trend)}`}>{value}</p>
      {warning && <p className="text-sm text-[#D97706]">Unusual change, verify</p>}
    </div>
  );
}
