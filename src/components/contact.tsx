import { ArrowUpRight } from "lucide-react";
import { links, profile } from "@/data/portfolio";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./reveal";

const directLinks = [
  { label: "iunami", detail: "My agency", href: links.agency },
  { label: "Untitled Salons", detail: "Client site", href: links.client },
  { label: "LinkedIn", detail: "Profile", href: links.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <Reveal className="grid overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/55 backdrop-blur-md lg:grid-cols-2">
        <div className="flex flex-col p-6 sm:p-10 lg:border-r lg:border-white/10">
          <h2 className="text-3xl font-semibold tracking-tight text-balance font-stretch-expanded sm:text-5xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-md text-lg text-pretty text-zinc-400">
            I&apos;m looking for a Q1 2027 internship, and I take on client projects
            through iunami. Tell me what you have in mind.
          </p>
          <CopyEmail
            showAddress
            className="mt-8 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 rounded-xl border border-white/15 bg-zinc-950/60 px-5 py-4 text-left transition-colors hover:border-white/35"
          />
          <ul className="mt-auto pt-10">
            {directLinks.map((link) => (
              <li key={link.label} className="border-t border-white/10">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="font-medium">{link.label}</span>
                  <span className="flex items-center gap-2 text-sm text-zinc-400 transition-colors group-hover:text-white">
                    {link.detail}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-white/10 p-6 sm:p-10 lg:border-t-0">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 text-sm text-zinc-400 sm:px-8">
        <p>{profile.name}</p>
        <a href="#main" className="py-2 transition-colors hover:text-white">
          Back to top
        </a>
      </div>
    </footer>
  );
}
