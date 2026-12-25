import type { ReactNode } from "react";
import { RecordLinks } from "./FilingReferences";

export type TimelineStatus = "success" | "warning" | "default" | "primary" | "info";

export type TimelineItem = {
  key: string;
  title: string;
  description?: string;
  timestamp: string;
  status: TimelineStatus;
  icon: ReactNode;
  recordIds: string[];
};

const statusStyles: Record<TimelineStatus, string> = {
  success: "border-[#16A34A]/20 bg-[#F0FDF4] text-[#16A34A]",
  warning: "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706]",
  default: "border-[#E8E5EA] bg-[#F8F6F9] text-[#66636B]",
  primary: "border-[#A35FB1]/20 bg-[#F8F6F9] text-[#A35FB1]",
  info: "border-[#A35FB1]/20 bg-white text-[#A35FB1]",
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  if (!items.length) {
    return <p className="rounded-xl border border-dashed border-[#E8E5EA] px-5 py-8 text-center text-sm text-[#66636B]">No company timeline records are available.</p>;
  }

  return (
    <ol aria-label="Company event timeline" className="relative space-y-0">
      {items.map((item, index) => (
        <li key={item.key} className="relative flex gap-4 pb-6 last:pb-0">
          {index < items.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 top-11 w-px bg-[#E8E5EA]" />}
          <span aria-hidden="true" className={`relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${statusStyles[item.status]}`}>
            {item.icon}
          </span>
          <div className="min-w-0 flex-1 rounded-xl border border-[#E8E5EA] bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold">{item.title}</h3>
              <time className="text-xs font-medium text-[#66636B]">{item.timestamp}</time>
            </div>
            {item.description && <p className="mt-1 text-sm leading-6 text-[#66636B]">{item.description}</p>}
            <div className="mt-2"><RecordLinks ids={item.recordIds} /></div>
          </div>
        </li>
      ))}
    </ol>
  );
}
