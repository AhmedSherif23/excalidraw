import { useEffect, useRef, useState } from "react";
import EnvelopeScene from "./EnvelopeScene";
import PaperChapter from "./PaperChapter";
import VelvetChapter from "./VelvetChapter";
import ClosingChapter from "./ClosingChapter";
import ProgressDots from "./ProgressDots";
import { useSongRef } from "@/lib/song-player";

const LAST = 3;
const LEAVE_MS = 320;

export default function LetterExperience({ letter }) {
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const timer = useRef(null);
  const audioRef = useSongRef();

  useEffect(() => {
    const el = audioRef?.current;
    if (!el || !letter.song_url) return;
    if (el.getAttribute("src") !== letter.song_url) el.src = letter.song_url;
  }, [letter.song_url, audioRef]);

  const goTo = (target) => {
    if (leaving || target === step) return;
    // التشغيل من داخل نقرة المستخدم نفسها حتى يسمح المتصفح بالتشغيل التلقائي.
    if (target === LAST) audioRef.current?.play().catch(() => {});
    setLeaving(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setStep(target);
      setLeaving(false);
    }, LEAVE_MS);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const el = audioRef.current;
    if (el && step !== LAST) {
      el.pause();
      el.currentTime = 0;
    }
  }, [step]);

  const announce =
    step === 0
      ? "ظرف مغلق"
      : step === 1
        ? letter.chapter_one_label
        : step === 2
          ? letter.chapter_two_label
          : letter.closing_label;

  return (
    <main className="relative min-h-[100svh]">
      <div className={`scene-shell ${leaving ? "scene-leave" : ""}`}>
        <div key={step} className="scene-enter">
          {step === 0 && <EnvelopeScene letter={letter} onNext={() => goTo(1)} />}
          {step === 1 && (
            <PaperChapter
              label={letter.chapter_one_label}
              body={letter.chapter_one_body}
              onPrev={() => goTo(0)}
              onNext={() => goTo(2)}
            />
          )}
          {step === 2 && (
            <VelvetChapter
              label={letter.chapter_two_label}
              body={letter.chapter_two_body}
              onPrev={() => goTo(1)}
              onNext={() => goTo(LAST)}
            />
          )}
          {step === 3 && (
            <ClosingChapter letter={letter} audioRef={audioRef} onPrev={() => goTo(2)} onNext={() => goTo(0)} />
          )}
        </div>
      </div>

      {step > 0 && <ProgressDots total={3} current={step - 1} />}

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </main>
  );
}