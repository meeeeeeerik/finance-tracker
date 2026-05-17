# 💰 FinanceTrack — Personal Finance Tracker

A modern personal finance tracker built with React, TypeScript, MobX, and Material UI.

🚀 **Live demo:** [finance-tracker-app-project.netlify.app](https://finance-tracker-app-project.netlify.app/)

## Tech Stack

- **React 18** + **TypeScript**
- **MobX** — reactive state (transactions, budgets, theme)
- **Material UI v5** — UI components & theming
- **Recharts** — AreaChart, BarChart, PieChart
- **React Router v6** — routing
- **Vite** — build tool

## Features

- 📊 Dashboard with income/expense area chart & savings trend
- ➕ Add / delete transactions with category & date
- 🔍 Filter by type, category, month, search
- 🎯 Budget tracker with progress bars per category
- 💾 All data persisted in localStorage
- 🌙 Dark / Light theme toggle
- 📱 Fully responsive (mobile sidebar + FAB)

## Getting Started

```bash
npm install
npm run dev
```

## MobX Store

`financeStore` handles everything:

- CRUD for transactions
- Computed: balance, monthly summaries, category breakdowns, savings rate
- Budget limits & spent tracking
- Filter state

`themeStore` handles dark/light mode.

## Project Structure

```
src/
├── stores/         # MobX: financeStore, themeStore
├── components/     # Layout, StatCard, TransactionForm
├── pages/          # Dashboard, Transactions, Budget, Settings
├── utils/          # categories config, seedData, format helpers
├── types/          # TypeScript interfaces
└── theme/          # MUI theme
```
