import { useState } from "react";
import VelvetBackdrop from "./VelvetBackdrop";
import LaceEdge from "./LaceEdge";
import PageFrame from "./PageFrame";
import ChapterHeading from "./ChapterHeading";
import ChapterNav from "./ChapterNav";
import VinylRecord from "./VinylRecord";
import MemoriesTile from "./MemoriesTile";

export default function ClosingChapter({ letter, onPrev, onNext }) {
  const [songDone, setSongDone] = useState(!letter.song_url);
  const [showHint, setShowHint] = useState(false);

  return (
    <section className="velvet-field flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pb-24 pt-16">
      <VelvetBackdrop />
      <PageFrame />
      <LaceEdge position="top" />
      <LaceEdge position="bottom" />
      <div className="relative z-10 flex w-full max-w-[720px] flex-col items-center gap-9">
        <ChapterHeading label={letter.closing_label} />

        <p
          className="rise embroidered max-w-[600px] whitespace-pre-line text-center text-[clamp(21px,3.1vw,31px)] leading-[1.9] text-[#fffbf2]"
          style={{ "--i": "1", textRendering: "optimizeLegibility" }}
        >
          {letter.closing_body}
        </p>

        <div
          className="rise flex w-full flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-0"
          style={{ "--i": "2" }}
        >
          <VinylRecord
            songUrl={letter.song_url}
            songTitle={letter.song_title}
            onEnded={() => {
              setSongDone(true);
              setShowHint(false);
            }}
          />
          <div className="flex flex-col items-center gap-4">
            <MemoriesTile unlocked={songDone} onLockedClick={() => setShowHint(true)} />
            {showHint && !songDone ? (
              <p dir="ltr" className="fade-in font-latin text-center text-[15px] text-[#e0c794]">
                Listen to the song first
              </p>
            ) : null}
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