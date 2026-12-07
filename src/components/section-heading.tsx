import { Reveal } from "./reveal";

export function SectionHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14">
      <h2 className="text-3xl font-semibold tracking-tight text-balance font-stretch-expanded sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-lg text-pretty text-zinc-400">{intro}</p>
    </Reveal>
  );
}
