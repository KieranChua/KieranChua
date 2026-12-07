"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import type { Discipline } from "@/data/portfolio";
import { disciplineStyles } from "@/lib/disciplines";

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - box.left}px`);
  card.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export function SpotlightCard({
  discipline,
  className = "",
  children,
}: {
  discipline?: Discipline;
  className?: string;
  children: ReactNode;
}) {
  const spot = discipline ? disciplineStyles[discipline].glow : "212 212 216";
  return (
    <div
      onPointerMove={trackPointer}
      className={`spotlight ${className}`}
      style={{ "--spot": spot } as CSSProperties}
    >
      {children}
    </div>
  );
}
