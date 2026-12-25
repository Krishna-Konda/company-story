import { Section } from "./Section";
import { RecordLinks } from "./FilingReferences";
import type { TimelineEvent } from "../types/report";
import { card } from "../utils/styles";

export function CorporateEvents({ events }: { events: TimelineEvent[] }) {
  const list = events.filter(e => !e.money && e.title !== "Annual return");
  return (
    <Section id="events" title="Corporate events">
      <ul className={`${card} space-y-3`}>
        {list.map(e => <li key={e.ids[0]} className="text-sm"><b>{e.title}</b> ({e.when}): {e.text} <RecordLinks ids={e.ids} /></li>)}
      </ul>
    </Section>
  );
}
