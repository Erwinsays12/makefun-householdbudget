// Page renderers: one function per section of the site. Each returns the
// HTML for its page; app.js drops it into #view and wires the controls.

import {
  CATEGORIES,
  categoryById,
  totalIncome,
  totalSpent,
  spentByCategory,
  totalPlanned,
  billsDue,
  billsPaidCount,
  nextBill,
} from './data.js';
import { fmtMoney, fmtMoney0, fmtDate, fmtDateLong, pct, esc } from './format.js';
import { donutChart, budgetBars, trendChart } from './charts.js';

function statCard(label, value, sub, tone = '') {
  return `<div class="stat-card ${tone}">
    <div class="stat-label">${esc(label)}</div>
    <div class="stat-value">${value}</div>
    <div class="stat-sub">${sub}</div>
  </div>`;
}

function sectionHead(title, blurb, link) {
  return `<div class="section-head"><div><h2>${esc(title)}</h2><p>${blurb}</p></div>${link || ''}</div>`;
}

export function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const left = income - spent;
  const planned = totalPlanned(state);
  const due = billsDue(state);
  const next = nextBill(state);
  const slices = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => ({
    label: c.name,
    value: spentByCategory(state, c.id),
    color: c.color,
  }));
  const topCats = [...slices].sort((a, b) => b.value - a.value).slice(0, 5);
  const recent = [...state.transactions].slice(0, 6);
  const topGoal = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 &middot; ${esc(state.household)}</p>
      <h1>Every dollar has a job.</h1>
      <p class="lede">Maya and Jordan bring home ${fmtMoney0(income)} this month. ${fmtMoney0(spent)} is already spoken for, so <strong>${fmtMoney0(left)} is still free</strong> — planned, not guessed.</p>
      <p class="hero-actions"><a class="btn primary" href="#/transactions">Add a transaction</a> <a class="btn" href="#/budgets">Review budgets</a></p>
    </div>
    <div class="hero-card">
      <div class="hero-card-row"><span>Money in</span><strong>${fmtMoney(income)}</strong></div>
      <div class="hero-card-row"><span>Money out</span><strong>${fmtMoney(spent)}</strong></div>
      <div class="hero-card-row total"><span>Still free to plan</span><strong>${fmtMoney(left)}</strong></div>
      <div class="hero-card-row"><span>Planned for the month</span><strong>${fmtMoney0(planned)}</strong></div>
      <div class="hero-card-row"><span>Bills still to pay</span><strong>${fmtMoney(due)}</strong></div>
    </div>
  </section>

  <section class="stats">
    ${statCard('Income', fmtMoney0(income), 'Maya $3,900 &middot; Jordan $2,950')}
    ${statCard('Spent so far', fmtMoney0(spent), pct(spent, income) + '% of income', spent > income * 0.8 ? 'warn' : '')}
    ${statCard('Left to plan', fmtMoney0(left), 'Safe to spend or save', 'good')}
    ${statCard('Bills paid', billsPaidCount(state) + ' of ' + state.bills.length, next ? 'Next: ' + esc(next.name) + ' &middot; ' + fmtDate(next.due) : 'All bills paid')}
  </section>

  <div class="grid-2">
    <section class="card">
      ${sectionHead('Where the money went', 'Spending by category, November 1&ndash;25.', '<a class="btn small" href="#/reports">Full report &rarr;</a>')}
      <div class="donut-wrap">
        ${donutChart(topCats)}
        <ul class="legend">
          ${topCats.map((c) => `<li><span class="swatch" style="background:${esc(c.color)}"></span>${esc(c.label)} <strong>${fmtMoney0(c.value)}</strong></li>`).join('')}
        </ul>
      </div>
    </section>
    <section class="card">
      ${sectionHead('Closest to the line', 'Budgets nearest their limit — act before they tip over.', '<a class="btn small" href="#/budgets">All budgets &rarr;</a>')}
      ${budgetBars(
        CATEGORIES.filter((c) => c.id !== 'savings')
          .map((c) => {
            const b = state.budgets.find((x) => x.category === c.id);
            return { label: c.name, spent: spentByCategory(state, c.id), planned: b ? b.planned : 0, color: c.color };
          })
          .sort((a, b) => b.spent / b.planned - a.spent / a.planned)
          .slice(0, 5),
      )}
      <p class="hint">Groceries are at ${pct(spentByCategory(state, 'groceries'), 700)}% with six days left — the Thanksgiving shop did it. Plan one more small shop, not a big one.</p>
    </section>
  </div>

  <div class="grid-2">
    <section class="card">
      ${sectionHead('Latest spending', 'The newest money out, most recent first.', '<a class="btn small" href="#/transactions">All transactions &rarr;</a>')}
      <ul class="tx-list">
        ${recent.map((t) => `<li><span class="tx-date">${fmtDate(t.date)}</span><span class="tx-payee">${esc(t.payee)}</span><span class="tx-cat">${esc(categoryById(t.category).name)}</span><span class="tx-amount ${t.amount < 0 ? 'out' : 'in'}">${fmtMoney(t.amount)}</span></li>`).join('')}
      </ul>
    </section>
    <section class="card">
      ${sectionHead('Goals growing', 'The family is saving toward four things at once.', '<a class="btn small" href="#/goals">All goals &rarr;</a>')}
      ${state.goals.slice(0, 3).map((g) => goalRow(g)).join('')}
      <p class="hint">Closest to done: <strong>${esc(topGoal.name)}</strong> at ${pct(topGoal.saved, topGoal.target)}% — ${fmtMoney0(topGoal.target - topGoal.saved)} to go.</p>
    </section>
  </div>`;
}

export function goalRow(g) {
  const p = pct(g.saved, g.target);
  return `<div class="goal-row">
    <div class="goal-top"><strong>${esc(g.name)}</strong><span>${fmtMoney0(g.saved)} of ${fmtMoney0(g.target)}</span></div>
    <div class="progress"><div class="progress-fill" style="width:${p}%"></div></div>
    <div class="goal-meta"><span>${p}% funded</span><span>${fmtMoney0(g.target - g.saved)} to go</span></div>
  </div>`;
}

export function renderTransactions(state, filter = {}) {
  const q = (filter.q || '').toLowerCase();
  const cat = filter.cat || 'all';
  let list = [...state.transactions];
  if (cat !== 'all') list = list.filter((t) => t.category === cat);
  if (q) list = list.filter((t) => (t.payee + ' ' + (t.note || '')).toLowerCase().includes(q));
  const income = list.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const spent = list.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);

  return `
  <section class="page-head">
    <p class="eyebrow">November 2026</p>
    <h1>Transactions</h1>
    <p class="lede">Every dollar in and out, with the story attached. Showing ${list.length} of ${state.transactions.length} &middot; in ${fmtMoney(income)} &middot; out ${fmtMoney(spent)}.</p>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date<input type="date" name="date" value="2026-11-26" required></label>
      <label>Payee / description<input type="text" name="payee" placeholder="e.g. Corner Bakery" required maxlength="80"></label>
      <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Amount ($) <span class="field-hint">negative = spending</span><input type="number" name="amount" step="0.01" placeholder="-42.50" required></label>
      <label class="wide">Note<input type="text" name="note" placeholder="What was it for?" maxlength="120"></label>
      <div class="wide"><button class="btn primary" type="submit">Add transaction</button> <span class="hint" id="add-tx-msg"></span></div>
    </form>
  </section>

  <section class="card">
    <div class="filter-row">
      <label>Category <select id="filter-cat">
        <option value="all">All categories</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}"${cat === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}
        <option value="income"${cat === 'income' ? ' selected' : ''}>Income</option>
      </select></label>
      <label>Search <input type="search" id="filter-q" placeholder="Payee or note&hellip;" value="${esc(filter.q || '')}"></label>
    </div>
    ${list.length === 0 ? '<p class="empty">Nothing matches that filter. Try clearing the search.</p>' : `
    <table class="tx-table">
      <thead><tr><th>Date</th><th>Payee</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
        ${list.map((t) => `<tr>
          <td>${fmtDate(t.date)}</td>
          <td><strong>${esc(t.payee)}</strong></td>
          <td>${esc(t.category === 'income' ? 'Income' : categoryById(t.category).name)}</td>
          <td class="muted">${esc(t.note || '')}</td>
          <td class="num ${t.amount < 0 ? 'out' : 'in'}">${fmtMoney(t.amount)}</td>
          <td><button class="btn small danger" type="button" data-delete="${esc(t.id)}">Delete</button></td>
        </tr>`).join('')}
      </tbody>
    </table>`}
  </section>`;
}

export function renderBudgets(state) {
  const rows = state.budgets.map((b) => {
    const cat = categoryById(b.category);
    const spent = spentByCategory(state, b.category);
    return { ...b, cat, spent };
  });
  const planned = totalPlanned(state);
  const spent = totalSpent(state);
  const income = totalIncome(state);

  return `
  <section class="page-head">
    <p class="eyebrow">Zero-based plan &middot; November 2026</p>
    <h1>Budgets</h1>
    <p class="lede">Every dollar of the ${fmtMoney0(income)} income is assigned a job before the month starts. Planned ${fmtMoney0(planned)} &middot; spent ${fmtMoney0(spent)} so far &middot; ${fmtMoney0(income - planned)} deliberately unassigned as breathing room.</p>
  </section>

  <section class="card">
    ${sectionHead('Budget vs actual', 'Tap + or &minus; to change a plan — the bars and totals update at once. A red bar means the plan is blown.', '')}
    <div class="budget-list">
      ${rows.map((r) => {
        const p = pct(r.spent, r.planned);
        const over = r.spent > r.planned;
        return `<div class="budget-row">
          <div class="budget-name"><span class="cat-dot" style="background:${esc(r.cat.color)}">${esc(r.cat.icon)}</span><div><strong>${esc(r.cat.name)}</strong><span class="muted">${fmtMoney(r.spent)} spent &middot; ${fmtMoney(Math.max(0, r.planned - r.spent))} left</span></div></div>
          <div class="budget-bar"><div class="progress"><div class="progress-fill${over ? ' over' : ''}" style="width:${Math.min(100, p)}%"></div></div><span class="budget-pct${over ? ' over' : ''}">${p}%</span></div>
          <div class="budget-edit">
            <button class="btn small" type="button" data-budget-down="${esc(r.category)}" aria-label="Lower ${esc(r.cat.name)} budget by $10">&minus; $10</button>
            <strong>${fmtMoney0(r.planned)}</strong>
            <button class="btn small" type="button" data-budget-up="${esc(r.category)}" aria-label="Raise ${esc(r.cat.name)} budget by $10">+ $10</button>
          </div>
        </div>`;
      }).join('')}
    </div>
    <p class="hint">Rule of thumb the Alvarez family uses: if a category passes 90% before the 25th, move money from Fun — never from Rent or Savings.</p>
  </section>

  <section class="card">
    ${sectionHead('The plan in one picture', 'Planned (pale) against spent (solid) for every category.', '')}
    ${budgetBars(rows.filter((r) => r.category !== 'savings').map((r) => ({ label: r.cat.name, spent: r.spent, planned: r.planned, color: r.cat.color })))}
  </section>`;
}

export function renderBills(state) {
  const due = billsDue(state);
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  const paid = state.bills.filter((b) => b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));

  return `
  <section class="page-head">
    <p class="eyebrow">Never miss one</p>
    <h1>Bills</h1>
    <p class="lede">${billsPaidCount(state)} of ${state.bills.length} bills paid this month. ${fmtMoney(due)} still to pay — the next one is ${unpaid.length ? esc(unpaid[0].name) + ' on ' + fmtDateLong(unpaid[0].due) : 'nothing. All caught up.'}</p>
  </section>

  <section class="card">
    <h2>Still to pay (${unpaid.length})</h2>
    ${unpaid.length === 0 ? '<p class="empty">All bills are paid. Enjoy the quiet.</p>' : `
    <ul class="bill-list">
      ${unpaid.map((b) => `<li>
        <div><strong>${esc(b.name)}</strong><span class="muted">${esc(b.recurring)} &middot; due ${fmtDateLong(b.due)}</span></div>
        <strong>${fmtMoney(b.amount)}</strong>
        <button class="btn small primary" type="button" data-bill="${esc(b.id)}">Mark paid</button>
      </li>`).join('')}
    </ul>`}
  </section>

  <section class="card">
    <h2>Paid (${paid.length})</h2>
    <ul class="bill-list paid">
      ${paid.map((b) => `<li>
        <div><strong>${esc(b.name)}</strong><span class="muted">${esc(b.recurring)} &middot; due ${fmtDateLong(b.due)}</span></div>
        <strong>${fmtMoney(b.amount)}</strong>
        <span class="paid-badge">Paid ✓</span>
        <button class="btn small" type="button" data-bill="${esc(b.id)}">Undo</button>
      </li>`).join('')}
    </ul>
    <p class="hint">Tip: pay rent and utilities on the 1st, and the month stops feeling like a surprise.</p>
  </section>`;
}

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head">
    <p class="eyebrow">Saving with a reason</p>
    <h1>Goals</h1>
    <p class="lede">${fmtMoney0(totalSaved)} saved toward ${fmtMoney0(totalTarget)} of family goals — ${pct(totalSaved, totalTarget)}% of the way there. Every goal gets a little each payday, automatically.</p>
  </section>

  <div class="grid-2">
    ${state.goals.map((g) => {
      const p = pct(g.saved, g.target);
      return `<section class="card goal-card">
        <div class="goal-top"><h2>${esc(g.name)}</h2><span class="goal-pct">${p}%</span></div>
        <div class="progress big"><div class="progress-fill" style="width:${p}%"></div></div>
        <p class="goal-amounts"><strong>${fmtMoney0(g.saved)}</strong> saved of <strong>${fmtMoney0(g.target)}</strong> &middot; ${fmtMoney0(g.target - g.saved)} to go</p>
        <p>${esc(g.note)}</p>
        <p class="goal-actions">
          <button class="btn small primary" type="button" data-goal="${esc(g.id)}" data-amount="50">Add $50</button>
          <button class="btn small" type="button" data-goal="${esc(g.id)}" data-amount="100">Add $100</button>
          <button class="btn small" type="button" data-goal="${esc(g.id)}" data-amount="25">Add $25</button>
        </p>
      </section>`;
    }).join('')}
  </div>
  <section class="card">
    <h2>How the family saves</h2>
    <p>On payday, $800 moves to the emergency fund before anything else is spent — pay yourself first. Then $250 goes to the car fund, $150 to the road trip, and $100 to the kids&rsquo; college jar. What&rsquo;s left is the month&rsquo;s spending money, and the <a href="#/budgets">budgets</a> divide it up.</p>
  </section>`;
}

