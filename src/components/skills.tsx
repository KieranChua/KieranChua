import { Bot, Megaphone, PenTool } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { disciplineStyles } from "@/lib/disciplines";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";

const icons = { marketing: Megaphone, ai: Bot, web: PenTool };

// Take one skill from each group in turn so the colours mix in the marquee.
const longest = Math.max(...skillGroups.map((group) => group.skills.length));
const marqueeSkills = Array.from({ length: longest }, (_, index) =>
  skillGroups.flatMap((group) =>
    group.skills[index]
      ? [{ name: group.skills[index], discipline: group.discipline }]
      : [],
  ),
).flat();

export function Skills() {
  return (
    <section id="skills" className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Skills & toolkit"
          intro="What I use to plan the work, build it and get it seen."
        />
      </div>

      {/* Decorative: the same skills are listed in the cards below. */}
      <div
        aria-hidden
        className="marquee-mask group overflow-hidden border-y border-white/10 py-5"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {marqueeSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-3 pr-10 text-lg font-medium whitespace-nowrap text-zinc-200"
                >
                  <span
                    className={`size-2 rounded-full ${disciplineStyles[skill.discipline].dot}`}
                  />
                  {skill.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-4 px-5 sm:px-8 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.discipline];
          return (
            <Reveal key={group.title} delay={index * 90}>
              <SpotlightCard
                discipline={group.discipline}
                className="h-full rounded-2xl p-6 sm:p-7"
              >
                <h3 className="flex items-center gap-3 text-xl font-semibold">
                  <Icon
                    className={`size-5 ${disciplineStyles[group.discipline].text}`}
                    aria-hidden
                  />
                  {group.title}
                </h3>
                <ul className="mt-5 divide-y divide-white/8 text-zinc-300">
                  {group.skills.map((skill) => (
                    <li key={skill} className="py-2.5">
                      {skill}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
