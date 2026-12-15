import { about, connect, education, experience, profile, projects } from "@/data/profile";
import { layers } from "@/data/system";
import { SystemDiagram } from "./SystemDiagram";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { LocalTime } from "./LocalTime";
import { SaveContact } from "./SaveContact";
import { BranchSticker, DatabaseSticker, TrainSticker } from "./Stickers";
import { Icon, Placeholder, Portrait, Section, SpinBadge, Star, Tag } from "./ui";

const facts = [
  { k: "Live on ProfileTap", v: "100+", sub: "profiles, 6 continents", bg: "bg-sky", r: "-rotate-2" },
  { k: "Studied", v: "B.Sc. CS", sub: education.org, bg: "bg-peach", r: "rotate-2" },
  { k: "Shipping since", v: "2024", sub: "production React", bg: "bg-card", r: "rotate-1" },
  { k: "Localized in", v: "EN + HI", sub: "with Next.js i18n", bg: "bg-sky", r: "-rotate-1" },
];

export function About() {
  return (
    <Section id="about" kicker="A little about me" title="Hi, I'm Priyanshu">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        {/* Polaroid with tape */}
        <figure className="relative mx-auto w-full max-w-[340px] -rotate-3">
          <div className="tape absolute -top-4 left-1/2 z-10 h-9 w-32 -translate-x-1/2 rotate-[4deg]" aria-hidden />
          <div className="brut bg-card p-3 pb-14">
            <Portrait className="aspect-[4/5] w-full" />
          </div>
          <figcaption className="absolute inset-x-0 bottom-3 text-center font-hand text-[26px] leading-none font-bold">
            {profile.firstName}, {profile.location.split(", ").pop()}
          </figcaption>
          <Star className="absolute right-0 -bottom-6 w-14 rotate-12 text-cobalt sm:-right-6 sm:w-16" />
        </figure>

        <div>
          <div className="brut paper-tex rounded-[28px] bg-card p-7 text-[17px] sm:p-9">
            <div className="grid gap-4 text-ink/85">
              {about.map((p, i) => (
                <p key={p} className={i === 0 ? "text-lg font-semibold text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className={`brut-sm rounded-2xl p-4 ${f.bg} ${f.r}`}>
                <dt className="text-xs font-bold">{f.k}</dt>
                <dd className="mt-1 font-display text-xl leading-tight font-extrabold">{f.v}</dd>
                <dd className="mt-0.5 text-xs">{f.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" kicker="Where I've worked" title="Experience" className="border-y-2 border-ink bg-sky/50">
      <figure className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <figcaption className="max-w-[30ch] font-hand text-[26px] leading-tight font-bold">
          Andheri → Vasai Virar → Palghar. Every stop so far is on Mumbai&apos;s Western line.
        </figcaption>
        <TrainSticker className="w-full max-w-[520px]" />
      </figure>
      <ol className="grid gap-8">
        {experience.map((j, i) => (
          <li key={j.org} className="brut rounded-[28px] bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div>
                <h3 className="font-display text-[clamp(20px,2.4vw,26px)] leading-tight font-extrabold">{j.title}</h3>
                <p className="mt-1 font-bold">
                  {j.href ? (
                    <a href={j.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-cobalt hover:underline">
                      {j.org} <Icon.arrow className="size-3.5" />
                    </a>
                  ) : (
                    j.org
                  )}
                  <span className="font-medium text-muted"> · {j.place}</span>
                </p>
              </div>
              <p className={`brut-sm rounded-full px-4 py-1 text-sm font-extrabold ${i === 0 ? "rotate-2 bg-peach" : "-rotate-2 bg-sky"}`}>
                {j.when}
              </p>
            </div>
            <p className="mt-5 text-[17px] font-semibold">{j.summary}</p>
            <ul className="mt-3 grid gap-2 text-ink/80">
              {j.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Star className="mt-1.5 size-3.5 shrink-0 text-cobalt" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {j.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          </li>
        ))}
        <li className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border-2 border-dashed border-ink bg-card/60 p-6 sm:p-8">
          <div>
            <h3 className="font-display text-xl font-extrabold">{education.title}</h3>
            <p className="font-bold text-muted">{education.org}</p>
          </div>
          <p className="brut-sm -rotate-2 rounded-full bg-card px-4 py-1 text-sm font-extrabold">{education.when}</p>
        </li>
      </ol>
    </Section>
  );
}

export function Projects() {
  const tilt = ["md:-rotate-1", "md:rotate-1", "md:-rotate-1"];
  return (
    <Section id="projects" kicker="Things I've built" title="Projects" className="relative">
      <BranchSticker className="bob pointer-events-none absolute top-16 right-6 hidden w-24 md:block lg:right-[max(24px,calc(50vw-560px))]" style={{ ["--r" as string]: "-8deg" }} />
      <ul className="grid gap-8 md:grid-cols-3">
        {projects.map((p, i) => (
          <li key={`${p.title}-${i}`} className={`brut press flex flex-col overflow-hidden rounded-[24px] bg-card ${tilt[i % tilt.length]}`}>
            {/* browser window frame */}
            <div className="flex items-center gap-1.5 border-b-2 border-ink bg-peach px-4 py-2.5" aria-hidden>
              <span className="size-3 rounded-full border-2 border-ink bg-card" />
              <span className="size-3 rounded-full border-2 border-ink bg-card" />
              <span className="size-3 rounded-full border-2 border-ink bg-card" />
            </div>
            <Placeholder label={p.placeholder ? "Project screenshot" : `${p.title} screenshot`} className="aspect-[16/10] border-b-2 border-ink" />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg leading-tight font-extrabold">{p.title}</h3>
                {p.placeholder && (
                  <span className="rounded-full border-2 border-dashed border-ink px-2 text-xs font-bold">Placeholder</span>
                )}
              </div>
              <p className="mt-2 flex-1 text-[15px] text-ink/80">{p.body}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 self-start font-extrabold text-cobalt hover:underline"
                >
                  {p.linkLabel ?? "View"} <Icon.arrow />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function System() {
  return (
    <Section id="system" kicker="How the pieces fit" title="The system I build" className="relative border-t-2 border-ink">
      <p className="-mt-4 mb-10 max-w-[62ch] text-[17px] text-ink/80">
        Every tool on my resume has a job inside ProfileTap. Pick a flow to trace a request through the system, then
        click any box to see what I built there.
      </p>
      <SystemDiagram />
    </Section>
  );
}

const laneTint = ["bg-sky", "bg-card", "bg-peach", "bg-card", "bg-sky", "bg-card", "bg-peach"];

export function Skills() {
  return (
    <Section id="skills" kicker="My toolbox" title="Skills, layer by layer" className="dots relative overflow-hidden border-t-2 border-ink">
      <DatabaseSticker className="bob pointer-events-none absolute top-16 right-6 hidden w-24 sm:block md:top-24 md:right-[max(24px,calc(50vw-560px))] md:w-28" style={{ ["--r" as string]: "8deg" }} />
      <p className="-mt-4 mb-10 max-w-[58ch] text-[17px] text-ink/80">
        The same tools, sorted by where they sit in a request: from what the user sees down to how it ships.
      </p>
      <ol className="grid">
        {layers.map((l, i) => (
          <li key={l.name} className="relative grid gap-x-6 gap-y-3 pb-6 sm:grid-cols-[200px_minmax(0,1fr)]">
            {i < layers.length - 1 && (
              <span aria-hidden className="absolute top-12 bottom-0 left-[21px] border-l-2 border-dashed border-ink" />
            )}
            <div className="relative flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-cobalt font-display text-sm font-extrabold text-on-cobalt">
                {i + 1}
              </span>
              <span className="pt-1">
                <span className="block font-display text-base leading-tight font-extrabold">{l.name}</span>
                <span className="block text-[13px] text-muted">{l.role}</span>
              </span>
            </div>
            <ul className={`brut-sm ml-14 flex flex-wrap gap-2 rounded-2xl p-4 sm:ml-0 ${laneTint[i % laneTint.length]}`}>
              {l.items.map((t) => (
                <li key={t} className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-sm font-bold">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const tile = "brut-sm press flex min-h-14 w-full items-center gap-3 rounded-2xl bg-card px-5 text-left font-extrabold";

export function Connect() {
  return (
    <section id="connect" aria-labelledby="connect-h" className="border-t-2 border-ink bg-cobalt text-on-cobalt">
      <div className="relative mx-auto max-w-[1180px] px-5 py-20 sm:px-8 md:py-28">
        <div className="absolute top-14 right-8 hidden w-40 text-ink md:block">
          <SpinBadge text="SAY HI • LET'S TALK • SAY HI • LET'S TALK • " className="w-full -rotate-12" />
        </div>
        <p className="font-hand text-[32px] leading-none">Interested?</p>
        <h2 id="connect-h" className="mt-2 font-display text-[clamp(40px,8vw,104px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          Let&apos;s work
          <br />
          together.
        </h2>

        <div className="mt-14 grid gap-10 text-ink lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <p className="max-w-[44ch] text-[17px] text-on-cobalt/90">
              Hiring for a full stack role? Pick whatever is easiest for you. Every option here reaches me directly.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-5 block font-display text-[clamp(16px,2.2vw,24px)] font-extrabold break-all text-on-cobalt underline decoration-[3px] underline-offset-[6px]"
            >
              {profile.email}
            </a>
            <p className="mt-2 text-sm text-on-cobalt/80">
              Mumbai, India
              <LocalTime timeZone={profile.timeZone} />
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a href={`mailto:${profile.email}`} className={tile}>
                <Icon.mail /> Email me
              </a>
              <CopyEmail email={profile.email} className={tile} />
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={tile}>
                <Icon.linkedin /> Message on LinkedIn
              </a>
              <SaveContact className={tile} />
              {connect.whatsapp && (
                <a href={`https://wa.me/${connect.whatsapp}`} target="_blank" rel="noreferrer" className={tile}>
                  <Icon.chat /> WhatsApp
                </a>
              )}
              {connect.bookingUrl && (
                <a href={connect.bookingUrl} target="_blank" rel="noreferrer" className={tile}>
                  <Icon.calendar /> Book a call
                </a>
              )}
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="brut-sm press flex min-h-14 items-center gap-3 rounded-2xl bg-peach px-5 font-extrabold sm:col-span-2"
              >
                <Icon.download className="size-5" /> Download resume (PDF)
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/** Always-visible connect bar on phones, so a recruiter never has to scroll to reach out. */
export function MobileConnectBar() {
  return (
    <div className="brut fixed inset-x-3 bottom-3 z-50 flex gap-2 rounded-full bg-card p-1.5 md:hidden">
      <a
        href={profile.resume}
        download={profile.resumeFileName}
        className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-sm font-extrabold"
      >
        <Icon.download /> Resume
      </a>
      <a
        href="#connect"
        className="flex min-h-11 flex-1 items-center justify-center rounded-full border-2 border-ink bg-cobalt text-sm font-extrabold text-on-cobalt"
      >
        Let&apos;s connect
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 pt-8 pb-28 text-sm font-semibold sm:px-8 md:pb-8">
        <p className="flex items-center gap-2">
          <Star className="size-5 text-cobalt" /> © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-hand text-xl">Thanks for scrolling this far!</p>
        <p className="text-muted">Built with Next.js, React.js, TypeScript and Tailwind CSS</p>
      </div>
    </footer>
  );
}
