"use client";

import { useState } from "react";

export default function Begin() {
  const [submitted, setSubmitted] = useState(false);
  const [season, setSeason] = useState("Trinity");

  return (
    <section id="begin" className="bg-parchment py-28 md:py-40">
      <div className="container-narrow">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5 reveal">
            <p className="eyebrow text-ochre mb-6">Enter the Quiet</p>
            <h2 className="display text-4xl md:text-5xl leading-tight text-ink">
              A letter, <br />
              <span className="italic">in confidence.</span>
            </h2>
            <p className="serif text-lg text-ink/80 leading-relaxed mt-8 max-w-md">
              We send a small monthly letter — one excerpt, one meditation, and
              the date of the next vigil. Nothing else. We do not sell, lend, or
              lose the addresses we are given.
            </p>

            <div className="hairline my-12" />

            <div className="space-y-8">
              <div>
                <p className="eyebrow text-ink/50 mb-2">By Post</p>
                <p className="serif text-base text-ink">
                  Lumen Christi, 14 St. Anne's Lane <br />
                  Oxford, OX1 4AP
                </p>
              </div>
              <div>
                <p className="eyebrow text-ink/50 mb-2">By Hand</p>
                <p className="serif text-base text-ink">
                  The reading-room is open Saturdays, <br />
                  from the third Saturday of the month.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 reveal">
            {submitted ? (
              <div className="bg-cream p-12 md:p-16 border border-ink/10">
                <p className="eyebrow text-ochre mb-6">Received, in confidence</p>
                <h3 className="display text-3xl text-ink leading-tight">
                  Thank you. A small letter will find you, by the next post.
                </h3>
                <p className="serif text-base text-ink/70 mt-6">
                  Until then, you might like to read this one — it is the
                  letter we send, when there is no other.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="eyebrow text-ink/70 hover:text-ink mt-8"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-cream p-10 md:p-14 border border-ink/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Field label="First Name" name="first" />
                  <Field label="Family Name" name="last" />
                  <Field label="Electronic Mail" name="email" type="email" full />
                  <Field label="City" name="city" full />
                </div>

                <div className="mt-10">
                  <p className="eyebrow text-ink/50 mb-4">Season of Reading</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["Advent", "Lent", "Eastertide", "Trinity", "Open"].map((s) => (
                      <label
                        key={s}
                        className={`cursor-pointer border px-4 py-3 text-center serif text-sm transition-colors ${
                          season === s
                            ? "border-ink bg-ink text-cream"
                            : "border-ink/20 text-ink/80 hover:border-ink/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="season"
                          value={s}
                          checked={season === s}
                          onChange={() => setSeason(s)}
                          className="sr-only"
                        />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <label className="block">
                    <span className="eyebrow text-ink/50 block mb-3">
                      Note, in Confidence
                    </span>
                    <textarea
                      name="note"
                      rows={4}
                      placeholder="A word about the book you are reading, or the one you are looking for…"
                      className="w-full bg-transparent border-b border-ink/30 py-3 serif text-base text-ink placeholder:text-ink/40 focus:outline-none focus:border-ink transition-colors resize-none"
                    />
                  </label>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="serif text-sm text-ink/60 italic">
                    We do not share what is written here.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 eyebrow bg-ink text-cream px-8 py-4 hover:bg-umber transition-colors"
                  >
                    Send, in Confidence <span aria-hidden>→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  full,
}: {
  label: string;
  name: string;
  type?: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="eyebrow text-ink/50 block mb-3">{label}</span>
      <input
        type={type}
        name={name}
        required
        className="w-full bg-transparent border-b border-ink/30 py-3 serif text-base text-ink focus:outline-none focus:border-ink transition-colors"
      />
    </label>
  );
}
