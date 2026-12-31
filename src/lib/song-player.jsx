import { createContext, useContext, useRef } from "react";

// عنصر الصوت يعيش هنا ليبقى التشغيل مستمرًا حتى بعد الانتقال إلى معرض الذكريات.
const SongContext = createContext(null);

export function SongProvider({ children }) {
  const audioRef = useRef(null);
  return (
    <SongContext.Provider value={audioRef}>
      {children}
      <audio ref={audioRef} preload="auto" />
    </SongContext.Provider>
  );
}

export function useSongRef() {
  return useContext(SongContext);
}