export function renderReports(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const slices = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => ({
    label: c.name,
    value: spentByCategory(state, c.id),
    color: c.color,
  }));
  const sorted = [...slices].sort((a, b) => b.value - a.value);
  const biggest = sorted[0];
  const history = state.history.map((h) => ({ ...h, spent: h.month === 'Nov' ? spent : h.spent }));

  return `
  <section class="page-head">
    <p class="eyebrow">Six months in view</p>
    <h1>Reports</h1>
    <p class="lede">November is the family&rsquo;s cheapest month since June: ${fmtMoney0(spent)} spent against ${fmtMoney0(income)} earned, a ${fmtMoney0(income - spent)} surplus. The trend is going the right way.</p>
  </section>

  <div class="grid-2">
    <section class="card">
      ${sectionHead('Income vs spending', 'Green is money in, terracotta is money out, June to November.', '')}
      ${trendChart(history)}
      <p class="legend-inline"><span class="swatch" style="background:#1f4d3a"></span> Income &nbsp; <span class="swatch" style="background:#c96f3f"></span> Spending</p>
      <table class="mini-table">
        <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th></tr></thead>
        <tbody>
          ${history.map((h) => `<tr><td>${esc(h.month)}</td><td class="num">${fmtMoney0(h.income)}</td><td class="num">${fmtMoney0(h.spent)}</td><td class="num good">${fmtMoney0(h.income - h.spent)}</td></tr>`).join('')}
        </tbody>
      </table>
    </section>
    <section class="card">
      ${sectionHead('Where November went', 'Every category, biggest first.', '')}
      <div class="donut-wrap">
        ${donutChart(sorted.slice(0, 6))}
        <ul class="legend">
          ${sorted.slice(0, 6).map((c) => `<li><span class="swatch" style="background:${esc(c.color)}"></span>${esc(c.label)} <strong>${fmtMoney0(c.value)}</strong> &middot; ${pct(c.value, spent)}%</li>`).join('')}
        </ul>
      </div>
      <p class="hint">Biggest slice: <strong>${esc(biggest.label)}</strong> at ${fmtMoney0(biggest.value)} — rent is fixed, so the lever is groceries and dining out.</p>
    </section>
  </div>

  <section class="card">
    ${sectionHead('Three things to do before December', 'The numbers, turned into a short to-do list.', '')}
    <ol class="todo">
      <li><strong>Cap groceries at $650.</strong> November&rsquo;s $700 plan was nearly blown by the Thanksgiving shop; a $650 December plan leaves room for holiday baking without a blowout.</li>
      <li><strong>Move the $250 goal top-up to the 1st.</strong> It is the only bill still unpaid on the 25th — paying it with rent means it never slips.</li>
      <li><strong>Keep the surplus.</strong> ${fmtMoney0(income - spent)} is unspent this month. Send half to the emergency fund and the rest to the road trip, and December starts ahead.</li>
    </ol>
  </section>`;
}
