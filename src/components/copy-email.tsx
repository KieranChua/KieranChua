"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-HTTPS pages have no clipboard API.
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

export function CopyEmail({
  showAddress = false,
  className = "",
}: {
  showAddress?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  const label = {
    idle: "Copy email",
    copied: "Email copied",
    failed: showAddress ? "Select the address to copy it" : profile.email,
  }[status];

  return (
    <button
      type="button"
      onClick={async (event) => {
        const button = event.currentTarget;
        setStatus((await copyText(profile.email)) ? "copied" : "failed");
        button.focus({ preventScroll: true });
      }}
      className={className}
    >
      {showAddress && <span className="text-lg font-semibold">{profile.email}</span>}
      <span className="inline-flex items-center gap-2 text-sm">
        {status === "copied" ? (
          <Check className="size-4 text-emerald-400" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
        <span aria-live="polite">{label}</span>
      </span>
    </button>
  );
}
