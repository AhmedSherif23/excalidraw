import { createFileRoute } from "@tanstack/react-router";
import LetterExperience from "@/components/letter/LetterExperience";
import { DEFAULT_LETTER } from "@/lib/letter-defaults";
import { getLetter } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "سنة جديدة تبدأ · Rodia" },
      { name: "description", content: "رسالة رأس السنة إلى Rodia، تقرأها فصلًا بعد فصل." },
    ],
  }),
  // On the static GitHub Pages build there is no server to answer getLetter;
  // the saved letter can't be read there, so the built-in one is shown instead.
  loader: async () => {
    try {
      return { saved: await getLetter() };
    } catch {
      return { saved: null };
    }
  },
  component: Page,
});

function Page() {
  const { saved } = Route.useLoaderData();
  const letter = { ...DEFAULT_LETTER, ...(saved || {}) };
  return <LetterExperience letter={letter} />;
}