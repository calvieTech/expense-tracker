# Finance Tracker

A personal finance management app built with React and Tailwind CSS. Track income and expenses, visualize spending by category, manage recurring bills, and browse your full transaction history with a timeline view.

## Features

### Dashboard (Tracking)
- Summary cards showing total income, total expenses, and current balance
- Quick view of the 5 most recent transactions

### Transaction Management
- **Add / Edit / Delete** transactions via modal dialogs
- Fields: description, amount, type (income/expense), category, date
- Delete confirmation modal to prevent accidental removal
- Form resets cleanly between add and edit sessions

### Categories
- Default categories: food, housing, utilities, transport, entertainment, salary, other
- Add custom categories inline from the transaction form
- All category selects across the app stay in sync

### Recurring Transactions
- Mark any transaction as recurring with a frequency: weekly, monthly, or yearly
- Recurring badge displayed on transaction rows
- Filter transactions by schedule (recurring vs one-time)

### Transaction History
- **Timeline view** — transactions grouped by month with a vertical connector, day/weekday display, and per-month net totals
- **Table view** — compact sortable table
- **Search** — live text search on description
- **Filters** — type, category, schedule, date range (from/to), amount range (min/max)
- **Sort** — date newest/oldest, amount high/low
- Live stats bar showing filtered count, income, expenses, and net
- Clear all filters button

### Budgeting System
- **Donut chart** — interactive SVG pie chart; hover a slice to see category name, amount, and percentage in the center
- Category breakdown with colored progress bars showing relative spend
- Recurring vs one-time expense summary cards
- Recurring subscriptions & bills list with frequency badges

### Account Management
- Account overview card
- Statistics: total transactions, tracking start date, total income/expenses recorded
- Preferences panel (currency, date format, theme)

### Navigation
- Persistent sidebar with icon navigation: Tracking, Budgeting System, Transaction History, Account Management
- Active view highlighted in indigo
- "Add Transaction" button always accessible in the top header from any view

## Tech Stack

| Layer | Technology |
|---|---|
| UI library | React 19 |
| Bundler | Vite 7 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Charts | Custom SVG (no charting library) |
| Linting | ESLint 9 (flat config) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── App.jsx                # Root component — state, modals, view routing
├── Sidebar.jsx            # Navigation sidebar
├── Modal.jsx              # Reusable modal (backdrop, escape key, close button)
├── Summary.jsx            # Income / expenses / balance cards
├── TransactionForm.jsx    # Add & edit form (rendered inside Modal)
├── TransactionList.jsx    # Compact transaction table (used on Tracking view)
├── TransactionHistory.jsx # Full history with search, filters, timeline/table views
├── BudgetingSystem.jsx    # Donut chart, category breakdown, recurring bills
└── AccountManagement.jsx  # Account stats and preferences
```

## Data Model

Transactions are held in React state (not persisted — refreshing the page resets to seed data).

```js
{
  id: number,           // Date.now() for new transactions
  description: string,
  amount: number,       // always positive; sign inferred from type
  type: "income" | "expense",
  category: string,
  date: "YYYY-MM-DD",
  recurring: boolean,
  frequency: "weekly" | "monthly" | "yearly"  // only present when recurring: true
}
```

## Notes

- No backend or database — all data lives in component state and resets on page refresh
- No external charting library — the donut chart is a pure SVG implementation
- `categories` array lives in `App` state so additions from the form propagate to all filter dropdowns immediately
