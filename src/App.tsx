import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { ProcessingView } from "./components/ProcessingView";
import { LandingPage } from "./pages/LandingPage";
import { CompanyReport } from "./pages/CompanyReport";
import { stages } from "./services/pipeline";
import type { Input } from "./types/filings";
import type { ReportData } from "./types/report";

export default function App() {
  const [screen, setScreen] = useState<"upload" | "processing" | "report">("upload");
  const [steps, setSteps] = useState<string[]>([]);
  const [done, setDone] = useState(0), [error, setError] = useState(""), [report, setReport] = useState<ReportData | null>(null);
  const home = () => setScreen("upload");
  const start = async (input: Input) => {
    const list = stages(input), ctx: any = {};
    setSteps(list.map(s => s[0])); setDone(0); setError(""); setScreen("processing"); window.scrollTo(0, 0);
    for (let i = 0; i < list.length; i++) {
      await new Promise(res => setTimeout(res, 120)); // lets the screen repaint between real stages
      try { list[i][1](ctx); } catch (e) { setError((e as Error).message); return; }
      setDone(i + 1);
    }
    setReport(ctx); setScreen("report");
  };
  return <div className="min-h-screen bg-white font-[Inter,system-ui,sans-serif] text-[#172334]">
    {screen !== "report" && <Navbar home={home} />}
    {screen === "upload" && <LandingPage start={start} />}
    {screen === "report" && report && <CompanyReport r={report} back={home} />}
    {screen === "processing" && <ProcessingView steps={steps} done={done} error={error} home={home} />}
  </div>;
}
