# SpendWise: AI Expense Tracker

**Live demo:** https://4-sf-25-cs-103-milestone2-3-a-7ih9.vercel.app

**Problem:** Students stop tracking expenses because entering each one (title, amount, category, date) is tedious, and a list of numbers alone doesn't tell them where to cut back.

**Solution:** Type an expense in plain words ("Paid 450 for an Uber to the airport yesterday") and AI fills in the form. The insights page uses AI to analyse your spending and suggest specific ways to save.

Inspired by Product Hunt expense apps (Spendee, Wallet). This is an independent implementation built for Milestone 2.

## Features
- Add, view, edit and delete expenses (data persists in `localStorage`)
- **AI-assisted form filling:** plain-English sentence → structured expense (Gemini)
- **AI data analysis:** spending summary plus 3 tailored saving tips (Gemini)
- Dashboard with monthly and all-time totals and a category filter
- Category breakdown chart, form validation, loading and error states, responsive layout

## How it maps to the requirements
| Requirement | Where |
|---|---|
| Next.js, routing, dynamic routes | `app/` pages: `/`, `/add`, `/edit/[id]`, `/insights` |
| Reusable components, props destructuring | `components/` (`Card`, `Button`, `Navbar`, `ExpenseForm`, `ExpenseItem`) |
| useState / useEffect, event handling | `ExpenseForm`, `context/ExpenseContext.js` (localStorage sync) |
| Context API (createContext / Provider / useContext) | `context/ExpenseContext.js`, wrapped in `app/layout.js` |
| Controlled forms and validation | `components/ExpenseForm.js`, `lib/expenses.js#validateExpense` |
| Conditional and list rendering | Dashboard empty and filtered states, expense list |
| REST API and fetch, loading/error handling | `app/api/parse`, `app/api/insights` route handlers called with `fetch` |
| CRUD | add / update / delete in `ExpenseContext` |
| AI integration (Gemini) | `lib/gemini.js` (server-side only, key read from env) |
| Tailwind, Flexbox/Grid, responsive | all components |

## Run locally
```bash
npm install
cp .env.example .env.local   # then paste your key from https://aistudio.google.com/apikey
npm run dev
```
Tests: `npm test`

## Deploy (Vercel)
1. Import this repo at vercel.com/new.
2. Add the environment variable `GEMINI_API_KEY`.
3. Deploy.

The API key stays on the server, and `.env*` files are git-ignored.
