// Chapter label with the shared gold lace divider, in paper or velvet tone.
export default function ChapterHeading({ label, tone = "velvet" }) {
  const paper = tone === "paper";
  return (
    <div className="flex flex-col items-center gap-3">
      <h2
        className={`rise text-center text-[clamp(14px,3.4vw,17px)] tracking-[0.24em] ${
          paper ? "text-[#8a6a2a]" : "text-[#c5a059]"
        }`}
        style={{ "--i": "0" }}
      >
        {label}
      </h2>
      <svg
        className="rise h-[12px] w-[132px]"
        viewBox="0 0 132 12"
        aria-hidden="true"
        style={{ "--i": "1" }}
      >
        <path d="M0 6 H44" stroke="#c5a059" strokeWidth="1" opacity="0.55" />
        <path
          d="M44 6 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0"
          fill="none"
          stroke="#c5a059"
          strokeWidth="1"
          opacity="0.85"
        />
        <path d="M92 6 H132" stroke="#c5a059" strokeWidth="1" opacity="0.55" />
      </svg>
    </div>
  );
}