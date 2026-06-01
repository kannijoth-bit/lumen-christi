"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow flex items-center justify-between py-5">
        <a href="#top" className="display text-xl tracking-wide text-ink">
          <span className="italic">Lumen</span>{" "}
          <span className="tracking-widest2 text-xs uppercase align-middle ml-1">
            Christi
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow text-ink/80 hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#begin"
          className="hidden md:inline-flex items-center gap-2 eyebrow text-ink/90 hover:text-ink transition-colors"
        >
          Enter the Quiet <span aria-hidden>→</span>
        </a>
        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden eyebrow text-ink"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-cream/95 backdrop-blur-md border-t border-ink/10">
          <div className="container-narrow py-6 flex flex-col gap-5">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="eyebrow text-ink/80"
              >
                {l.label}
              </a>
            ))}
            <a href="#begin" onClick={() => setOpen(false)} className="eyebrow text-ink">
              Enter the Quiet →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
