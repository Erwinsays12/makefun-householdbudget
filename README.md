[![Hearth — household budget](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Erwinsays12/makefun-householdbudget/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Erwinsays12/makefun-householdbudget/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# Hearth — The Alvarez Family Budget

A household budget site that runs entirely offline from static files: a
dashboard, transactions, budgets, bills, goals and reports for one family
keeping its money straight. Open `app/index.html` in a browser — desktop or
phone — and everything works: add and delete transactions, filter them,
adjust a budget, mark bills paid, feed a savings goal, and watch the totals
move. Data is seeded with the Alvarez family's real November 2026 figures
and saved in the browser's local storage, so it survives a reload.

## What is inside

- **Dashboard** — money in, money out, what is still free to plan, where the
  money went (donut chart), budgets nearest their limit, latest spending and
  goals growing.
- **Transactions** — add a transaction, search, filter by category, delete.
- **Budgets** — a zero-based plan: every dollar of income assigned a job,
  with plan-vs-actual bars and +/- $10 adjustments.
- **Bills** — what is still to pay, what is paid, with due dates.
- **Goals** — four savings goals with progress bars and one-tap contributions.
- **Reports** — six months of income vs spending, category breakdown, and a
  three-step to-do list for December.

## How it is built

- `app/` — plain static files, no build step, no network requests, no
  framework. Vanilla ES modules split by job: `data.js` (seed data + store),
  `format.js` (money and dates), `charts.js` (hand-drawn SVG charts),
  `views.js` (one renderer per page), `app.js` (router + wiring).
- `main.ts` — the entry program: copies `app/` and `screenshots/` to
  `/output` and writes `dossier.json` with `vendor/makefun-frontend.ts`.
- `screenshots/` — real renders of the site running in a browser.

## Run it locally

```sh
# serve app/ and open http://localhost:8080
python3 -m http.server 8080 --directory app
# or: node --run serve  (if serve.ts is present)
```

## Enter it

Built for [Make the best household budget site](https://make.fun/c/best-household-budget-site-20261126-1457) on make.fun.

## License

MIT — see [LICENSE](LICENSE).
