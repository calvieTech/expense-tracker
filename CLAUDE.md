# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the Vite dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built bundle locally
- `npm run lint` — ESLint over `**/*.{js,jsx}`

No test framework is configured.

## Project context

This is the starter project for the [Code with Mosh "Claude Code" course](https://codewithmosh.com/p/claude-code). Per the README, it intentionally ships with a bug, poor UI, and messy code — these are fixed progressively during the course. Do not assume rough edges are accidental; confirm with the user before "cleaning up" something that may be a teaching artifact.

## Architecture

Single-page React 19 app bundled with Vite 7. The entire application lives in **`src/App.jsx`** — one component owning:

- Transaction list state (seeded with hard-coded sample data; **not persisted** — refresh resets everything)
- Add-transaction form state (description, amount, type, category)
- Filter state (by type and category)
- Derived totals (income, expenses, balance) and filtered list, recomputed inline on every render

`src/main.jsx` mounts `<App />` into `#root` inside `StrictMode`. Styling is plain CSS in `src/App.css` and `src/index.css` — no CSS framework or component library.

When the course adds features (extracting components, persistence, charts, etc.), expect this single file to be split up. Keep the data shape consistent: each transaction is `{ id, description, amount, type: "income"|"expense", category, date: "YYYY-MM-DD" }`.

## Lint rule worth knowing

`eslint.config.js` sets `no-unused-vars` with `varsIgnorePattern: '^[A-Z_]'` — unused identifiers starting with an uppercase letter or underscore are allowed (useful for unused imported components during refactors).
