import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { ProcessingView } from "./components/ProcessingView";
import { LandingPage } from "./pages/LandingPage";
import { CompanyReport } from "./pages/CompanyReport";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { AboutPage } from "./pages/AboutPage";
import { stages } from "./services/pipeline";
import type { Input } from "./types/filings";
import type { ReportData } from "./types/report";

type Route = "home" | "how" | "about" | "not-found";

function routeFor(pathname: string): Route {
  if (pathname === "/" || pathname === "/upload") return "home";
  if (pathname === "/how-it-works" || pathname === "/how") return "how";
  if (pathname === "/about") return "about";
  return "not-found";
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFor(window.location.pathname));
  const [screen, setScreen] = useState<"upload" | "processing" | "report">("upload");
  const [steps, setSteps] = useState<string[]>([]);
  const [done, setDone] = useState(0), [error, setError] = useState(""), [report, setReport] = useState<ReportData | null>(null);
  const navigate = (path: string) => {
    window.history.pushState(null, "", path);
    setRoute(routeFor(window.location.pathname));
    setScreen("upload");
    const hash = window.location.hash.slice(1);
    if (hash) window.requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
    else window.scrollTo(0, 0);
  };
  const home = () => navigate("/");

  useEffect(() => {
    const handlePopState = () => {
      setRoute(routeFor(window.location.pathname));
      setScreen("upload");
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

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
    {screen !== "report" && <Navbar navigate={navigate} />}
    {route === "home" && screen === "upload" && <LandingPage start={start} navigate={navigate} />}
    {route === "how" && <HowItWorksPage navigate={navigate} />}
    {route === "about" && <AboutPage navigate={navigate} />}
    {route === "not-found" && <main className="mx-auto max-w-3xl px-4 py-20 text-center"><h1 className="text-3xl font-bold">Page not found</h1><p className="mt-3 text-[#66636B]">That page doesn’t exist. Return to Company Story to continue.</p><button onClick={home} className="mt-6 rounded-lg bg-[#A35FB1] px-5 py-3 font-semibold text-white hover:bg-[#8F509D]">Go to home</button></main>}
    {screen === "report" && report && <CompanyReport r={report} back={home} />}
    {route === "home" && screen === "processing" && <ProcessingView steps={steps} done={done} error={error} home={home} />}
  </div>;
}
