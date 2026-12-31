import { useMemo } from "react";
import { Image } from "@/components/ui/image";
import { scallopPath } from "@/lib/lace";

export default function LaceFrame({ photoUrl, caption }) {
  const outer = useMemo(() => scallopPath(300, 220, 20), []);
  const inner = useMemo(() => scallopPath(252, 184, 18, 24, 18), []);
  const ring = useMemo(() => `${outer} ${inner}`, [outer, inner]);

  return (
    <div className="floaty-slow relative w-[clamp(160px,34vw,215px)] sm:-ms-[clamp(40px,9vw,74px)] sm:z-10">
      <div className="relative aspect-[300/220]">
        <div className="absolute inset-[8.2%_8%] overflow-hidden bg-[#2a1210] shadow-[inset_0_4px_14px_rgba(0,0,0,0.6)]">
          <Image
            src={photoUrl}
            alt={caption || "أيدٍ على البيانو"}
            fittingType="fill"
            className="h-full w-full object-cover"
          />
        </div>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 300 220" aria-hidden="true">
          <path d={ring} fill="#f6ecd8" fillRule="evenodd" />
          <path d={inner} fill="none" stroke="#c5a059" strokeWidth="1" opacity="0.55" />
        </svg>
      </div>
      {caption ? (
        <p className="mt-3 text-center text-[13px] leading-relaxed text-[#e0c794]">{caption}</p>
      ) : null}
    </div>
  );
}