import { AlertTriangle, Building2, Check, FileText, UserRound } from "lucide-react";
import { Section } from "./Section";
import { Timeline, type TimelineItem, type TimelineStatus } from "./Timeline";
import type { TimelineEvent } from "../types/report";

export function CompanyTimeline({ events }: { events: TimelineEvent[] }) {
  const items: TimelineItem[] = events.map((event, index) => {
    const isLoss = event.money && /\bloss\b/i.test(event.title);
    const isDirectorEvent = /director/i.test(event.title);
    const status: TimelineStatus = event.money
      ? isLoss ? "warning" : "success"
      : event.title === "Annual return" ? "default" : "info";
    const Icon = event.money ? isLoss ? AlertTriangle : Check : isDirectorEvent ? UserRound : event.title === "Annual return" ? FileText : Building2;

    return {
      key: `${event.sort}-${event.ids.join("-")}-${index}`,
      title: event.title,
      description: event.text,
      timestamp: event.when,
      status,
      icon: <Icon size={17} />,
      recordIds: event.ids,
    };
  });

  return (
    <Section id="timeline" title="Company timeline"><Timeline items={items} /></Section>
  );
}
