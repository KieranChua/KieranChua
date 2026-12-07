"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { videos, type Video } from "@/data/portfolio";
import { Modal } from "./modal";
import { Reveal } from "./reveal";

export function VideoGallery() {
  const [active, setActive] = useState<Video | null>(null);

  return (
    <>
      <ul className="grid gap-x-5 gap-y-9 md:grid-cols-3">
        {videos.map((video, index) => (
          <li key={video.youtubeId}>
            <Reveal delay={index * 90}>
              <div className="group relative">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                  <Image
                    src={`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover brightness-[0.82] transition duration-500 group-hover:scale-[1.03] group-hover:brightness-100"
                  />
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full border border-white/25 bg-zinc-950/75 backdrop-blur-md transition-colors group-hover:bg-zinc-950"
                  >
                    <Play className="ml-1 size-6 fill-current" />
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-cyan-400">{video.category}</p>
                <h4 className="mt-1 text-lg font-semibold text-balance">
                  <button
                    type="button"
                    onClick={() => setActive(video)}
                    aria-haspopup="dialog"
                    aria-label={`Play video: ${video.title}`}
                    className="text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-cyan-400"
                  >
                    {video.title}
                  </button>
                </h4>
                <p className="mt-1.5 text-pretty text-zinc-400">{video.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        label={active?.title ?? "Video"}
        className="max-w-5xl"
      >
        {active && (
          <>
            <div className="flex min-h-17 items-center py-3 pr-18 pl-5">
              <h2 className="font-semibold text-balance">{active.title}</h2>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`}
              title={active.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block aspect-video w-full bg-black"
            />
          </>
        )}
      </Modal>
    </>
  );
}
