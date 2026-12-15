/**
 * Hand-drawn tech "laptop stickers", each tied to something Priyanshu actually works with.
 * Plain SVG in the site's palette, so they match the neo-brutalist style and need no image files.
 */
import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };
const line = { stroke: "var(--ink)", strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** S3 bucket: "from the S3 bucket to the button". */
export function BucketSticker({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path d="M22 32Q50 -6 78 32" fill="none" {...line} strokeWidth={4} />
      <path d="M16 32h68l-8 54q-26 10-52 0Z" fill="var(--peach)" {...line} />
      <ellipse cx="50" cy="32" rx="34" ry="9" fill="var(--sky)" {...line} />
      <path d="M22 50q28 7 56 0" fill="none" {...line} strokeWidth={2} opacity=".5" />
      <text x="50" y="76" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--ink)" style={{ fontFamily: "var(--font-unbounded)" }}>
        S3
      </text>
    </svg>
  );
}

/** Database cylinder for MongoDB / MySQL. */
export function DatabaseSticker({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path d="M20 22v56c0 6 13 12 30 12s30-6 30-12V22" fill="var(--sky)" {...line} />
      <path d="M20 41c0 6 13 12 30 12s30-6 30-12M20 60c0 6 13 12 30 12s30-6 30-12" fill="none" {...line} />
      <ellipse cx="50" cy="22" rx="30" ry="11" fill="var(--card)" {...line} />
      <circle cx="68" cy="47" r="3" fill="var(--cobalt)" />
      <circle cx="68" cy="66" r="3" fill="var(--cobalt)" />
    </svg>
  );
}

/** AWS Lambda λ in a hexagon. */
export function LambdaSticker({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path d="M50 5l40 23v44L50 95 10 72V28Z" fill="var(--cobalt)" {...line} />
      <path d="M36 27h9l22 46M51 50 36 73" fill="none" stroke="var(--on-cobalt)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A cursor clicking a "hire me" button. */
export function CursorSticker({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 130 106" className={className} style={style} aria-hidden>
      <rect x="6" y="18" width="92" height="38" rx="19" fill="var(--ink)" />
      <rect x="4" y="14" width="92" height="38" rx="19" fill="var(--card)" {...line} />
      <text x="50" y="39" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)" style={{ fontFamily: "var(--font-unbounded)" }}>
        hire me
      </text>
      <path d="M90 46v44l10-10 8 18 9-4-8-18h14Z" fill="var(--peach)" {...line} />
      <path d="M104 40l6-6M112 50h8" fill="none" {...line} stroke="var(--cobalt)" />
    </svg>
  );
}

/** Curly braces. */
export function BracesSticker({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <rect x="8" y="12" width="84" height="76" rx="22" fill="var(--peach)" {...line} />
      <path
        d="M40 28c-8 0-10 4-10 10v6c0 4-2 6-7 6 5 0 7 2 7 6v6c0 6 2 10 10 10M60 28c8 0 10 4 10 10v6c0 4 2 6 7 6-5 0-7 2-7 6v6c0 6-2 10-10 10"
        fill="none"
        {...line}
        strokeWidth={5}
      />
    </svg>
  );
}

/** Git branch with a merge, for the "ships through pull requests" side of the job. */
export function BranchSticker({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <circle cx="50" cy="50" r="44" fill="var(--sky)" {...line} />
      <path d="M38 26v48M38 58c0-12 24-8 24-22" fill="none" {...line} strokeWidth={5} />
      <circle cx="38" cy="26" r="7" fill="var(--card)" {...line} />
      <circle cx="38" cy="74" r="7" fill="var(--card)" {...line} />
      <circle cx="62" cy="34" r="7" fill="var(--cobalt)" {...line} />
    </svg>
  );
}

/** Mumbai local train. Andheri, Vasai Virar and Palghar all sit on the Western line. */
export function TrainSticker({ className = "", style }: P) {
  const windows = [70, 108, 196, 234];
  return (
    <svg viewBox="0 0 400 150" className={className} style={style} aria-hidden>
      {/* track */}
      <path d="M0 132h400" {...line} />
      {[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x) => (
        <path key={x} d={`M${x} 132v10`} {...line} strokeWidth={2} />
      ))}
      {/* pantograph */}
      <path d="M150 26l20-18 20 18M162 8h16" fill="none" {...line} />
      {/* body */}
      <path d="M14 30h330c26 0 44 22 44 52v24c0 8-6 14-14 14H14Z" fill="var(--sky)" {...line} />
      <path d="M14 98h374" fill="none" stroke="var(--cobalt)" strokeWidth="9" />
      <path d="M14 30h330c26 0 44 22 44 52v24c0 8-6 14-14 14H14Z" fill="none" {...line} />
      {/* windows */}
      {windows.map((x) => (
        <rect key={x} x={x} y="46" width="28" height="26" rx="6" fill="var(--card)" {...line} />
      ))}
      {/* doors */}
      {[24, 144, 274].map((x) => (
        <g key={x}>
          <rect x={x} y="40" width="38" height="80" rx="4" fill="var(--peach)" {...line} />
          <path d={`M${x + 19} 40v80`} {...line} strokeWidth={2} />
        </g>
      ))}
      {/* front window + destination board */}
      <path d="M326 44h18c16 0 28 12 32 30h-50Z" fill="var(--card)" {...line} />
      <rect x="200" y="6" width="186" height="18" rx="4" fill="var(--ink)" />
      <text x="293" y="19" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffd27a" letterSpacing="0.6" style={{ fontFamily: "var(--font-unbounded)" }}>
        NEXT STOP: YOUR TEAM
      </text>
      <path d="M293 24v6" {...line} />
      {/* headlight */}
      <circle cx="372" cy="96" r="6" fill="#ffd27a" {...line} />
      {/* wheels */}
      {[60, 110, 290, 340].map((x) => (
        <circle key={x} cx={x} cy="124" r="10" fill="var(--ink)" />
      ))}
    </svg>
  );
}
