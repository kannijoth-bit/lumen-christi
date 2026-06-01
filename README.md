# Lumen Christi

A quiet reading-room for Christian philosophy, literature, and the contemplative tradition. Editorial, slow-paced, full-bleed imagery — built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Sections

1. **Hero** — full-bleed rising-sun image, two-line serif headline
2. **The House** — origin note + three oversized stat numerals
3. **Excerpts** — three long passages from C. S. Lewis, G. K. Chesterton, Philip Yancey
4. **The Library of Voices** — six hand cards (Lewis, Chesterton, Yancey, Merton, Sayers, Kierkegaard)
5. **Three Meditations** — rising sun, twilight beach, dark forest
6. **The Lumen Way** — four quiet convictions
7. **The Journal** — three reading pieces
8. **Enter the Quiet** — letter-in-confidence form
9. **Footer**

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Fonts: Cormorant Garamond, EB Garamond, Inter (via `next/font`)
- Imagery: Unsplash (cinematic landscape photographs)

## Notes

All imagery is pulled from Unsplash at runtime. If you would rather ship a fully offline build, replace the `<img>` tags with `next/image` and download the photographs into `/public`.
