import { Contact, Footer } from "@/components/contact";
import { ExperienceSection } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { PastWork } from "@/components/past-work";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { getEventPhotos } from "@/lib/event-photos";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-zinc-100 px-4 py-2 font-medium text-zinc-950 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div aria-hidden className="ambient-grid pointer-events-none fixed inset-0 -z-10" />
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <PastWork photos={getEventPhotos()} />
        <ExperienceSection />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
