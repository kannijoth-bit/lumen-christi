import { meditations } from "@/lib/content";

export default function Meditations() {
  return (
    <section id="meditations" className="bg-ink text-cream py-28 md:py-40">
      <div className="container-narrow">
        <div className="max-w-3xl mb-24 reveal">
          <p className="eyebrow text-gold/80 mb-6">Three Meditations</p>
          <h2 className="display text-4xl md:text-5xl leading-tight text-cream">
            On the light <br />
            <span className="italic">that does not hurry.</span>
          </h2>
        </div>

        <div className="space-y-32">
          {meditations.map((m, i) => (
            <div
              key={m.no}
              className="grid md:grid-cols-12 gap-10 md:gap-16 items-center reveal"
            >
              <div
                className={`md:col-span-7 ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.alt}
                    className="h-full w-full object-cover opacity-90"
                  />
                </div>
              </div>
              <div
                className={`md:col-span-5 ${
                  i % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <p className="numeral text-gold/80 text-lg mb-4">{m.no}</p>
                <h3 className="display text-3xl md:text-4xl text-cream leading-tight">
                  {m.title}
                </h3>
                <p className="serif text-lg text-cream/80 leading-relaxed mt-6">
                  {m.body}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 eyebrow text-gold/90 hover:text-gold mt-8"
                >
                  Read in full <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
