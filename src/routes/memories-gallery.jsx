import { createFileRoute, Link } from "@tanstack/react-router";
import VelvetBackdrop from "@/components/letter/VelvetBackdrop";
import LaceEdge from "@/components/letter/LaceEdge";
import PageFrame from "@/components/letter/PageFrame";
import MemoryCard from "@/components/gallery/MemoryCard";
import { MEMORIES } from "@/lib/memories";

export const Route = createFileRoute("/memories-gallery")({
  head: () => ({
    meta: [
      { title: "Our 2026 Memories ♥️ · Rodia" },
      { name: "description", content: "معرض صور الذكريات التي جمعتنا خلال العام المنصرم." },
    ],
  }),
  component: MemoriesGallery,
});

function MemoriesGallery() {
  return (
    <main className="velvet-field relative min-h-[100svh] overflow-hidden px-5 pb-20 pt-16">
      <VelvetBackdrop />
      <PageFrame />
      <LaceEdge position="top" />
      <LaceEdge position="bottom" />
      <div className="relative z-10 mx-auto flex w-full max-w-[980px] flex-col items-center gap-12">
        <header className="flex flex-col items-center gap-5 text-center">
          <span
            className="rise text-[clamp(13px,3.2vw,15px)] tracking-[0.26em] text-[#c5a059]"
            style={{ "--i": "0" }}
          >
            معرض الذكريات
          </span>
          <h1
            className="rise embroidered font-latin text-[clamp(28px,6.6vw,52px)] leading-[1.25] text-[#fffbf2]"
            style={{ "--i": "1", textRendering: "optimizeLegibility" }}
          >
            Our 2026 Memories ♥️
          </h1>
          <span
            className="rise block h-px w-28 bg-[linear-gradient(90deg,transparent,#c5a059,transparent)]"
            style={{ "--i": "2" }}
          />
          <p
            className="rise max-w-[520px] text-[clamp(16px,2.3vw,19px)] leading-[1.9] text-[#e0c794]"
            style={{ "--i": "3" }}
          >
            لحظاتٌ صغيرة جمعناها خلال العام المنصرم، محفوظة هنا كما نحبّ أن نتذكّرها.
          </p>
        </header>

        <div className="grid w-full gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {MEMORIES.map((memory, i) => (
            <MemoryCard key={memory.image} memory={memory} index={i + 4} />
          ))}
        </div>

        <Link
          to="/"
          className="rise min-h-12 rounded-full border border-[#c5a059]/65 bg-white/5 px-7 py-3 text-[16px] text-[#fffbf2] transition hover:bg-[#c5a059]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e0c794]"
          style={{ "--i": "10" }}
        >
          العودة إلى الرسالة <span aria-hidden="true">←</span>
        </Link>
      </div>
    </main>
  );
}