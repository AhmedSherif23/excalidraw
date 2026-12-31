import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { scallopPath } from "@/lib/lace";

const BASE =
  "floaty-slow relative block w-[clamp(180px,38vw,235px)] outline-none transition-transform duration-300 hover:-translate-y-1.5 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#c5a059] focus-visible:ring-offset-4 focus-visible:ring-offset-[#4a0e0e] sm:-ms-[clamp(40px,9vw,74px)] sm:z-10";

export default function MemoriesTile({ unlocked, onLockedClick }) {
  const outer = useMemo(() => scallopPath(300, 220, 20), []);
  const inner = useMemo(() => scallopPath(252, 184, 18, 24, 18), []);
  const ring = useMemo(() => `${outer} ${inner}`, [outer, inner]);

  const content = (
    <span className="relative block aspect-[300/220] w-full">
      <span className="absolute inset-[8.2%_8%] flex flex-col items-center justify-center gap-2 bg-[radial-gradient(120%_100%_at_50%_0%,#7a1628,#4a0e0e_58%,#33080c)] px-4 text-center shadow-[inset_0_4px_14px_rgba(0,0,0,0.5)]">
        <span
          dir="ltr"
          className="font-latin text-[clamp(13px,2.5vw,16px)] leading-snug tracking-[0.02em] text-[#e0c794]"
        >
          Click to see our 2026 memories
        </span>
        <span className="text-[17px] leading-none" aria-hidden="true">
          ♥️
        </span>
      </span>
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 300 220"
        aria-hidden="true"
      >
        <path d={ring} fill="#f6ecd8" fillRule="evenodd" />
        <path d={inner} fill="none" stroke="#c5a059" strokeWidth="1" opacity="0.55" />
      </svg>
    </span>
  );

  if (unlocked) {
    return (
      <Link to="/memories-gallery" aria-label="Click to see our 2026 memories" className={BASE}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onLockedClick}
      aria-label="Click to see our 2026 memories"
      className={`${BASE} cursor-pointer`}
    >
      {content}
    </button>
  );
}