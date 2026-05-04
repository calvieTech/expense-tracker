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

Single-page React 19 app bundled with Vite 7. `src/main.jsx` mounts `<App />` into `#root` inside `StrictMode`. Styling is plain CSS in `src/App.css` and `src/index.css` — no CSS framework or component library.

**`App.jsx`** is the single stateful root — it owns the `transactions` array (seeded with hard-coded sample data; **not persisted** — refresh resets everything) and passes data down to three presentational components:

- **`Summary.jsx`** — receives `transactions`, computes `totalIncome`, `totalExpenses`, and `balance` internally, renders the three summary cards
- **`TransactionForm.jsx`** — owns its own form state (description, amount, type, category); calls the `onAdd(transaction)` prop when submitted; resets itself after each submission
- **`TransactionList.jsx`** — receives `transactions`, owns filter state (by type and category) internally, renders the filtered table

The `categories` array is currently duplicated in `TransactionForm.jsx` and `TransactionList.jsx` — not yet extracted to a shared constant.

Transaction data shape: `{ id, description, amount: number, type: "income"|"expense", category, date: "YYYY-MM-DD" }`.

## Lint rule worth knowing

`eslint.config.js` sets `no-unused-vars` with `varsIgnorePattern: '^[A-Z_]'` — unused identifiers starting with an uppercase letter or underscore are allowed (useful for unused imported components during refactors).
