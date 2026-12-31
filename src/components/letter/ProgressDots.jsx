export default function ProgressDots({ total, current, tone = "velvet" }) {
  const paper = tone === "paper";
  return (
    <div
      className={`fade-in fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 gap-2.5 rounded-full border border-[#c5a059]/45 px-4 py-2.5 backdrop-blur ${
        paper ? "bg-[#6b1220]/10" : "bg-black/25"
      }`}
      aria-hidden="true"
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
            i === current
              ? "scale-125 bg-[#c5a059]"
              : `${paper ? "bg-[#6b1220]/25" : "bg-[#fffbf2]/30"}`
          }`}
        />
      ))}
    </div>
  );
}