import { voices } from "@/lib/content";

export default function Voices() {
  return (
    <section id="voices" className="bg-cream py-28 md:py-40">
      <div className="container-narrow">
        <div className="grid md:grid-cols-12 gap-12 mb-20 reveal">
          <div className="md:col-span-6">
            <p className="eyebrow text-ochre mb-6">The Library of Voices</p>
            <h2 className="display text-4xl md:text-5xl leading-tight text-ink">
              Six hands <br />
              <span className="italic">at the lamp.</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:pt-2">
            <p className="serif text-lg text-ink/80 leading-relaxed max-w-md">
              The writers we keep returning to are, in the end, not the loudest
              ones, but the most patient. They wrote as if the reader had all
              the time in the world. We have tried, in this small catalogue, to
              be worthy of that trust.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 reveal">
          {voices.map((v) => (
            <div
              key={v.name}
              className="bg-cream p-10 md:p-12 group hover:bg-parchment transition-colors duration-700"
            >
              <p className="numeral text-5xl text-ochre/70 mb-8">·</p>
              <h3 className="display text-2xl text-ink leading-tight">{v.name}</h3>
              <p className="eyebrow text-ink/50 mt-3">
                {v.dates} · {v.city}
              </p>
              <p className="serif text-base text-ink/75 leading-relaxed mt-6">
                {v.line}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
