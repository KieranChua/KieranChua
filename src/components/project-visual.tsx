import { Mail } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { asset } from "@/lib/asset";

/** Fills its parent, which must be positioned and have a height. */
export function ProjectVisual({
  visual,
  sizes,
}: {
  visual: Project["visual"];
  sizes: string;
}) {
  switch (visual.kind) {
    case "image":
      return (
        <Image
          src={asset(visual.src)}
          alt={visual.alt}
          fill
          sizes={sizes}
          className="object-cover object-left-top"
        />
      );
    case "price":
      return <PriceIllustration />;
    case "telemetry":
      return <TelemetryIllustration />;
  }
}

/** A rival's price steps down, and the drop sets off a coupon email. */
function PriceIllustration() {
  return (
    <div aria-hidden className="absolute inset-0 bg-zinc-900/60">
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 size-full"
      >
        {[60, 105, 150].map((y) => (
          <path key={y} d={`M0 ${y}H400`} stroke="white" strokeOpacity="0.06" />
        ))}
        <path d="M0 92H400" stroke="#a1a1aa" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M0 62H90V72H168V146H400" stroke="#34d399" strokeWidth="2.5" />
        <circle cx="168" cy="146" r="6" fill="#34d399" />
        <text x="32" y="50" fill="#6ee7b7" fontSize="12" fontWeight="500">
          Competitor
        </text>
        <text x="300" y="82" fill="#d4d4d8" fontSize="12" fontWeight="500">
          Your price
        </text>
      </svg>
      <div className="absolute right-5 bottom-5 flex items-center gap-2.5 rounded-lg border border-emerald-400/40 bg-zinc-950 px-3.5 py-2.5 text-sm font-medium">
        <Mail className="size-4 text-emerald-400" />
        Coupon email sent
      </div>
    </div>
  );
}

/** A simplified in-game overlay: a round timeline above two status bars. */
function TelemetryIllustration() {
  const rounds = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1];
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col justify-between bg-zinc-900/60 p-6"
    >
      <div className="mx-auto flex items-center gap-1.5">
        {rounds.map((won, index) => (
          <span
            key={index}
            className={`h-5 w-3 rounded-sm sm:w-4 ${won ? "bg-cyan-400" : "bg-zinc-700"}`}
          />
        ))}
      </div>
      <svg
        viewBox="0 0 80 80"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        className="mx-auto size-16"
      >
        <path d="M40 8v20M40 52v20M8 40h20M52 40h20" />
        <circle cx="40" cy="40" r="1.5" fill="#22d3ee" />
      </svg>
      <div className="flex items-end justify-between gap-6 text-sm font-medium text-zinc-300">
        <div className="w-2/5">
          Health
          <div className="mt-2 h-2 rounded-full bg-zinc-700">
            <div className="h-full w-4/5 rounded-full bg-cyan-400" />
          </div>
        </div>
        <div className="w-2/5">
          Armour
          <div className="mt-2 h-2 rounded-full bg-zinc-700">
            <div className="h-full w-1/2 rounded-full bg-zinc-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
