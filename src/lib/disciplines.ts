import type { Discipline } from "@/data/portfolio";

/** Tailwind classes per discipline. Written in full so Tailwind can find them. */
export const disciplineStyles: Record<
  Discipline,
  { text: string; dot: string; glow: string }
> = {
  marketing: { text: "text-emerald-400", dot: "bg-emerald-400", glow: "52 211 153" },
  ai: { text: "text-violet-400", dot: "bg-violet-400", glow: "167 139 250" },
  web: { text: "text-cyan-400", dot: "bg-cyan-400", glow: "34 211 238" },
};
