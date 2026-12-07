"use client";

import { Camera, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { ResolvedEventPhoto } from "@/lib/event-photos";
import { Modal } from "./modal";
import { Reveal } from "./reveal";

export function PhotoGallery({ photos }: { photos: ResolvedEventPhoto[] }) {
  const [active, setActive] = useState<ResolvedEventPhoto | null>(null);
  const viewable = photos.filter((photo) => photo.available);

  const step = (direction: 1 | -1) => {
    if (!active) return;
    const index = viewable.indexOf(active) + direction;
    setActive(viewable[(index + viewable.length) % viewable.length]);
  };

  return (
    <>
      {/* Swipeable row on small screens, five across on large ones. */}
      <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {photos.map((photo, index) => (
          <li key={photo.src} className="w-64 shrink-0 snap-start lg:w-auto">
            <Reveal delay={index * 70}>
              <PhotoCard photo={photo} onOpen={() => setActive(photo)} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        onArrow={step}
        label={active?.title ?? "Photo"}
        className="max-w-4xl"
      >
        {active && (
          <figure>
            <div className="relative h-[70dvh] bg-black">
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-5 p-5">
              <div aria-live="polite">
                <p className="font-semibold text-balance">{active.title}</p>
                <p className="mt-1 text-sm text-zinc-400">
                  {active.role}, {active.location}
                </p>
              </div>
              {viewable.length > 1 && (
                <div className="flex shrink-0 gap-2">
                  <StepButton label="Previous photo" onClick={() => step(-1)}>
                    <ChevronLeft className="size-5" aria-hidden />
                  </StepButton>
                  <StepButton label="Next photo" onClick={() => step(1)}>
                    <ChevronRight className="size-5" aria-hidden />
                  </StepButton>
                </div>
              )}
            </figcaption>
          </figure>
        )}
      </Modal>
    </>
  );
}

function StepButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
    >
      {children}
    </button>
  );
}

function PhotoCard({
  photo,
  onOpen,
}: {
  photo: ResolvedEventPhoto;
  onOpen: () => void;
}) {
  return (
    <div className="group relative">
      <div className="relative aspect-3/4 overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
        {photo.available ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 240px, 256px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-sm text-zinc-400">
            <Camera className="size-6" aria-hidden />
            Photo coming soon
          </div>
        )}
        <p className="absolute bottom-3 left-3 mr-3 flex items-start gap-1.5 rounded-lg bg-zinc-950/80 px-2.5 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md">
          <MapPin className="mt-px size-3.5 shrink-0 text-emerald-400" aria-hidden />
          {photo.location}
        </p>
      </div>
      <p className="mt-4 text-sm font-medium text-emerald-400">{photo.role}</p>
      <h4 className="mt-1 font-semibold text-pretty">
        {photo.available ? (
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-cyan-400"
          >
            {photo.title}
          </button>
        ) : (
          photo.title
        )}
      </h4>
    </div>
  );
}
