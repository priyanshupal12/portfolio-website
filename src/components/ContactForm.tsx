"use client";

import { useState, type FormEvent } from "react";
import { connect, profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field =
  "mt-1.5 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:shadow-[3px_3px_0_var(--ink)] focus:outline-none";

/**
 * Message form for recruiters. With a Web3Forms key in profile.ts the message is delivered
 * straight to Priyanshu's inbox; without one, it opens the visitor's email app, pre-filled.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Opportunity for ${profile.firstName}${company ? ` at ${company}` : ""}`;

    if (!connect.web3formsKey) {
      const body = `${message}\n\n${name}${company ? `, ${company}` : ""}\n${email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: connect.web3formsKey, subject, name, company, email, message, from_name: "Portfolio" }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!json.success) throw new Error("not sent");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="brut grid min-h-[360px] place-items-center rounded-[28px] bg-card p-8 text-center" role="status">
        <div>
          <p className="font-hand text-4xl text-cobalt">Thank you!</p>
          <p className="mt-2 text-lg font-bold">Your message is in my inbox.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="brut rotate-1 rounded-[28px] bg-card p-6 sm:p-8">
      <p className="font-display text-xl font-extrabold">Send a quick message</p>
      <p className="mt-1 text-[15px] text-ink/75">Tell me about the role and I&apos;ll get back to you.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-bold">
          Your name
          <input name="name" required autoComplete="name" className={field} placeholder="Ananya Sharma" />
        </label>
        <label className="text-sm font-bold">
          Company
          <input name="company" autoComplete="organization" className={field} placeholder="Acme Technologies" />
        </label>
        <label className="text-sm font-bold sm:col-span-2">
          Work email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="ananya@acme.com" />
        </label>
        <label className="text-sm font-bold sm:col-span-2">
          Message
          <textarea
            name="message"
            required
            rows={4}
            className={`${field} resize-y`}
            placeholder="Hi Priyanshu, we're hiring a full stack engineer for…"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="brut-sm press mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 font-extrabold text-paper disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : connect.web3formsKey ? "Send message" : "Write email"}
      </button>
      <p className="mt-3 min-h-5 text-center text-sm text-muted" aria-live="polite">
        {status === "mailto" && `Your email app should open with this message. If it didn't, write to ${profile.email}.`}
        {status === "error" && `That didn't go through. Please email ${profile.email} instead.`}
      </p>
    </form>
  );
}
