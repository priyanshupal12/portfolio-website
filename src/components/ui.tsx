import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { profile } from "@/data/profile";

/** Striped, paper-textured box standing in for an image that hasn't been added yet. */
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={`Image placeholder: ${label}`} className={`ph grid place-items-center p-4 text-center ${className}`}>
      <span className="brut-sm rounded-full bg-card px-3 py-1 text-[13px] font-bold">{label}</span>
    </div>
  );
}

/** Portrait photo, or initials on a textured placeholder until profile.photo is set. */
export function Portrait({ className = "", label = true }: { className?: string; label?: boolean }) {
  if (profile.photo) {
    return (
      <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={560} height={700} priority className={`object-cover ${className}`} />
    );
  }
  return (
    <div role="img" aria-label={`${profile.name}: photo coming soon`} className={`ph relative grid place-items-center overflow-hidden ${className}`}>
      <span className="font-display text-[clamp(28px,6vw,96px)] leading-none font-extrabold text-ink/20">{profile.initials}</span>
      {label && <span className="absolute inset-x-0 bottom-4 text-center text-sm font-bold text-muted">Your photo here</span>}
    </div>
  );
}

export function Section({
  id,
  kicker,
  title,
  children,
  className = "",
}: {
  id: string;
  kicker: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={className}>
      <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 md:py-28">
        <p className="font-hand text-[28px] leading-none text-cobalt">{kicker}</p>
        <h2 id={`${id}-h`} className="relative mt-2 inline-block font-display text-[clamp(34px,5.6vw,64px)] leading-[1.02] font-extrabold tracking-tight">
          {title}
          <Squiggle className="absolute -bottom-4 left-0 h-4 w-[min(220px,70%)] text-cobalt" />
        </h2>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <li className="rounded-full border-2 border-ink bg-card px-3 py-0.5 text-[13px] font-bold">{children}</li>;
}

/* ---------- Decorative shapes (hand-made SVG, no image files) ---------- */

type ShapeProps = { className?: string; style?: CSSProperties };

export function Star({ className = "", style }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        d="M50 0c4 22 9 30 14 34s14 8 36 16c-22 4-30 9-34 14s-8 14-16 36c-4-22-9-30-14-34S22 58 0 50c22-4 30-9 34-14S42 22 50 0Z"
        fill="currentColor"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Squiggle({ className = "", style }: ShapeProps) {
  return (
    <svg viewBox="0 0 200 16" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <path d="M2 10c12-10 22-10 32 0s22 10 32 0 22-10 32 0 22 10 32 0 22-10 32 0 22 10 32 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn arrow, pointing down-left by default. */
export function DoodleArrow({ className = "", style }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 90" className={className} style={style} aria-hidden fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M112 8c-10 30-38 52-78 58" />
      <path d="M48 52 30 67l20 10" />
    </svg>
  );
}

/** Circular text badge that slowly rotates around a star. */
export function SpinBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} grid aspect-square place-items-center ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id="badge-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="var(--card)" stroke="var(--ink)" strokeWidth="3" />
        <text fontSize="19" fontWeight="800" letterSpacing="3.2" fill="var(--ink)" style={{ fontFamily: "var(--font-unbounded)" }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <Star className="relative w-[38%] text-cobalt" />
    </div>
  );
}

/* ---------- Icons ---------- */

type IconProps = { className?: string };
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Icon = {
  download: ({ className = "size-4" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
    </svg>
  ),
  arrow: ({ className = "size-4" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <path d="M7 17 17 7m0 0H8m9 0v9" />
    </svg>
  ),
  mail: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  copy: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  ),
  card: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M15 10h3M15 13h3" />
    </svg>
  ),
  calendar: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  ),
  chat: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <path d="M4 19.5 5.3 16A8 8 0 1 1 8 18.7L4 19.5Z" />
    </svg>
  ),
  linkedin: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  github: ({ className = "size-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z" />
    </svg>
  ),
};
