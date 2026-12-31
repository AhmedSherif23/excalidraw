import { Image } from "@/components/ui/image";

const TILTS = [
  "rotate-[-1.4deg]",
  "rotate-[1.1deg]",
  "rotate-[-0.8deg]",
  "rotate-[1.5deg]",
  "rotate-[-1.1deg]",
  "rotate-[0.9deg]",
];

export default function MemoryCard({ memory, index }) {
  return (
    <figure className="rise" style={{ "--i": String(index) }}>
      <div
        className={`${TILTS[index % TILTS.length]} bg-[linear-gradient(175deg,#fbf3e3,#f2e4c9)] p-2.5 shadow-[0_18px_34px_rgba(30,4,10,0.45)]`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#2a1210]">
          <Image
            src={memory.image}
            alt={memory.caption}
            fittingType="fill"
            focalPointY={memory.focalY}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#c5a059]/45" />
        </div>
        <figcaption className="px-2 pb-2 pt-4 text-center">
          <span className="block text-[11px] tracking-[0.22em] text-[#8c3a46]">{memory.label}</span>
          <span className="mt-1 block text-[clamp(15px,2.2vw,17px)] leading-[1.85] text-[#6b1220]">
            {memory.caption}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}