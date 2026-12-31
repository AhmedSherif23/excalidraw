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
  loader: async () => ({ saved: await getLetter() }),
  component: Page,
});

function Page() {
  const { saved } = Route.useLoaderData();
  const letter = { ...DEFAULT_LETTER, ...(saved || {}) };
  return <LetterExperience letter={letter} />;
}