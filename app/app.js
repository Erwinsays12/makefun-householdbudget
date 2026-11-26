// Router and wiring for Hearth. One job: read the hash route, render the
// matching page, and make every control on it do what it says.

import {
  loadState,
  saveState,
  resetState,
  addTransaction,
  deleteTransaction,
  setBudget,
  toggleBill,
  contributeToGoal,
  totalIncome,
  totalSpent,
} from './data.js';
import { fmtMoney0 } from './format.js';
import {
  renderDashboard,
  renderTransactions,
  renderBudgets,
  renderBills,
  renderGoals,
  renderReports,
} from './views.js';

const view = document.getElementById('view');
const headerSafe = document.getElementById('header-safe');
let state = loadState();
let txFilter = { q: '', cat: 'all' };

function updateHeader() {
  const left = totalIncome(state) - totalSpent(state);
  headerSafe.textContent = fmtMoney0(left) + ' still free';
}

function route() {
  const hash = location.hash || '#/';
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const name = a.getAttribute('data-nav');
    const active = (path === '' && name === 'dashboard') || path === name;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (path === '' || path === 'dashboard') view.innerHTML = renderDashboard(state);
  else if (path === 'transactions') view.innerHTML = renderTransactions(state, txFilter);
  else if (path === 'budgets') view.innerHTML = renderBudgets(state);
  else if (path === 'bills') view.innerHTML = renderBills(state);
  else if (path === 'goals') view.innerHTML = renderGoals(state);
  else if (path === 'reports') view.innerHTML = renderReports(state);
  else view.innerHTML = `<section class="card"><h1>Page not found</h1><p>That page is not part of the budget. <a href="#/">Back to the dashboard</a>.</p></section>`;
  updateHeader();
  window.scrollTo(0, 0);
}

function rerender() {
  route();
}

// One delegated listener for every button on every page.
document.addEventListener('click', (e) => {
  const del = e.target.closest('[data-delete]');
  if (del) {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(state, del.getAttribute('data-delete'));
      rerender();
    }
    return;
  }
  const up = e.target.closest('[data-budget-up]');
  const down = e.target.closest('[data-budget-down]');
  if (up || down) {
    const id = (up || down).getAttribute(up ? 'data-budget-up' : 'data-budget-down');
    const row = state.budgets.find((b) => b.category === id);
    if (row) setBudget(state, id, row.planned + (up ? 10 : -10));
    rerender();
    return;
  }
  const bill = e.target.closest('[data-bill]');
  if (bill) {
    toggleBill(state, bill.getAttribute('data-bill'));
    rerender();
    return;
  }
  const goal = e.target.closest('[data-goal]');
  if (goal) {
    contributeToGoal(state, goal.getAttribute('data-goal'), Number(goal.getAttribute('data-amount')));
    rerender();
  }
});

// Forms and filters are wired after each render, because the DOM is rebuilt.
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'add-tx') return;
  e.preventDefault();
  const fd = new FormData(e.target);
  const amount = Number(fd.get('amount'));
  if (!fd.get('payee') || !Number.isFinite(amount) || amount === 0) return;
  addTransaction(state, {
    date: fd.get('date') || '2026-11-26',
    payee: String(fd.get('payee')).trim(),
    category: String(fd.get('category')),
    amount,
    note: String(fd.get('note') || '').trim(),
  });
  const msg = document.getElementById('add-tx-msg');
  if (msg) msg.textContent = 'Added.';
  rerender();
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'filter-q') {
    txFilter.q = e.target.value;
    const pos = e.target.selectionStart;
    view.innerHTML = renderTransactions(state, txFilter);
    const again = document.getElementById('filter-q');
    if (again) {
      again.focus();
      again.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'filter-cat') {
    txFilter.cat = e.target.value;
    rerender();
  }
});

document.getElementById('reset-demo').addEventListener('click', () => {
  if (window.confirm('Reset all demo data back to the original November 2026 figures?')) {
    state = resetState();
    txFilter = { q: '', cat: 'all' };
    saveState(state);
    rerender();
  }
});

window.addEventListener('hashchange', route);
route();
