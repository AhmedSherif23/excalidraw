import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

// عنصر الصوت يعيش في LetterExperience حتى تبدأ الأغنية من نقرة فتح الخاتمة نفسها.
export default function VinylRecord({ audioRef, songUrl, songTitle, onEnded }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [remaining, setRemaining] = useState(null);
  const hasSong = Boolean(songUrl);
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

  useEffect(() => {
    const el = audioRef?.current;
    if (!el || !hasSong) return;
    const update = () => {
      if (!Number.isFinite(el.duration)) return;
      setRemaining(Math.max(0, el.duration - el.currentTime));
    };
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleEnded = () => {
      setPlaying(false);
      onEndedRef.current?.();
      update();
    };
    setPlaying(!el.paused);
    setMuted(el.muted);
    el.addEventListener("timeupdate", update);
    el.addEventListener("loadedmetadata", update);
    el.addEventListener("durationchange", update);
    el.addEventListener("ended", handleEnded);
    el.addEventListener("play", handlePlay);
    el.addEventListener("pause", handlePause);
    // تبدأ الأغنية تلقائيًا عند الوصول إلى الخاتمة، وإن منعها المتصفح تُشغَّل بالنقر.
    if (el.paused) el.play().catch(() => setPlaying(false));
    return () => {
      el.removeEventListener("timeupdate", update);
      el.removeEventListener("loadedmetadata", update);
      el.removeEventListener("durationchange", update);
      el.removeEventListener("ended", handleEnded);
      el.removeEventListener("play", handlePlay);
      el.removeEventListener("pause", handlePause);
    };
  }, [hasSong, songUrl, audioRef]);

  const formatTime = (seconds) => {
    const total = Math.round(seconds);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  };

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => setPlaying(false));
    else el.pause();
  };

  const toggleMute = () => {
    const el = audioRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const ctrl =
    "grid h-12 w-12 place-items-center rounded-full border border-[#c5a059]/60 text-[#fffbf2] transition hover:bg-[#c5a059]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c794] disabled:opacity-40";

  return (
    <div className="floaty-slow flex flex-col items-center gap-5">
      <div className="relative flex items-center justify-center">
        <button
          type="button"
          onClick={toggle}
          disabled={!hasSong}
          aria-label={playing ? "إيقاف الأغنية مؤقتًا" : "تشغيل الأغنية"}
          className={`disc relative grid aspect-square w-[clamp(200px,46vw,290px)] place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059] focus-visible:ring-offset-4 ${
            playing ? "disc-spin" : ""
          } ${hasSong ? "cursor-pointer" : "cursor-default"}`}
        >
          <span className="grid aspect-square w-[33%] place-items-center rounded-full border border-[#c5a059]/80 bg-[radial-gradient(circle_at_40%_32%,#fdf6e7,#e9d9bb)] text-center font-latin text-[#6b1220]">
            <span className="block leading-tight">
              <span className="block text-[8px] tracking-[0.16em]">33⅓ RPM</span>
              <span className="block text-[clamp(9px,2.6vw,12px)] tracking-[0.08em]">{songTitle}</span>
            </span>
          </span>
        </button>

        <svg
          className={`tonearm pointer-events-none absolute right-0 top-[2%] h-[40%] w-[40%] ${
            playing ? "tonearm-on" : ""
          }`}
          viewBox="0 0 140 140"
          aria-hidden="true"
        >
          <circle cx="112" cy="26" r="13" fill="#cfc7bb" />
          <circle cx="112" cy="26" r="7" fill="#8d867c" />
          <rect x="104" y="24" width="10" height="72" rx="5" fill="#dcd6cc" transform="rotate(18 109 60)" />
          <rect x="86" y="88" width="17" height="26" rx="3" fill="#c2bbaf" transform="rotate(18 94 100)" />
          <circle cx="92" cy="108" r="2.6" fill="#6d675e" />
        </svg>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={toggle} disabled={!hasSong} aria-label={playing ? "إيقاف مؤقت" : "تشغيل"} className={ctrl}>
          {playing ? <Pause className="h-[18px] w-[18px]" /> : <Play className="h-[18px] w-[18px]" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          disabled={!hasSong}
          aria-label={muted ? "إلغاء كتم الصوت" : "كتم الصوت"}
          className={ctrl}
        >
          {muted ? <VolumeX className="h-[18px] w-[18px]" /> : <Volume2 className="h-[18px] w-[18px]" />}
        </button>
      </div>

      <p className="text-center text-[clamp(15px,3.6vw,19px)] text-[#fffbf2]">
        {!hasSong ? "الأغنية لم تُضف بعد" : playing ? "الأغنية تعمل الآن" : "اضغط على الأسطوانة لسماع الأغنية"}
      </p>

      {hasSong && remaining !== null ? (
        <p
          dir="ltr"
          className="font-latin text-[15px] tracking-[0.08em] text-[#e0c794]"
          aria-label="الوقت المتبقي من الأغنية"
        >
          -{formatTime(remaining)}
        </p>
      ) : null}
    </div>
  );
}