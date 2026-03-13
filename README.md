# Budgeting App

An early budgeting app prototype built with React, TypeScript, Vite, and
React Bootstrap.

The current draft focuses on fast expense entry and a simple weekly overview.

## Current Features

- Add an expense with an amount and a tag or short description
- Track the remaining amount from a fixed weekly budget
- Group expenses by tag to see where money is going
- Show recent expenses in reverse chronological order
- Suggest previously used tags when adding a new expense

## Current Status

This project is still in the exploration phase. The feature set is not final
yet.

Right now, expense data is stored only in local React state, so everything is
reset when the page reloads.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Bootstrap
- Bootstrap 5

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite in your browser.

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run lint` runs ESLint
- `npm run preview` previews the production build locally

## Possible Next Steps

- Persist expenses between sessions
- Support editable budgets
- Add categories, income, and recurring transactions
- Add charts, summaries, and longer-term reporting
