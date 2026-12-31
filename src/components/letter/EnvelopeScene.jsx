import { useMemo, useState } from "react";
import { scallopPath, topScallopPath } from "@/lib/lace";
import VelvetBackdrop from "./VelvetBackdrop";
import LaceEdge from "./LaceEdge";
import PageFrame from "./PageFrame";
import ChapterNav from "./ChapterNav";

export default function EnvelopeScene({ letter, onNext }) {
  const [open, setOpen] = useState(false);
  const outer = useMemo(() => scallopPath(440, 340, 26), []);
  const pocket = useMemo(() => `${topScallopPath(440, 118, 22)} L440 340 L0 340 Z`, []);
  const trim = useMemo(() => topScallopPath(440, 118, 22), []);

  const openIt = () => setOpen(true);

  return (
    <section className="velvet-field flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-16">
      <VelvetBackdrop />
      <PageFrame />
      <LaceEdge position="top" />
      <LaceEdge position="bottom" />
      <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center gap-7">
        <div className="rise flex w-full justify-center" style={{ "--i": "0" }}>
        <div className="floaty relative">
        <span
          className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(250,236,208,0.26),transparent_70%)]"
          aria-hidden="true"
        />
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "الرسالة مفتوحة" : "اضغط على الظرف لتفتح الرسالة"}
          onClick={openIt}
          className="relative block aspect-[440/340] w-[min(440px,86vw)] cursor-pointer touch-manipulation appearance-none border-0 bg-transparent p-0 outline-none drop-shadow-[0_22px_36px_rgba(18,2,6,0.6)] transition-transform duration-300 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#c5a059] focus-visible:ring-offset-8 md:hover:-translate-y-1.5"
        >
          {/* envelope body */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 440 340" aria-hidden="true">
            <defs>
              <clipPath id="envClip">
                <path d={outer} />
              </clipPath>
              <linearGradient id="envVelvet" x1="0" y1="0" x2="0.35" y2="1">
                <stop offset="0" stopColor="#fdf6e8" />
                <stop offset="0.5" stopColor="#f2e5cb" />
                <stop offset="1" stopColor="#dcc6a0" />
              </linearGradient>
              <pattern id="envDamask" width="96" height="96" patternUnits="userSpaceOnUse">
                <g fill="#b08a4a" opacity="0.22">
                  <ellipse cx="48" cy="30" rx="7" ry="15" />
                  <ellipse cx="48" cy="66" rx="7" ry="15" />
                  <ellipse cx="30" cy="48" rx="15" ry="7" />
                  <ellipse cx="66" cy="48" rx="15" ry="7" />
                  <circle cx="48" cy="48" r="5" opacity="0.7" />
                </g>
                <g fill="#b08a4a" opacity="0.14">
                  <ellipse cx="0" cy="0" rx="5" ry="10" />
                  <ellipse cx="96" cy="96" rx="5" ry="10" />
                  <circle cx="0" cy="96" r="3.5" />
                  <circle cx="96" cy="0" r="3.5" />
                </g>
              </pattern>
            </defs>
            <g clipPath="url(#envClip)">
              <rect width="440" height="340" fill="url(#envVelvet)" />
              <rect width="440" height="340" fill="url(#envDamask)" />
            </g>
            <path d={outer} fill="none" stroke="#c5a059" strokeWidth="2.2" opacity="0.95" />
          </svg>

          {/* the cream card */}
          <div
            className={`absolute left-1/2 h-[62%] w-[62%] -translate-x-1/2 transition-[top,transform] duration-[950ms] ease-[cubic-bezier(.22,.8,.24,1)] ${
              open ? "top-[-26%] rotate-[-2.5deg]" : "top-[36%] rotate-0"
            }`}
          >
            <div className="flex h-full flex-col items-center justify-center gap-1.5 border-2 border-[#b08a4a]/70 bg-[linear-gradient(175deg,#fffdf8,#fbf4e6)] px-4 text-center shadow-[0_14px_30px_rgba(52,8,16,0.4)]">
              <span className="font-latin text-[clamp(19px,5.4vw,27px)] italic leading-none tracking-[0.08em] text-[#6b1220]">
                {letter.recipient_name}
              </span>
              <span
                className="font-latin text-[clamp(9px,2.5vw,11.5px)] tracking-[0.2em] text-[#8c3a46]"
                dir="ltr"
              >
                {letter.date_label}
              </span>
              <span className="my-1.5 h-px w-[44%] bg-[linear-gradient(90deg,transparent,#c5a059,transparent)]" />
              <span className="whitespace-pre-line text-[clamp(11px,3.3vw,14.5px)] leading-[1.95] text-[#6b1220]">
                {letter.opening_couplet}
              </span>
            </div>
          </div>

          {/* pocket front, in front of the card */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 440 340" aria-hidden="true">
            <defs>
              <linearGradient id="pocketVelvet" x1="0" y1="0" x2="0.3" y2="1">
                <stop offset="0" stopColor="#f7ecd8" />
                <stop offset="0.55" stopColor="#eddfc2" />
                <stop offset="1" stopColor="#d5bd93" />
              </linearGradient>
              <pattern id="pocketDamask" width="96" height="96" patternUnits="userSpaceOnUse">
                <g fill="#b08a4a" opacity="0.2">
                  <ellipse cx="48" cy="30" rx="7" ry="15" />
                  <ellipse cx="48" cy="66" rx="7" ry="15" />
                  <ellipse cx="30" cy="48" rx="15" ry="7" />
                  <ellipse cx="66" cy="48" rx="15" ry="7" />
                  <circle cx="48" cy="48" r="5" opacity="0.7" />
                </g>
              </pattern>
            </defs>
            <path d={pocket} fill="url(#pocketVelvet)" />
            <path d={pocket} fill="url(#pocketDamask)" />
            <path d={trim} fill="none" stroke="#b08a4a" strokeWidth="1.8" opacity="0.85" />
          </svg>
        </button>
        </div>
        </div>

        {open ? (
          <ChapterNav onNext={onNext} nextLabel="افتح الرسالة" index={1} />
        ) : (
          <button
            type="button"
            onClick={openIt}
            className="rise min-h-12 touch-manipulation rounded-full px-5 text-center text-[13px] text-[#e0c794] transition hover:bg-[#c5a059]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c794]"
            style={{ "--i": "1" }}
          >
            اضغط على الظرف لتفتح الرسالة
          </button>
        )}
      </div>
    </section>
  );
}