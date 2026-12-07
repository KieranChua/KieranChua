"use client";

import { useEffect, useRef } from "react";
import type { Discipline } from "@/data/portfolio";

const WIDTH = 1200;
const HEIGHT = 220;
const STEPS = 96;

const strands: { discipline: Discipline; label: string; stroke: string; offset: number }[] = [
  { discipline: "marketing", label: "Marketing", stroke: "#34d399", offset: -1 },
  { discipline: "ai", label: "AI automation", stroke: "#a78bfa", offset: 0 },
  { discipline: "web", label: "Web", stroke: "#22d3ee", offset: 1 },
];

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** One strand. It starts apart from the others and falls into step with them. */
function strandPath(offset: number, time: number, pointerX: number | null) {
  let path = "";
  for (let step = 0; step <= STEPS; step++) {
    const x = step / STEPS;
    const apart = 1 - smoothstep(0.3, 0.78, x);
    const nearPointer = pointerX === null ? 0 : Math.exp(-(((x - pointerX) / 0.12) ** 2));
    const amplitude = 10 + 10 * smoothstep(0.5, 1, x) + 16 * nearPointer;
    const wave = Math.sin(x * 15 - time * 1.1 + offset * 2.1 * apart);
    const y = HEIGHT / 2 + offset * 68 * apart + amplitude * wave;
    path += `${step ? "L" : "M"}${(x * WIDTH).toFixed(1)} ${y.toFixed(1)}`;
  }
  return path;
}

/**
 * The three disciplines as waves that merge into one. The strokes are blended
 * like light, so where all three meet the line turns close to white.
 */
export function WaveField() {
  const container = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let time = 0;
    let last = 0;
    let target: number | null = null;
    let pointer: number | null = null;

    const draw = (now: number) => {
      time += last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      if (target !== null) {
        pointer = pointer === null ? target : pointer + (target - pointer) * 0.08;
      }
      strands.forEach((strand, index) => {
        paths.current[index]?.setAttribute("d", strandPath(strand.offset, time, pointer));
      });
      frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      target = (event.clientX - box.left) / box.width;
    };

    // Only animate while the waves are on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) {
        frame = requestAnimationFrame(draw);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      } else {
        window.removeEventListener("pointermove", onPointerMove);
      }
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div ref={container} aria-hidden className="relative h-40 w-full sm:h-44">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {strands.map((strand, index) => (
          <path
            key={strand.discipline}
            ref={(node) => {
              paths.current[index] = node;
            }}
            d={strandPath(strand.offset, 0, null)}
            stroke={strand.stroke}
            strokeWidth={2.5}
            vectorEffect="non-scaling-stroke"
            className="mix-blend-screen"
          />
        ))}
      </svg>
      <div className="relative mx-auto h-full max-w-7xl px-5 text-sm font-medium text-zinc-300 sm:px-8">
        {strands.map((strand) => (
          <span
            key={strand.discipline}
            className="absolute -translate-x-3 -translate-y-1/2 rounded-full bg-obsidian px-3 py-1"
            style={{ top: `${((HEIGHT / 2 + strand.offset * 68) / HEIGHT) * 100}%` }}
          >
            {strand.label}
          </span>
        ))}
      </div>
    </div>
  );
}
