import VelvetBackdrop from "./VelvetBackdrop";
import LaceEdge from "./LaceEdge";
import PageFrame from "./PageFrame";
import ChapterHeading from "./ChapterHeading";
import ChapterNav from "./ChapterNav";

export default function VelvetChapter({ label, body, onPrev, onNext }) {
  const paragraphs = body.split("\n").map((p) => p.trim()).filter(Boolean);
  return (
    <section className="velvet-field flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-28 pt-16">
      <VelvetBackdrop />
      <PageFrame />
      <LaceEdge position="top" />
      <LaceEdge position="bottom" />
      <div className="relative z-10 flex w-full max-w-[640px] flex-col items-center gap-7">
        <ChapterHeading label={label} />
        <div
          className="embroidered space-y-5 text-center text-[clamp(18px,2.4vw,25px)] leading-[1.9] text-[#fffbf2]"
          style={{ textRendering: "optimizeLegibility" }}
        >
          {paragraphs.map((p, i) => (
            <p key={i} className="rise" style={{ "--i": String(i + 2) }}>
              {p}
            </p>
          ))}
        </div>
        <ChapterNav
          onPrev={onPrev}
          onNext={onNext}
          index={paragraphs.length + 2}
        />
      </div>
    </section>
  );
}