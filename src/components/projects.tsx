"use client";

import { ArrowUpRight, Check, Maximize2 } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { disciplineStyles } from "@/lib/disciplines";
import { Modal } from "./modal";
import { ProjectVisual } from "./project-visual";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";

// Wide and narrow cards alternate: 7+5 columns, then 5+7.
const isWide = (index: number) => index % 4 === 0 || index % 4 === 3;

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
      <SectionHeading
        title="Featured projects"
        intro="A venture, a client site, and two systems I built. Open any of them for the full story."
      />
      <ul className="grid gap-4 lg:grid-cols-12">
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={isWide(index) ? "lg:col-span-7" : "lg:col-span-5"}
          >
            <Reveal delay={(index % 2) * 90} className="h-full">
              <ProjectCard project={project} onOpen={() => setActive(project)} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        label={active ? `${active.title} case study` : "Case study"}
        className="max-w-3xl"
      >
        {active && <CaseStudy project={active} />}
      </Modal>
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <SpotlightCard
      discipline={project.discipline}
      className="group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative h-56 overflow-hidden border-b border-white/10 sm:h-72">
        <ProjectVisual visual={project.visual} sizes="(min-width: 1024px) 720px, 100vw" />
      </div>
      <div className="flex grow flex-col p-5 sm:p-7">
        <p className={`text-sm font-medium ${disciplineStyles[project.discipline].text}`}>
          {project.role}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-balance sm:text-2xl">
          {/* The button covers the whole card, so a click anywhere opens it. */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-cyan-400"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 text-zinc-400">{project.subtitle}</p>
        <p
          aria-hidden
          className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-zinc-300 transition-colors group-hover:text-white"
        >
          <Maximize2 className="size-4" />
          Open case study
        </p>
      </div>
    </SpotlightCard>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const styles = disciplineStyles[project.discipline];
  return (
    <article>
      <div className="relative h-48 overflow-hidden border-b border-white/10 sm:h-72">
        <ProjectVisual visual={project.visual} sizes="(min-width: 768px) 768px, 100vw" />
      </div>
      <div className="p-5 sm:p-9">
        <p className={`text-sm font-medium ${styles.text}`}>{project.role}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance font-stretch-expanded sm:text-3xl">
          {project.title}
        </h2>
        <p className="mt-4 text-pretty text-zinc-300">{project.summary}</p>

        <dl className="mt-7 grid gap-x-6 gap-y-4 border-y border-white/10 py-5 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-sm text-zinc-400">{metric.label}</dt>
              <dd className="mt-1 font-semibold">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-7 font-semibold">Execution highlights</h3>
        <ul className="mt-3 space-y-2.5 text-zinc-300">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <Check className={`mt-1 size-4 shrink-0 ${styles.text}`} aria-hidden />
              {highlight}
            </li>
          ))}
        </ul>

        <h3 className="mt-7 font-semibold">Tools and skills</h3>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm text-zinc-300">
          {project.stack.map((item) => (
            <li key={item} className="rounded-md bg-white/8 px-2.5 py-1">
              {item}
            </li>
          ))}
        </ul>

        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-100 px-6 font-semibold text-zinc-950 transition-colors hover:bg-white"
          >
            {project.link.label}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
