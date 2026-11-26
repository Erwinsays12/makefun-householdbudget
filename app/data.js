// The Alvarez family's budget data: the seed for November 2026 and the
// tiny store that keeps it in localStorage. One job: hold the truth about
// money in, money out, budgets, bills and goals — and nothing else.

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1f4d3a', icon: '\u2302' },
  { id: 'groceries', name: 'Groceries', color: '#5b8c5a', icon: '\u2756' },
  { id: 'dining', name: 'Dining out', color: '#c96f3f', icon: '\u2615' },
  { id: 'transport', name: 'Transport', color: '#3e6b8e', icon: '\u26fd' },
  { id: 'utilities', name: 'Utilities', color: '#7a6aa8', icon: '\u26a1' },
  { id: 'kids', name: 'Kids & school', color: '#b98a2f', icon: '\u270e' },
  { id: 'health', name: 'Health', color: '#b0526b', icon: '\u271a' },
  { id: 'fun', name: 'Fun & leisure', color: '#2f8f7b', icon: '\u2605' },
  { id: 'subscriptions', name: 'Subscriptions', color: '#6b7a8d', icon: '\u25b6' },
  { id: 'savings', name: 'Savings', color: '#1f4d3a', icon: '\u25cf' },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}

const SEED = {
  month: 'November 2026',
  household: 'The Alvarez Family',
  members: [
    { name: 'Maya Alvarez', role: 'Teacher', income: 3900 },
    { name: 'Jordan Alvarez', role: 'Electrician', income: 2950 },
  ],
  budgets: [
    { category: 'housing', planned: 1850 },
    { category: 'groceries', planned: 700 },
    { category: 'dining', planned: 220 },
    { category: 'transport', planned: 320 },
    { category: 'utilities', planned: 420 },
    { category: 'kids', planned: 250 },
    { category: 'health', planned: 200 },
    { category: 'fun', planned: 180 },
    { category: 'subscriptions', planned: 60 },
    { category: 'savings', planned: 800 },
  ],
  transactions: [
    { id: 't01', date: '2026-11-01', payee: 'Maya — paycheck', category: 'income', amount: 3900, note: 'Monthly salary, Lincoln Elementary' },
    { id: 't02', date: '2026-11-01', payee: 'Jordan — paycheck', category: 'income', amount: 2950, note: 'Monthly salary, BrightSpark Electric' },
    { id: 't03', date: '2026-11-01', payee: 'Maple Court Apartments', category: 'housing', amount: -1850, note: 'November rent, 2-bed' },
    { id: 't04', date: '2026-11-02', payee: 'Whole Foods Market', category: 'groceries', amount: -186.40, note: 'Weekly shop' },
    { id: 't05', date: '2026-11-03', payee: 'Shell', category: 'transport', amount: -52.10, note: 'Gas, Jordan\u2019s truck' },
    { id: 't06', date: '2026-11-04', payee: 'Netflix', category: 'subscriptions', amount: -15.49, note: 'Family movie nights' },
    { id: 't07', date: '2026-11-05', payee: 'Trader Joe\u2019s', category: 'groceries', amount: -94.75, note: 'Midweek top-up' },
    { id: 't08', date: '2026-11-06', payee: 'City Power & Light', category: 'utilities', amount: -142.30, note: 'October electric bill' },
    { id: 't09', date: '2026-11-07', payee: 'Chipotle', category: 'dining', amount: -38.20, note: 'Lunch after soccer practice' },
    { id: 't10', date: '2026-11-08', payee: 'CVS Pharmacy', category: 'health', amount: -27.60, note: 'Allergy medicine for Leo' },
    { id: 't11', date: '2026-11-09', payee: 'NorthStar Internet', category: 'utilities', amount: -79.00, note: 'Monthly broadband' },
    { id: 't12', date: '2026-11-10', payee: 'Target', category: 'kids', amount: -112.85, note: 'School supplies & winter coats' },
    { id: 't13', date: '2026-11-11', payee: 'Uber', category: 'transport', amount: -18.40, note: 'Ride to the airport' },
    { id: 't14', date: '2026-11-12', payee: 'City Water', category: 'utilities', amount: -64.20, note: 'Water & sewer' },
    { id: 't15', date: '2026-11-13', payee: 'Costco', category: 'groceries', amount: -214.60, note: 'Bulk shop: rice, chicken, paper goods' },
    { id: 't16', date: '2026-11-14', payee: 'Regal Cinemas', category: 'fun', amount: -46.00, note: 'Family movie night, 4 tickets' },
    { id: 't17', date: '2026-11-15', payee: 'IronWorks Gym', category: 'health', amount: -45.00, note: 'Family membership' },
    { id: 't18', date: '2026-11-16', payee: 'Metro Mobile', category: 'utilities', amount: -110.00, note: 'Two lines, Maya & Jordan' },
    { id: 't19', date: '2026-11-17', payee: 'Luigi\u2019s Pizza', category: 'dining', amount: -32.50, note: 'Friday pizza night' },
    { id: 't20', date: '2026-11-18', payee: 'SafeDrive Insurance', category: 'transport', amount: -168.00, note: 'Car insurance, monthly' },
    { id: 't21', date: '2026-11-19', payee: 'Spotify', category: 'subscriptions', amount: -11.99, note: 'Family plan' },
    { id: 't22', date: '2026-11-20', payee: 'Riverside Farmers Market', category: 'groceries', amount: -58.30, note: 'Vegetables & eggs' },
    { id: 't23', date: '2026-11-21', payee: 'Bright Smiles Dental', category: 'health', amount: -85.00, note: 'Leo\u2019s check-up copay' },
    { id: 't24', date: '2026-11-22', payee: 'Dog-Eared Books', category: 'fun', amount: -24.99, note: 'Maya\u2019s book club pick' },
    { id: 't25', date: '2026-11-23', payee: 'Shell', category: 'transport', amount: -48.75, note: 'Gas, family car' },
    { id: 't26', date: '2026-11-24', payee: 'Whole Foods Market', category: 'groceries', amount: -132.40, note: 'Thanksgiving groceries' },
    { id: 't27', date: '2026-11-25', payee: 'Corner Coffee', category: 'dining', amount: -12.80, note: 'Coffee with Ana' },
    { id: 't28', date: '2026-11-25', payee: 'Hearth Savings', category: 'savings', amount: -800, note: 'Automatic transfer to emergency fund' },
  ],
  bills: [
    { id: 'b01', name: 'Rent — Maple Court', amount: 1850, due: '2026-11-01', paid: true, recurring: 'Monthly' },
    { id: 'b02', name: 'Electric — City Power & Light', amount: 142.30, due: '2026-11-06', paid: true, recurring: 'Monthly' },
    { id: 'b03', name: 'Internet — NorthStar', amount: 79.00, due: '2026-11-09', paid: true, recurring: 'Monthly' },
    { id: 'b04', name: 'Water — City Water', amount: 64.20, due: '2026-11-12', paid: true, recurring: 'Monthly' },
    { id: 'b05', name: 'Phones — Metro Mobile', amount: 110.00, due: '2026-11-16', paid: true, recurring: 'Monthly' },
    { id: 'b06', name: 'Car insurance — SafeDrive', amount: 168.00, due: '2026-11-18', paid: true, recurring: 'Monthly' },
    { id: 'b07', name: 'Gym — IronWorks', amount: 45.00, due: '2026-11-15', paid: true, recurring: 'Monthly' },
    { id: 'b08', name: 'Mortgage-free goal top-up', amount: 250.00, due: '2026-11-27', paid: false, recurring: 'Monthly' },
    { id: 'b09', name: 'Streaming — Netflix', amount: 15.49, due: '2026-12-04', paid: false, recurring: 'Monthly' },
    { id: 'b10', name: 'Spotify Family', amount: 11.99, due: '2026-12-19', paid: false, recurring: 'Monthly' },
  ],
  goals: [
    { id: 'g01', name: 'Emergency fund', target: 10000, saved: 6000, note: 'Six months of essentials, for peace of mind.' },
    { id: 'g02', name: 'Summer road trip', target: 2400, saved: 1250, note: 'Two weeks down the coast in July — cabin, gas, ice cream.' },
    { id: 'g03', name: 'New car down payment', target: 8000, saved: 3400, note: 'Replace the 2014 sedan before next winter.' },
    { id: 'g04', name: 'Kids\u2019 college jar', target: 5000, saved: 900, note: 'A little each month for Leo and Nora.' },
  ],
  history: [
    { month: 'Jun', income: 6850, spent: 5210 },
    { month: 'Jul', income: 6850, spent: 5480 },
    { month: 'Aug', income: 7020, spent: 5340 },
    { month: 'Sep', income: 6850, spent: 4920 },
    { month: 'Oct', income: 6850, spent: 5195 },
    { month: 'Nov', income: 6850, spent: 4471.62 },
  ],
};

