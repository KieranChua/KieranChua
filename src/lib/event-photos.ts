import { readdirSync } from "node:fs";
import { join } from "node:path";
import { eventPhotos, type EventPhoto } from "@/data/portfolio";
import { asset } from "./asset";

export type ResolvedEventPhoto = EventPhoto & { available: boolean };

/** macOS and WhatsApp exports sometimes use a narrow no-break space before AM/PM. */
const normalise = (name: string) => name.replace(/\s/gu, " ").toLowerCase();

/**
 * Matches each configured photo to a file in public/images at build time, so a
 * photo that hasn't been added yet shows a placeholder instead of a broken image.
 */
export function getEventPhotos(): ResolvedEventPhoto[] {
  const files = readdirSync(join(process.cwd(), "public", "images"));

  return eventPhotos.map((photo) => {
    const wanted = normalise(photo.src.split("/").pop() ?? "");
    const match = files.find((file) => normalise(file) === wanted);
    if (!match) {
      console.warn(`[portfolio] Missing event photo: public${photo.src}`);
    }
    return {
      ...photo,
      src: match ? asset(`/images/${encodeURIComponent(match)}`) : photo.src,
      available: Boolean(match),
    };
  });
}
