import type { ReactNode } from "react";

export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) =>
  <section id={id} className="scroll-mt-4 space-y-4"><h2 className="text-xl font-bold">{title}</h2>{children}</section>;
