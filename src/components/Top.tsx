import { profile } from "@/data/profile";
import { CursorSticker, BucketSticker, LambdaSticker } from "./Stickers";
import { DoodleArrow, Icon, Portrait, SpinBadge, Star } from "./ui";

const links = [
  { href: "#system", label: "System" },
  { href: "#reach", label: "Impact" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1180px] items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="mr-auto flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <Star className="size-6 text-cobalt" />
          {profile.firstName.toLowerCase()}
        </a>
        <ul className="hidden gap-7 text-[15px] font-bold md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="decoration-cobalt decoration-[3px] underline-offset-[6px] hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#connect" className="brut-sm press inline-flex min-h-11 items-center rounded-full bg-cobalt px-5 text-[15px] font-extrabold text-on-cobalt">
          Let&apos;s connect
        </a>
      </nav>
    </header>
  );
}

export function Hero() {
  const quick = [
    { label: "Email", href: `mailto:${profile.email}`, icon: <Icon.mail /> },
    { label: "LinkedIn", href: profile.linkedin, icon: <Icon.linkedin /> },
    { label: "GitHub", href: profile.github, icon: <Icon.github /> },
  ];
  return (
    <section id="top" className="dots relative overflow-hidden">
      <BucketSticker
        className="bob pointer-events-none absolute top-6 -right-6 hidden w-36 sm:block md:top-10 md:right-6 md:w-44 lg:right-[max(24px,calc(50vw-620px))]"
        style={{ ["--r" as string]: "10deg" }}
      />
      <div className="relative mx-auto max-w-[1180px] px-5 pt-10 pb-20 sm:px-8 md:pt-14 md:pb-24">
        <p className="brut-sm inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm font-extrabold">
          <span className="size-2.5 rounded-full border border-ink bg-emerald-400" aria-hidden />
          {profile.status}
        </p>

        <h1 className="mt-8 font-display text-[clamp(50px,11.2vw,138px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          <span className="flex flex-wrap items-center gap-x-[0.15em]">
            {profile.firstName}
            <Star className="spin-slow inline-block w-[0.62em] text-cobalt" />
          </span>
          <span className="mt-[0.06em] flex flex-wrap items-center gap-x-[0.18em]">
            <span className="brut relative inline-block h-[0.8em] w-[1.55em] overflow-hidden rounded-full bg-sky align-middle">
              <Portrait label={false} className="size-full" />
            </span>
            {profile.name.split(" ").slice(1).join(" ")}
            <span className="font-hand text-[0.24em] leading-none font-bold tracking-normal text-cobalt">
              ← that&apos;s me!
            </span>
          </span>
        </h1>

        <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="relative">
            <p className="font-display text-[clamp(20px,2.4vw,28px)] leading-tight font-semibold">{profile.role}</p>
            <p className="mt-3 max-w-[46ch] text-[17px] text-ink/80">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#connect" className="brut press inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 font-extrabold text-paper">
                Let&apos;s connect <Icon.arrow />
              </a>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="brut press inline-flex min-h-13 items-center gap-2 rounded-full bg-card px-7 font-extrabold"
              >
                <Icon.download /> Download resume
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Reach me on">
              {quick.map((q) => (
                <li key={q.label}>
                  <a
                    href={q.href}
                    target={q.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={q.label}
                    title={q.label}
                    className="brut-sm press grid size-12 place-items-center rounded-full bg-card"
                  >
                    {q.icon}
                  </a>
                </li>
              ))}
            </ul>
            <div aria-hidden className="pointer-events-none absolute top-[118px] left-[440px] hidden w-40 text-cobalt lg:block">
              <p className="ml-14 -rotate-6 font-hand text-[26px] leading-none font-bold">say hi!</p>
              <DoodleArrow className="mt-1 w-24 rotate-[8deg]" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] pt-4 md:mx-0 md:justify-self-end">
            <CodeCard />
            <LambdaSticker className="bob absolute -top-6 -left-6 w-16 sm:-left-10 sm:w-20" style={{ ["--r" as string]: "-10deg" }} />
            <CursorSticker className="bob absolute -right-2 -bottom-12 w-32 sm:-right-8 sm:w-36" style={{ ["--r" as string]: "6deg" }} />
            <SpinBadge
              text="OPEN TO WORK • FULL STACK • OPEN TO WORK • FULL STACK • "
              className="absolute -top-12 -right-3 w-24 rotate-12 sm:-right-10 sm:w-28"
            />
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  );
}

