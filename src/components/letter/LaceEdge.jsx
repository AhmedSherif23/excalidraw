import { useMemo } from "react";
import { topScallopPath } from "@/lib/lace";

// Gold scalloped lace trim along the top or bottom edge of a page.
export default function LaceEdge({ tone = "velvet", position = "bottom" }) {
  const d = useMemo(() => topScallopPath(320, 20, 20), []);
  const paper = tone === "paper";
  return (
    <svg
      className={`pointer-events-none absolute left-0 h-[16px] w-full ${
        position === "top" ? "top-0 [transform:scaleY(-1)]" : "bottom-0"
      }`}
      viewBox="0 0 320 24"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke="#c5a059"
        strokeWidth="1.4"
        opacity={paper ? "0.55" : "0.5"}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}