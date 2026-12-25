import { Hero } from "../components/Hero";
import { FileUpload } from "../components/FileUpload";
import type { Input } from "../types/filings";

export function LandingPage({ start }: { start: (i: Input) => void }) {
  return (
    <main className="mx-auto max-w-3xl space-y-14 px-4 py-14">
      <Hero />
      <FileUpload start={start} />
    <div id="how"><h2 className="mb-3 text-2xl font-bold">How it works</h2><ol className="list-decimal space-y-2 pl-5 text-[#66636B]"><li>Upload your filings as JSON.</li><li>We check, clean and compare them in your browser.</li><li>You read the story, with the source record behind each point.</li></ol></div>
    <div id="about"><h2 className="mb-3 text-2xl font-bold">About</h2><p className="text-[#66636B]">Company Story explains filings in plain language. Your file never leaves your device.</p></div>
    </main>
  );
}
