import { stats } from "@/lib/content";

export default function House() {
  return (
    <section id="house" className="bg-cream py-28 md:py-40">
      <div className="container-narrow">
        <div className="grid md:grid-cols-12 gap-12 md:gap-20">
          <div className="md:col-span-5 reveal">
            <p className="eyebrow text-ochre mb-6">A Note from the House</p>
            <h2 className="display text-4xl md:text-5xl leading-tight text-ink">
              The room is small, <br />
              <span className="italic">and the lamp has been lit for a long while.</span>
            </h2>
          </div>
          <div className="md:col-span-7 reveal">
            <div className="space-y-6 serif text-lg leading-relaxed text-ink/85">
              <p>
                Lumen Christi was opened in the year 2014, in a quiet corner of a
                city that has long forgotten what quiet corners are for. It began
                as a reading group of seven; it has since become, almost by
                accident, a small publishing house, an annual vigil, and a
                library of forty-seven volumes, each chosen by a hand that
                knows the books by heart.
              </p>
              <p>
                We keep the conversation small on purpose. The great Christian
                writers did not write to be read by crowds; they wrote to be
                read by the next person who picked the book up in a hurry, and
                then read it slowly. We are trying, in our small way, to be
                that next reader.
              </p>
            </div>
          </div>
        </div>

        <div className="hairline my-20 reveal" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 reveal">
          {stats.map((s) => (
            <div key={s.caption} className="flex flex-col">
              <span className="numeral text-7xl md:text-8xl text-ink leading-none">
                {s.numeral}
              </span>
              <span className="eyebrow text-ink/60 mt-4">{s.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
