import { experience } from "@/data/portfolio";
import { disciplineStyles } from "@/lib/disciplines";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
      <SectionHeading
        title="Experience & credentials"
        intro="Running an agency, backed by formal training in marketing and business."
      />
      <ul>
        {experience.map((item) => {
          const styles = disciplineStyles[item.discipline];
          return (
            <li key={item.title}>
              <Reveal className="grid gap-x-10 gap-y-3 border-t border-white/10 py-8 sm:py-10 md:grid-cols-12">
                <p className={`text-lg font-semibold md:col-span-3 ${styles.text}`}>
                  {item.marker}
                </p>
                <div className="md:col-span-5">
                  <h3 className="text-xl font-semibold text-balance sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-zinc-400">{item.organisation}</p>
                  <p className="mt-4 text-pretty text-zinc-300">{item.description}</p>
                </div>
                <ul className="space-y-2 text-zinc-300 max-md:mt-2 md:col-span-4">
                  {item.topics.map((topic) => (
                    <li key={topic} className="flex gap-3">
                      <span
                        aria-hidden
                        className={`mt-2.5 size-1.5 shrink-0 rounded-full ${styles.dot}`}
                      />
                      {topic}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
