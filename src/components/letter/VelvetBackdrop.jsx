// Shared damask texture: cream on velvet, faint burgundy on paper.
export default function VelvetBackdrop({ tone = "velvet" }) {
  const paper = tone === "paper";
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
      viewBox="0 0 900 1200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`damask-${tone}`} width="130" height="130" patternUnits="userSpaceOnUse">
          <g fill={paper ? "#6b1220" : "#ffd9d9"} opacity={paper ? "0.06" : "0.075"}>
            <ellipse cx="65" cy="40" rx="9" ry="20" />
            <ellipse cx="65" cy="90" rx="9" ry="20" />
            <ellipse cx="40" cy="65" rx="20" ry="9" />
            <ellipse cx="90" cy="65" rx="20" ry="9" />
            <circle cx="65" cy="65" r="7" opacity="0.8" />
            <circle cx="0" cy="0" r="4" />
            <circle cx="130" cy="130" r="4" />
            <circle cx="130" cy="0" r="4" />
            <circle cx="0" cy="130" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="900" height="1200" fill={`url(#damask-${tone})`} />
    </svg>
  );
}