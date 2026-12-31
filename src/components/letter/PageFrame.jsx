const CORNER =
  "M40 4 H26 a4 4 0 0 0 -8 0 a4 4 0 0 0 -8 0 a6 6 0 0 0 -6 6 a4 4 0 0 0 0 8 a4 4 0 0 0 0 8 V40";

const CORNERS = [
  "left-0 top-0",
  "right-0 top-0 [transform:scaleX(-1)]",
  "left-0 bottom-0 [transform:scaleY(-1)]",
  "right-0 bottom-0 [transform:scale(-1)]",
];

// Gold hairline frame with scalloped lace corners, shared by every page.
export default function PageFrame({ tone = "velvet" }) {
  const paper = tone === "paper";
  const line = paper ? "border-[#a9822f]/25" : "border-[#c5a059]/25";
  const stroke = paper ? "#a9822f" : "#c5a059";

  return (
    <div className="pointer-events-none absolute inset-3 z-0" aria-hidden="true">
      <div className={`absolute inset-0 border ${line}`} />
      {CORNERS.map((cls) => (
        <svg
          key={cls}
          className={`absolute -m-1 h-10 w-10 ${cls}`}
          viewBox="0 0 40 40"
        >
          <path
            d={CORNER}
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      ))}
    </div>
  );
}