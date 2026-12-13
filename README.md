# Mehdi Khochman, portfolio

A one-page portfolio for immersive brand websites and online shops, in English and French.

## The idea

The projects are shown through their TikTok videos, which are filmed in a dark room. So the
page takes the colour of that room (`#14100D`, measured from the videos' edges) and the laptop
screens become its only light. The clips fade into the page at their edges. One typeface,
Familjen Grotesk; each project carries a small swatch of its brand's own colour.

- Desktop: your name, statement and contact stay in a sticky left column while the work scrolls.
- Mobile: statement, then the work, then contact.
- Clips play muted while on screen and pause off screen; turning the sound on mutes the other clip.
- Reduced motion: nothing plays until you press play.
- English or French, from the visitor's browser language; the choice is remembered.

## Add or edit a project

Everything the site says is in [`src/content/site.ts`](src/content/site.ts).

1. Put the video (`.mp4`, vertical) and a poster image in `public/work/`.
2. Add an entry to `PROJECTS`: name, year, brand colour, type, summary and facts in both
   languages, stack, and links. Leave `github` or `stack` empty to hide them.

Your email is not shown: fill `PROFILE.email` to add a mail link.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

Deploy `out/` anywhere (Vercel, Netlify, GitHub Pages). Set `NEXT_PUBLIC_SITE_URL` to the live
address at build time so shared links show the preview image (`public/og.jpg`).

## Credits

Font: Familjen Grotesk (SIL Open Font License, see `src/app/fonts/`).
