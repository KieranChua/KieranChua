"use client";

import { CircleCheck, MailOpen } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactEndpoint, contactTopics, profile } from "@/data/portfolio";

type Status =
  | { kind: "idle" | "sending" | "sent" }
  /** No contactEndpoint is set, so the message was handed to the visitor's email app. */
  | { kind: "draft"; mailto: string }
  | { kind: "error"; mailto: string };

const fieldClass =
  "mt-2 block w-full rounded-lg border border-white/15 bg-zinc-950/60 px-4 py-3 text-base text-zinc-100 transition-colors hover:border-white/30 focus-visible:border-cyan-400 focus-visible:outline-offset-0";

function buildMailto(data: Record<string, string>) {
  const subject = `${data.topic}: message from ${data.name}`;
  const body = `${data.message}\n\n${data.name}\n${data.email}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function send(data: Record<string, string>): Promise<boolean> {
  try {
    const response = await fetch(contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const confirmation = useRef<HTMLDivElement>(null);
  const finished = status.kind === "sent" || status.kind === "draft";

  useEffect(() => {
    if (finished) confirmation.current?.focus();
  }, [finished]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      data[key] = String(value);
    });
    const mailto = buildMailto(data);

    if (!contactEndpoint) {
      setStatus({ kind: "draft", mailto });
      window.location.assign(mailto);
      return;
    }

    setStatus({ kind: "sending" });
    setStatus((await send(data)) ? { kind: "sent" } : { kind: "error", mailto });
  }

  if (finished) {
    const sent = status.kind === "sent";
    const Icon = sent ? CircleCheck : MailOpen;
    return (
      <motion.div
        ref={confirmation}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex h-full min-h-80 flex-col items-start justify-center focus:outline-none"
      >
        <Icon className="size-10 text-emerald-400" aria-hidden />
        <h3 className="mt-5 text-2xl font-semibold">
          {sent ? "Message sent" : "Your draft is ready"}
        </h3>
        <p className="mt-2 max-w-sm text-pretty text-zinc-400">
          {sent
            ? "Thanks for writing. I'll reply to the email address you gave."
            : `Press send in your email app to finish. If nothing opened, open the draft again or write to ${profile.email}.`}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {status.kind === "draft" && (
            <a
              href={status.mailto}
              className="inline-flex min-h-12 items-center rounded-full bg-zinc-100 px-6 font-semibold text-zinc-950 hover:bg-white"
            >
              Open draft again
            </a>
          )}
          <button
            type="button"
            onClick={() => setStatus({ kind: "idle" })}
            className="min-h-12 rounded-full border border-white/20 px-6 font-semibold transition-colors hover:border-white/45 hover:bg-white/5"
          >
            Write another message
          </button>
        </div>
      </motion.div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-sm font-medium text-zinc-300">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          Name
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={fieldClass}
          />
        </label>
        <label className="block">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={fieldClass}
          />
        </label>
      </div>
      <label className="block">
        What is it about?
        <select name="topic" className={fieldClass}>
          {contactTopics.map((topic) => (
            <option key={topic} className="bg-zinc-900">
              {topic}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        Message
        <textarea
          name="message"
          required
          maxLength={5000}
          rows={6}
          className={`${fieldClass} resize-y`}
        />
      </label>
      {/* Formspree's spam trap: hidden from people and assistive tech. */}
      <div aria-hidden className="hidden">
        <label>
          Leave this empty
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={sending}
        className="min-h-12 w-full rounded-full bg-zinc-100 px-6 text-base font-semibold text-zinc-950 transition-colors hover:bg-white disabled:opacity-60"
      >
        {sending ? "Sending…" : contactEndpoint ? "Send message" : "Open email draft"}
      </button>
      <p role="alert" className="text-pretty text-rose-300 empty:hidden">
        {status.kind === "error" && (
          <>
            The message didn&apos;t send. Try again, or{" "}
            <a href={status.mailto} className="underline underline-offset-4">
              send it from your email app
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
