import { AlertTriangle, Building2, Check, FileText, UserRound } from "lucide-react";
import { Section } from "./Section";
import { RecordLinks } from "./FilingReferences";
import type { TimelineEvent } from "../types/report";

const statusStyles = {
  success: "border-[#16A34A]/20 bg-[#F0FDF4] text-[#16A34A]",
  warning: "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706]",
  default: "border-[#E8E5EA] bg-[#F8F6F9] text-[#66636B]",
  info: "border-[#A35FB1]/20 bg-white text-[#A35FB1]",
};

export function CompanyTimeline({ events }: { events: TimelineEvent[] }) {
  return (
    <Section id="timeline" title="Company timeline">
      {!events.length
        ? <p className="rounded-xl border border-dashed border-[#E8E5EA] px-5 py-8 text-center text-sm text-[#66636B]">No company timeline records are available.</p>
        : <ol aria-label="Company event timeline" className="relative space-y-0">
          {events.map((event, index) => {
            const isLoss = event.money && /\bloss\b/i.test(event.title);
            const isDirectorEvent = /director/i.test(event.title);
            const status = event.money
              ? isLoss ? "warning" : "success"
              : event.title === "Annual return" ? "default" : "info";
            const Icon = event.money ? isLoss ? AlertTriangle : Check : isDirectorEvent ? UserRound : event.title === "Annual return" ? FileText : Building2;

            return (
              <li key={`${event.sort}-${event.ids.join("-")}-${index}`} className="relative flex gap-4 pb-6 last:pb-0">
                {index < events.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 top-11 w-px bg-[#E8E5EA]" />}
                <span aria-hidden="true" className={`relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${statusStyles[status]}`}>
                  <Icon size={17} />
                </span>
                <div className="min-w-0 flex-1 rounded-xl border border-[#E8E5EA] bg-white p-4 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <h3 className="font-semibold">{event.title}</h3>
                    <time className="text-xs font-medium text-[#66636B]">{event.when}</time>
                  </div>
                  {event.text && <p className="mt-1 text-sm leading-6 text-[#66636B]">{event.text}</p>}
                  <div className="mt-2"><RecordLinks ids={event.ids} /></div>
                </div>
              </li>
            );
          })}
        </ol>
      }
    </Section>
  );
}
