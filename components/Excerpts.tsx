import { excerpts } from "@/lib/content";

export default function Excerpts() {
  return (
    <section id="excerpts" className="bg-parchment py-28 md:py-40">
      <div className="container-narrow">
        <div className="max-w-3xl mb-20 md:mb-28 reveal">
          <p className="eyebrow text-ochre mb-6">Excerpts · Lenten & Eastertide</p>
          <h2 className="display text-4xl md:text-5xl leading-tight text-ink">
            Three passages, <br />
            <span className="italic">set down for a slow reader.</span>
          </h2>
        </div>

        <div className="space-y-32 md:space-y-44">
          {excerpts.map((e, i) => (
            <article
              key={e.number}
              className="grid md:grid-cols-12 gap-10 md:gap-16 items-center reveal"
            >
              <div
                className={`md:col-span-6 ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                  <img
                    src={e.image}
                    alt={e.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-5 left-5 numeral text-cream text-2xl">
                    {e.number}
                  </div>
                </div>
              </div>
              <div
                className={`md:col-span-6 ${
                  i % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <p className="eyebrow text-ochre mb-6">{e.eyebrow}</p>
                <blockquote className="display text-3xl md:text-4xl leading-tight text-ink">
                  <span className="italic-em">“</span>
                  {e.title}
                  <span className="italic-em">”</span>
                </blockquote>
                <p className="serif text-lg text-ink/80 leading-relaxed mt-8">
                  {e.body}
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px w-10 bg-ink/40" />
                  <div>
                    <p className="serif text-base text-ink">{e.attribution}</p>
                    <p className="eyebrow text-ink/50 mt-1">{e.source}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
