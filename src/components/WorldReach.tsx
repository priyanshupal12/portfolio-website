import { reach } from "@/data/profile";
import { GLOBE_PLACES } from "@/data/globePlaces";
import { Globe } from "./Globe";
import { Squiggle } from "./ui";

type K = keyof typeof GLOBE_PLACES;

/** "Impact": a cobalt band with a big dotted earth rising from the bottom, arcs out of Mumbai. */
export function WorldReach() {
  const places = reach.continents.map((k) => ({ key: k, label: GLOBE_PLACES[k as K].label }));
  const aria = `Spinning globe with ProfileTap profiles in ${places.map((p) => p.label).join(", ")}, built in Mumbai`;

  return (
    <section id="reach" aria-labelledby="reach-h" className="relative overflow-hidden border-y-2 border-ink bg-cobalt text-on-cobalt">
      <div className="dots pointer-events-none absolute inset-0 opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 pt-20 text-center md:pt-28">
        <p className="font-hand text-[28px] leading-none">Where the profiles are</p>
        <h2 id="reach-h" className="mx-auto mt-2 max-w-[16ch] font-display text-[clamp(34px,5.6vw,64px)] leading-[1.02] font-extrabold tracking-tight">
          {reach.title}
        </h2>
        <Squiggle className="mx-auto mt-3 h-3 w-48 text-peach" />
        <p className="mx-auto mt-6 max-w-[56ch] text-[17px] opacity-90">{reach.intro}</p>

        <dl className="mt-8 flex flex-wrap justify-center gap-4">
          {reach.stats.map((s, i) => (
            <div key={s.label} className={`brut-sm rounded-2xl px-5 py-3 text-ink ${["bg-sky", "bg-paper", "bg-peach"][i % 3]}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[clamp(24px,3vw,34px)] leading-none font-extrabold">{s.value}</dd>
              <dd className="mt-1 text-sm font-semibold">{s.label}</dd>
            </div>
          ))}
        </dl>

        <p className="sr-only">Profiles in:</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {places.map((p) => (
            <li key={p.key} className="rounded-full border-2 border-ink bg-card px-3 py-0.5 text-sm font-bold text-ink">
              {p.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-10">
        <Globe
          pins={reach.continents}
          ariaLabel={aria}
          fit="width"
          scale={0.92}
          top={0.07}
          tilt={-4}
          speed={7}
          shadow={false}
          className="aspect-[1.5/1] w-full md:aspect-[2/1]"
        />
        <p className="pointer-events-none absolute top-4 right-5 hidden rotate-6 font-hand text-2xl md:block">drag to spin ↻</p>
      </div>
    </section>
  );
}
