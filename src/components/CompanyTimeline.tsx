import { Section } from "./Section";
import { RecordLinks } from "./FilingReferences";
import type { TimelineEvent } from "../types/report";

export function CompanyTimeline({ events }: { events: TimelineEvent[] }) {
  return (
    <Section id="timeline" title="Company timeline"><ol className="ml-2 border-l-2 border-[#E8E5EA]">{events.map((e, i) => <li key={i} className="relative pb-5 pl-6"><span aria-hidden className={`absolute -left-[7px] top-1.5 h-3 w-3 ${e.money ? "rotate-45 bg-[#A66B22]" : "rounded-full bg-[#A35FB1]"}`} /><p className="text-sm text-[#66636B]">{e.when} · {e.money ? "Financial result" : "Corporate event"}</p><p className="font-bold">{e.title}</p><p className="text-sm">{e.text}</p><RecordLinks ids={e.ids} /></li>)}</ol></Section>
  );
}
