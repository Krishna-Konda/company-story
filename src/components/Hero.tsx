import { primary, ghost } from "../utils/styles";

export function Hero({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">Every company has a story. Let's uncover yours.</h1>
      <p className="mx-auto mt-4 max-w-xl text-[#66636B]">Transform company filings into meaningful financial insights, business milestones, and a clear picture of how your business has evolved.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3"><button onClick={() => navigate("/#upload")} className={primary}>Analyze Your Company</button><button onClick={() => navigate("/how-it-works")} className={ghost}>See How It Works</button></div>
    </div>
  );
}