const KEY = 'hearth-budget-v1';

function freshState() {
  return JSON.parse(JSON.stringify(SEED));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return freshState();
    return parsed;
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the site still works for this visit.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  return freshState();
}

// ---- Derived figures: every page reads from these, never its own sums. ----

export function totalIncome(state) {
  return state.transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
}

export function totalSpent(state) {
  return state.transactions.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);
}

export function spentByCategory(state, categoryId) {
  return state.transactions
    .filter((t) => t.category === categoryId && t.amount < 0)
    .reduce((s, t) => s + -t.amount, 0);
}

export function totalPlanned(state) {
  return state.budgets.reduce((s, b) => s + b.planned, 0);
}

export function billsDue(state) {
  return state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
}

export function billsPaidCount(state) {
  return state.bills.filter((b) => b.paid).length;
}

export function nextBill(state) {
  const open = state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  return open[0] || null;
}

export function addTransaction(state, tx) {
  const id = 't' + String(Date.now()).slice(-6) + String(state.transactions.length);
  state.transactions.push({ ...tx, id });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, categoryId, planned) {
  const row = state.budgets.find((b) => b.category === categoryId);
  if (row) row.planned = Math.max(0, Math.round(planned));
  saveState(state);
}

export function toggleBill(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  saveState(state);
}

export function contributeToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
  saveState(state);
}
