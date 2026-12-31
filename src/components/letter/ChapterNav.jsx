// Previous / next controls shared by every page, in paper or velvet tone.
export default function ChapterNav({
  tone = "velvet",
  onPrev,
  onNext,
  prevLabel = "السابق",
  nextLabel = "التالي",
  index = 0,
}) {
  const paper = tone === "paper";
  const prevCls = paper
    ? "text-[#8c3a46] hover:bg-white/50 focus-visible:outline-[#6b1220]"
    : "text-[#e0c794] hover:bg-[#c5a059]/15 focus-visible:outline-[#e0c794]";
  const nextCls = paper
    ? "border-[#c5a059]/70 bg-white/45 text-[#6b1220] hover:bg-white/75 focus-visible:outline-[#6b1220]"
    : "border-[#c5a059]/65 bg-white/5 text-[#fffbf2] hover:bg-[#c5a059]/20 focus-visible:outline-[#e0c794]";

  return (
    <div className="rise flex items-center gap-3" style={{ "--i": String(index) }}>
      {onPrev ? (
        <button
          type="button"
          onClick={onPrev}
          className={`min-h-12 rounded-full px-5 text-[15px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${prevCls}`}
        >
          <span aria-hidden="true">→</span> {prevLabel}
        </button>
      ) : null}
      {onNext ? (
        <button
          type="button"
          onClick={onNext}
          className={`min-h-12 rounded-full border px-7 text-[16px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${nextCls}`}
        >
          {nextLabel} <span aria-hidden="true">←</span>
        </button>
      ) : null}
    </div>
  );
}