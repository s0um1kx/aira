<div align="center">

<img src="docs/assets/logo.png" width="100" alt="aira logo" />

# aira landing page

**Static marketing site for [aira](https://voice-rag-pipeline.onrender.com/), a voice-native RAG assistant for Indic languages.**
Built with plain HTML, CSS, and JavaScript. No backend. No build step.

[![Static Site](https://img.shields.io/badge/Static-HTML%2FCSS%2FJS-2563EB?style=flat-square)](#)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://aira-ten-flax.vercel.app/)
[![No Build Step](https://img.shields.io/badge/Build%20step-none-0D9468?style=flat-square)](#)

[**Live Site**](https://aira-ten-flax.vercel.app/) · [**The App**](https://voice-rag-pipeline.onrender.com/)

</div>

<br/>

<img src="docs/assets/screenshot-hero.png" width="100%" alt="aira landing page hero section" />

<br/>

## What this repo is

This repository contains only the marketing and landing page for aira, written in vanilla HTML, CSS, and JavaScript. It explains what aira does, previews the real interface, and links visitors to the hosted app.

It does not contain any backend code. The FastAPI server, FAISS vector index, Sarvam AI speech-to-text integration, and retrieval-augmented generation pipeline live in a separate project (`Voice-RAG-Pipeline`), not here.

## Why it is separate

- Different lifecycle: copy and layout change independently from backend code, so neither redeploys the other.
- Different hosting: the landing page runs on Vercel's static CDN with no cold starts, separate from the free-tier Render instance hosting the app (which takes about 20 seconds to wake up after idling).
- Zero coupling: the only connection between this site and the app is the `https://voice-rag-pipeline.onrender.com/` link.

## What is inside

- Hero product preview: opens with a cropped screenshot of the hosted aira interface (`docs/assets/app-preview.png`) loaded eagerly above the fold.
- Worked sample and technical ledger: pairs an interactive sample exchange (`Idle`, `Listening`, `Retrieving`, `Complete` states with visible typing, a shimmer placeholder, and an instant `Replay` button using an iterative cancellable loop) with a concise specification list covering auto-submit, Sarvam AI Saaras STT, FAISS retrieval, and FastAPI timing.
- Solid editorial theme: white canvas (`#FFFFFF`), pale periwinkle band (`#F4F7FC`), upright IBM Plex Serif headings, Inter UI typography (with `tabular-nums` for latency), cobalt accents (`#2563EB`), and the aira hexagonal mark.
- Accessible and resilient defaults: WCAG-friendly contrast tokens, keyboard focus rings, sticky-header scroll offsets, relative favicon paths (working over both HTTP and `file://`), progressive scroll reveal that leaves content visible if JavaScript fails, and full `prefers-reduced-motion` support.

## Structure

```text
aira/
├── index.html                    header, hero app preview, sample + specs ledger, launch band, footer
├── style.css                     solid editorial theme, responsive breakpoints, reduced-motion rules
├── app.js                        header scroll state, sample loop with Replay, scroll reveal
├── favicon/                      adaptive, light, dark, PNG, and ICO favicons
└── docs/assets/
    ├── logo.png                  README logo
    ├── app-preview.png           cropped screenshot of the live aira app used on the page
    └── screenshot-hero.png       README hero preview image
```

No `package.json`, no bundler, and no framework.

## Local dev

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploying

Any static host works. This site is deployed on Vercel with no build command or server configuration required:

```bash
npx vercel deploy
```

## Updating the app link

The hosted app URL (`https://voice-rag-pipeline.onrender.com/`) appears in four places in `index.html`:

- Header navigation button
- Hero primary CTA button
- Bottom launch band button
- Footer link

If the app URL changes, update all four. `app.js` does not reference the URL.

## Links

- Landing page: [aira-ten-flax.vercel.app](https://aira-ten-flax.vercel.app/)
- Live app: [voice-rag-pipeline.onrender.com](https://voice-rag-pipeline.onrender.com/)

<br/>

<div align="center">
<sub>aira retrieval experience</sub>
</div>
