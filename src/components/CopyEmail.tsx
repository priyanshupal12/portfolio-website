"use client";

import { useState } from "react";
import { Icon } from "./ui";

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <Icon.copy />
      <span aria-live="polite">
        {state === "copied" ? "Email copied!" : state === "failed" ? "Couldn't copy, select it above" : "Copy email"}
      </span>
    </button>
  );
}
