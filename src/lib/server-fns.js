import { createServerFn } from "@tanstack/react-start";
import { DEFAULT_LETTER } from "@/lib/letter-defaults";

const KEYS = Object.keys(DEFAULT_LETTER);

// The service-role client needs the platform headers Base44 puts on every request.
// Anywhere else (a plain dev server, another host) they are missing and the saved
// letter cannot be read, so the built-in one is rendered instead.
const isMissingPlatform = (error) =>
  /Base44-App-Id header is required|Service token is required/.test(error?.message ?? "");

// The letter is public by design: every visitor reads the same text, photo and song.
// Returns only those public fields, never the rest of the record.
export const getLetter = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  let base44;
  try {
    base44 = context.getBase44().asServiceRole;
  } catch (error) {
    if (isMissingPlatform(error)) return null;
    throw error;
  }
  const res = await base44.entities.LetterSettings.list({ sort: "-updated_date", limit: 1 });
  const items = res?.items ?? (Array.isArray(res) ? res : []);
  const rec = items[0];
  if (!rec) return null;
  return Object.fromEntries(KEYS.map((k) => [k, rec[k] ?? ""]));
});