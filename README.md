# Fermi Paradox — illustrated walkthrough

A single-page web app that walks through the [Fermi paradox](https://en.wikipedia.org/wiki/Fermi_paradox): why we might expect signs of other civilizations, how the question arose, useful frameworks (Drake equation, Great Filter, and more), and common explanations. Content is organized in chapters with short summaries on each card; opening a card shows the full text, related links, and pointers into Wikipedia.

Summaries in the app are written in plain language; structure and facts follow Wikipedia’s Fermi paradox article. See the attribution footer in the app for licensing notes on text and images.

## Features

- **One scrolling overview** — Jump between chapters (Opening, History, Useful ideas, Possible explanations, Closing) and browse every topic from one page.
- **Cards and detail modal** — Click a card for the longer explanation, extra links, and Wikipedia.
- **Shareable URLs** — With a segment open, use **Copy link** to share the current view (`?segment=…` in the URL). The app uses hash-based routing so it works when hosted on static file hosts without server rewrite rules.
- **Reading progress** — Visited cards are remembered for your browser session (session storage).

## Tech stack

React 19, TypeScript, Vite, React Router (hash router). UI is custom CSS (no component library).

## Prerequisites

- [Node.js](https://nodejs.org/) (current LTS is a good choice)

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm install`  | Install dependencies                 |
| `npm run dev`  | Start dev server (Vite)              |
| `npm run build`| Typecheck and production build       |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint                           |

## Project layout

- `src/data/explanations.ts` — Chapters, segment copy, Wikipedia URLs, and illustration keys.
- `src/components/` — Cards, modal, navigation, illustrations, Wikipedia helpers.
- `src/ExplorerPage.tsx` — Main page: layout, URL state, visited tracking.

To add or edit topics, extend the `chapters` and `spreads` data in `explanations.ts` and wire any new illustration variants in the illustration components.
