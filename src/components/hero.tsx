import { ArrowUpRight, Award, GraduationCap, Rocket, Workflow } from "lucide-react";
import { links, profile, quickMetrics } from "@/data/portfolio";
import { CopyEmail } from "./copy-email";
import { LinkedInIcon } from "./linkedin-icon";
import { SpotlightCard } from "./spotlight-card";
import { WaveField } from "./wave-field";

const metricIcons = {
  venture: Rocket,
  credential: Award,
  education: GraduationCap,
  focus: Workflow,
};

const quickLink =
  "inline-flex min-h-11 items-center gap-2 text-zinc-300 transition-colors hover:text-white";

export function Hero() {
  const words = profile.headline.split(" ");

  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip pt-10 sm:pt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex animate-rise flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-lg font-medium">{profile.name}</p>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-sm font-medium text-emerald-300">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.status}
          </p>
        </div>

        <h1
          id="hero-title"
          className="mt-6 max-w-5xl text-[clamp(2.25rem,6vw,4.75rem)] leading-[1.04] font-bold tracking-[-0.03em] text-balance font-stretch-expanded"
        >
          {words.map((word, index) => (
            <span key={index}>
              <span
                className="inline-block animate-rise"
                style={{ animationDelay: `${80 + index * 60}ms` }}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className="mt-6 animate-rise [animation-delay:520ms]">
          <p className="max-w-3xl text-lg text-balance text-zinc-400 sm:text-xl">
            {/* Non-breaking hyphens keep "data-backed" on one line. */}
            {profile.valueProp.replaceAll("-", "‑")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center rounded-full bg-zinc-100 px-6 font-semibold text-zinc-950 transition-colors hover:bg-white"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-6 font-semibold transition-colors hover:border-white/45 hover:bg-white/5"
              >
                Get in Touch
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 text-sm">
              <a href={links.agency} target="_blank" rel="noopener" className={quickLink}>
                iunami.com
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener" className={quickLink}>
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
              <CopyEmail className={quickLink} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <WaveField />
      </div>

      <dl className="mx-auto mt-4 grid max-w-7xl grid-cols-2 gap-3 px-5 sm:px-8 lg:grid-cols-4">
        {quickMetrics.map((metric) => {
          const Icon = metricIcons[metric.icon];
          return (
            <SpotlightCard key={metric.label} className="rounded-xl p-4 sm:p-5">
              <dt className="flex items-center gap-2 text-sm text-zinc-400">
                <Icon className="size-4 shrink-0" aria-hidden />
                {metric.label}
              </dt>
              <dd className="mt-2 text-base font-semibold text-balance sm:text-lg">
                {metric.value}
              </dd>
            </SpotlightCard>
          );
        })}
      </dl>
    </section>
  );
}
