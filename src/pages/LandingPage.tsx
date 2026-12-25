import { Hero } from "../components/Hero";
import { FileUpload } from "../components/FileUpload";
import type { Input } from "../types/filings";

export function LandingPage({ start, navigate }: { start: (i: Input) => void; navigate: (path: string) => void }) {
  return (
    <main className="mx-auto max-w-3xl space-y-14 px-4 py-14">
      <Hero navigate={navigate} />
      <FileUpload start={start} />
    </main>
  );
}