/** Editor-window card: Priyanshu's key facts written as a TypeScript object. */
function CodeCard() {
  const k = "text-ink";
  const str = "text-cobalt";
  const pun = "text-muted";
  const rows: [string, React.ReactNode][] = [
    ["role", <span key="r" className={str}>&quot;Full Stack Engineer&quot;</span>],
    ["basedIn", <span key="b" className={str}>&quot;{profile.location}&quot;</span>],
    ["buildingNow", <span key="n" className={str}>&quot;{profile.currently.label}&quot;</span>],
    ["usedOn", <span key="u" className={str}>&quot;6 continents&quot;</span>],
    [
      "stack",
      <span key="s">
        <span className={pun}>[</span>
        {["Next.js", "TypeScript", "Node.js", "AWS"].map((t, i, a) => (
          <span key={t}>
            <span className={str}>&quot;{t}&quot;</span>
            {i < a.length - 1 && <span className={pun}>,{i === 1 ? "\n          " : " "}</span>}
          </span>
        ))}
        <span className={pun}>]</span>
      </span>,
    ],
    ["openToWork", <span key="o" className="font-bold text-emerald-600 dark:text-emerald-400">true</span>],
  ];
  return (
    <figure className="brut -rotate-2 overflow-hidden rounded-[22px] bg-card">
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-peach px-4 py-2.5">
        <span className="size-3 rounded-full border-2 border-ink bg-card" />
        <span className="size-3 rounded-full border-2 border-ink bg-card" />
        <span className="size-3 rounded-full border-2 border-ink bg-card" />
        <figcaption className="ml-3 rounded-md border-2 border-ink bg-card px-2 font-mono text-xs font-bold">priyanshu.ts</figcaption>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.9] sm:text-[14px]">
        <code>
          <span className="text-cobalt">const</span> <span className={k}>priyanshu</span> <span className={pun}>= {"{"}</span>
          {"\n"}
          {rows.map(([key, val]) => (
            <span key={key}>
              {"  "}
              <span className={k}>{key}</span>
              <span className={pun}>: </span>
              {val}
              <span className={pun}>,</span>
              {"\n"}
            </span>
          ))}
          <span className={pun}>{"};"}</span>
        </code>
      </pre>
    </figure>
  );
}

const ticker = ["Full stack engineer", "Next.js", "TypeScript", "Node.js", "AWS", "MongoDB", "Open to work", "Based in Mumbai"];

function Band({ className, reverse = false }: { className: string; reverse?: boolean }) {
  const row = [...ticker, ...ticker];
  return (
    <div className={`border-y-2 border-ink py-3 ${className}`}>
      <div className={`marquee flex w-max gap-8 ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center gap-8" aria-hidden={copy === 1}>
            {row.map((t, i) => (
              <span key={`${t}-${i}`} className="flex items-center gap-8 font-display text-[clamp(16px,2vw,22px)] font-extrabold whitespace-nowrap">
                {t}
                <Star className="size-6 text-peach" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

function Marquee() {
  return (
    <div className="relative h-[120px] overflow-hidden md:h-[140px]">
      <Band className="absolute inset-x-[-5%] top-6 rotate-[2deg] bg-sky text-ink" reverse />
      <Band className="absolute inset-x-[-5%] top-10 -rotate-[2deg] bg-cobalt text-on-cobalt" />
    </div>
  );
}
