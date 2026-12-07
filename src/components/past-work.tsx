import type { ResolvedEventPhoto } from "@/lib/event-photos";
import { PhotoGallery } from "./photo-gallery";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { VideoGallery } from "./video-gallery";

function SubHeading({
  number,
  title,
  intro,
}: {
  number: string;
  title: string;
  intro: string;
}) {
  return (
    <Reveal className="mb-7 flex gap-4 border-t border-white/10 pt-6 sm:gap-6">
      <span className="text-xl font-semibold text-zinc-400 tabular-nums sm:text-2xl">
        {number}
      </span>
      <div>
        <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
        <p className="mt-1.5 text-pretty text-zinc-400">{intro}</p>
      </div>
    </Reveal>
  );
}

export function PastWork({ photos }: { photos: ResolvedEventPhoto[] }) {
  return (
    <section id="past-work" className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
      <SectionHeading
        title="Past work"
        intro="Videos I worked on, and the event floors where I met customers face to face."
      />
      <SubHeading
        number="01"
        title="Video Production & AI Demos"
        intro="A promo, a product launch and a tutorial. Select one to watch it here."
      />
      <VideoGallery />
      <div className="mt-20">
        <SubHeading
          number="02"
          title="Promoter & Freelance Event Work"
          intro="Sampling, roadshows, exhibitions and event crew around the Klang Valley."
        />
        <PhotoGallery photos={photos} />
      </div>
    </section>
  );
}
