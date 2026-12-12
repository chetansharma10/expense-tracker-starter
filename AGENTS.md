# AGENTS.md

## Overview
- **Project**: `finance-tracker` (expense tracker starter)
- **Tech Stack**: React 19 (`react`, `react-dom`), Vite 7 (`@vitejs/plugin-react`), ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`), ES modules (`"type": "module"`).

## Key Commands

- **Install dependencies**: `npm install`
- **Start dev server**: `npm run dev` (runs `vite`)
- **Build for production**: `npm run build` (runs `vite build`, outputs to `dist/`)
- **Preview production build**: `npm run preview` (runs `vite preview`)
- **Lint**: `npm run lint` (runs `eslint .`)

## Project Structure
- `index.html` — HTML entry point
- `vite.config.js` — Vite configuration
- `eslint.config.js` — ESLint flat config
- `public/` — Static assets served as-is
- `src/` — Application source code
  - `src/main.jsx` — React DOM entry point
  - `src/App.jsx` — Root application component (state, totals, filtering)
  - `src/components/Summary.jsx` — Income, expenses, and balance summary cards
  - `src/components/TransactionForm.jsx` — Form for adding new transactions
  - `src/components/TransactionList.jsx` — Filter controls and transaction table
  - `src/constants/categories.js` — Shared transaction category list
  - `src/App.css`, `src/index.css` — Stylesheets
  - `src/assets/` — Bundled assets

## Conventions
- JavaScript with JSX (`.js`, `.jsx`), ES module syntax.
- ESLint enforces `@eslint/js` recommended rules, `react-hooks` recommended rules, and `react-refresh` Vite rules.
- `no-unused-vars` ignores variables matching `^[A-Z_]` (constants/components).
- `dist/` is ignored by ESLint.
