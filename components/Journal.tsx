import { journal } from "@/lib/content";

export default function Journal() {
  return (
    <section id="journal" className="bg-cream py-28 md:py-40">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20 reveal">
          <div>
            <p className="eyebrow text-ochre mb-6">The Journal · Trinity 2026</p>
            <h2 className="display text-4xl md:text-5xl leading-tight text-ink max-w-2xl">
              Three pieces, <br />
              <span className="italic">for a long evening.</span>
            </h2>
          </div>
          <a href="#" className="eyebrow text-ink/80 hover:text-ink">
            The full archive <span aria-hidden>→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 reveal">
          {journal.map((j) => (
            <article key={j.title} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden bg-ink/5">
                <img
                  src={j.image}
                  alt={j.title}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <p className="eyebrow text-ochre">{j.tag}</p>
                <h3 className="display text-2xl text-ink leading-tight mt-3 group-hover:text-umber transition-colors">
                  {j.title}
                </h3>
                <p className="serif text-base text-ink/75 leading-relaxed mt-3">
                  {j.blurb}
                </p>
                <div className="flex items-center justify-between mt-6">
                  <span className="eyebrow text-ink/50">{j.minutes}</span>
                  <span className="eyebrow text-ink/80 group-hover:text-ink">
                    Read →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
