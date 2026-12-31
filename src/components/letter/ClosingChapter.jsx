import VelvetBackdrop from "./VelvetBackdrop";
import LaceEdge from "./LaceEdge";
import PageFrame from "./PageFrame";
import ChapterHeading from "./ChapterHeading";
import ChapterNav from "./ChapterNav";
import VinylRecord from "./VinylRecord";
import MemoryCard from "@/components/gallery/MemoryCard";
import { MEMORIES } from "@/lib/memories";

export default function ClosingChapter({ letter, audioRef, onPrev, onNext }) {
  return (
    <section className="velvet-field flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pb-24 pt-16">
      <VelvetBackdrop />
      <PageFrame />
      <LaceEdge position="top" />
      <LaceEdge position="bottom" />
      <div className="relative z-10 flex w-full max-w-[980px] flex-col items-center gap-9">
        <ChapterHeading label={letter.closing_label} />

        <p
          className="rise embroidered max-w-[600px] whitespace-pre-line text-center text-[clamp(21px,3.1vw,31px)] leading-[1.9] text-[#fffbf2]"
          style={{ "--i": "1", textRendering: "optimizeLegibility" }}
        >
          {letter.closing_body}
        </p>

        <div className="rise flex w-full flex-col items-center" style={{ "--i": "2" }}>
          <VinylRecord audioRef={audioRef} songUrl={letter.song_url} songTitle={letter.song_title} />
        </div>

        <div className="flex w-full flex-col items-center gap-8 pt-4">
          <div className="flex flex-col items-center gap-3">
            <span className="rise text-[clamp(13px,3.2vw,15px)] tracking-[0.26em] text-[#c5a059]">
              معرض الذكريات
            </span>
            <h3 className="rise embroidered font-latin text-[clamp(22px,5vw,36px)] leading-[1.25] text-[#fffbf2]">
              Our 2026 Memories ♥️
            </h3>
          </div>

          <div className="grid w-full gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {MEMORIES.map((memory, i) => (
              <MemoryCard key={memory.image} memory={memory} index={i + 4} />
            ))}
          </div>
        </div>

        <p className="rise text-[clamp(15px,2vw,18px)] tracking-[0.04em] text-[#e0c794]" style={{ "--i": "3" }}>
          {letter.signature}
        </p>

        <ChapterNav onPrev={onPrev} onNext={onNext} index={4} />
      </div>
    </section>
  );
}
