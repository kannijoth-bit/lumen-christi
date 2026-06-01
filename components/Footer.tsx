export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80 py-20">
      <div className="container-narrow">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <a href="#top" className="display text-2xl text-cream">
              <span className="italic">Lumen</span>{" "}
              <span className="tracking-widest2 text-xs uppercase align-middle ml-1">
                Christi
              </span>
            </a>
            <p className="serif text-base text-cream/70 leading-relaxed mt-6 max-w-sm">
              A small reading-room, kept in the old way. We are not in a hurry,
              and we do not expect you to be either.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-cream/50 mb-4">The House</p>
            <ul className="space-y-3 serif text-sm">
              <li><a href="#house" className="hover:text-cream">A Note</a></li>
              <li><a href="#excerpts" className="hover:text-cream">Excerpts</a></li>
              <li><a href="#voices" className="hover:text-cream">Voices</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-cream/50 mb-4">The Library</p>
            <ul className="space-y-3 serif text-sm">
              <li><a href="#meditations" className="hover:text-cream">Meditations</a></li>
              <li><a href="#journal" className="hover:text-cream">The Journal</a></li>
              <li><a href="#" className="hover:text-cream">The Archive</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-cream/50 mb-4">Find Us</p>
            <p className="serif text-sm leading-relaxed">
              14 St. Anne's Lane <br />
              Oxford, OX1 4AP <br />
              Saturdays, by the third week
            </p>
          </div>
        </div>

        <div className="hairline bg-cream/15 mt-16 mb-8" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="eyebrow text-cream/50">
            © Lumen Christi · MMXXVI
          </p>
          <p className="serif italic text-sm text-cream/60">
            “The Word became flesh, and dwelt among us.”
          </p>
        </div>
      </div>
    </footer>
  );
}
