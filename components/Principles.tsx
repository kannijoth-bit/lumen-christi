import { principles } from "@/lib/content";

export default function Principles() {
  return (
    <section className="bg-parchment py-28 md:py-40">
      <div className="container-narrow">
        <div className="grid md:grid-cols-12 gap-12 mb-20 reveal">
          <div className="md:col-span-5">
            <p className="eyebrow text-ochre mb-6">The Lumen Way</p>
            <h2 className="display text-4xl md:text-5xl leading-tight text-ink">
              Four quiet <br />
              <span className="italic">convictions.</span>
            </h2>
          </div>
        </div>

        <div className="space-y-16 md:space-y-20">
          {principles.map((p) => (
            <div
              key={p.no}
              className="grid md:grid-cols-12 gap-8 md:gap-16 items-start border-t border-ink/15 pt-10 reveal"
            >
              <div className="md:col-span-2">
                <span className="numeral text-5xl text-ink/40">{p.no}</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="display text-2xl md:text-3xl text-ink leading-snug">
                  {p.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="serif text-lg text-ink/80 leading-relaxed">
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
