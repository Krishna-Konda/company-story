import { useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { BarChart3 } from "lucide-react";
import { primary } from "../utils/styles";

export function Navbar({ navigate }: { navigate: (path: string) => void }) {
  const linksRef = useRef<HTMLDivElement>(null);
  const [highlight, setHighlight] = useState({ left: 0, width: 0 });

  const moveHighlight = (link: HTMLAnchorElement) => {
    setHighlight({ left: link.offsetLeft, width: link.offsetWidth });
  };

  const follow = (path: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(path);
  };

  useLayoutEffect(() => {
    const firstLink = linksRef.current?.querySelector("a");
    if (firstLink) moveHighlight(firstLink);
  }, []);

  return (
    <header className="border-b border-[#E8E5EA] print:hidden">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-lg font-bold"
        >
          <BarChart3 className="text-[#A35FB1]" />
          Company Story
        </button>
        <div className="flex items-center gap-3 text-sm">
          <div
            ref={linksRef}
            onPointerLeave={(event) => {
              const firstLink = event.currentTarget.querySelector("a");
              if (firstLink) moveHighlight(firstLink);
            }}
            className="relative flex items-center rounded-lg"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 rounded-lg bg-[#F8F6F9] transition-[left,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: highlight.left, width: highlight.width }}
            />
            <a
              href="/how-it-works"
              onClick={follow("/how-it-works")}
              onPointerEnter={(event) => moveHighlight(event.currentTarget)}
              onFocus={(event) => moveHighlight(event.currentTarget)}
              className="relative z-10 rounded-lg px-3 py-2 text-[#66636B] transition-colors hover:text-[#172334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A35FB1]"
            >
              How it works
            </a>
            <a
              href="/about"
              onClick={follow("/about")}
              onPointerEnter={(event) => moveHighlight(event.currentTarget)}
              onFocus={(event) => moveHighlight(event.currentTarget)}
              className="relative z-10 rounded-lg px-3 py-2 text-[#66636B] transition-colors hover:text-[#172334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A35FB1]"
            >
              About
            </a>
          </div>
          <a href="/#upload" onClick={follow("/#upload")} className={primary}>
            Analyze Company
          </a>
        </div>
      </nav>
    </header>
  );
}
