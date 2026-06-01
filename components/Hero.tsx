export default function Hero() {
  return (
    <section id="top" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2400&q=85"
          alt="A rising sun breaking through a quiet forest at dawn"
          className="h-full w-full object-cover animate-slowZoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/15 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 h-full container-narrow flex flex-col justify-end pb-24 md:pb-32">
        <div className="max-w-3xl text-cream">
          <p className="eyebrow text-cream/80 mb-8 animate-fadeIn" style={{ animationDelay: "0.2s", opacity: 0 }}>
            Letters · Philosophy · The Long Quiet
          </p>
          <h1
            className="display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.05] text-cream animate-fadeUp"
            style={{ animationDelay: "0.4s", opacity: 0 }}
          >
            A quiet house <br />
            <span className="italic">of Christian letters.</span>
          </h1>
          <p
            className="mt-8 max-w-xl text-base md:text-lg text-cream/85 leading-relaxed serif animate-fadeUp"
            style={{ animationDelay: "0.8s", opacity: 0 }}
          >
            Lumen Christi is a small reading-room kept in the old way. We gather the long
            Christian conversation — Lewis, Chesterton, Yancey, Merton, and the company
            they kept — and tend it slowly, by candlelight, with time enough for the
            question to settle.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 animate-fadeUp"
            style={{ animationDelay: "1.1s", opacity: 0 }}
          >
            <a
              href="#excerpts"
              className="inline-flex items-center gap-3 eyebrow text-cream border border-cream/40 px-7 py-4 hover:bg-cream hover:text-ink transition-colors duration-500"
            >
              Read the Excerpts <span aria-hidden>→</span>
            </a>
            <a
              href="#begin"
              className="eyebrow text-cream/80 hover:text-cream transition-colors"
            >
              Or enter the quiet →
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-cream/70 eyebrow flex flex-col items-center gap-2 animate-fadeIn" style={{ animationDelay: "1.6s", opacity: 0 }}>
        <span>Scroll</span>
        <span className="w-px h-10 bg-cream/50" />
      </div>
    </section>
  );
}
