import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { MEMORIES } from "@/lib/memories";
import MemoryCard from "./MemoryCard";

const control =
  "bottom-0 top-auto h-12 w-12 translate-y-0 border-[#c5a059]/65 bg-white/5 text-[#fffbf2] hover:bg-[#c5a059]/20 hover:text-[#fffbf2] focus-visible:ring-[#e0c794]";

export default function MemoriesCarousel() {
  return (
    <section className="flex w-full max-w-sm flex-col items-center gap-4 pt-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="rise text-[clamp(13px,3.2vw,15px)] tracking-[0.26em] text-[#c5a059]">
          معرض الذكريات
        </span>
        <h3 id="closing-memories-title" className="rise embroidered font-latin text-[clamp(22px,5vw,36px)] leading-[1.25] text-[#fffbf2]">
          Our 2026 Memories ♥️
        </h3>
      </div>

      <Carousel dir="ltr" aria-labelledby="closing-memories-title" className="w-full pb-14">
        <CarouselContent>
          {MEMORIES.map((memory, i) => (
            <CarouselItem key={memory.image} aria-label={`${i + 1} / ${MEMORIES.length}`} className="px-4 py-3">
              <div dir="rtl">
                <MemoryCard memory={memory} index={i + 4} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious aria-label="الذكرى السابقة" className={`${control} left-[calc(50%-3.5rem)]`} />
        <CarouselNext aria-label="الذكرى التالية" className={`${control} right-[calc(50%-3.5rem)]`} />
      </Carousel>
    </section>
  );
}
