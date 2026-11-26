// Small SVG charts, drawn by hand — no library. One job: turn numbers
// into the donut, bars and trend pictures the pages show.

import { clamp, esc } from './format.js';

// A donut of spending by category. slices: [{label, value, color}]
export function donutChart(slices, size = 220) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  let angle = -Math.PI / 2;
  const parts = [];
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const ix0 = cx + inner * Math.cos(a1);
    const iy0 = cy + inner * Math.sin(a1);
    const ix1 = cx + inner * Math.cos(a0);
    const iy1 = cy + inner * Math.sin(a0);
    parts.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix0.toFixed(1)} ${iy0.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z" fill="${esc(s.color)}"><title>${esc(s.label)}: ${Math.round(frac * 100)}%</title></path>`,
    );
    angle = a1;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category chart">${parts.join('')}</svg>`;
}

// Horizontal budget bars. rows: [{label, spent, planned, color}]
export function budgetBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.spent, r.planned)), 1);
  return rows
    .map((r) => {
      const spentW = clamp((r.spent / max) * 100, 0, 100);
      const planW = clamp((r.planned / max) * 100, 0, 100);
      const over = r.spent > r.planned;
      return `<div class="hbar-row">
        <div class="hbar-label"><span>${esc(r.label)}</span><span class="${over ? 'over' : ''}">$${r.spent.toLocaleString('en-US', { maximumFractionDigits: 0 })} of $${r.planned.toLocaleString('en-US')}</span></div>
        <div class="hbar-track"><div class="hbar-plan" style="width:${planW.toFixed(1)}%"></div><div class="hbar-spent${over ? ' over' : ''}" style="width:${spentW.toFixed(1)}%;background:${esc(r.color)}"></div></div>
      </div>`;
    })
    .join('');
}

// Monthly income vs spending columns. rows: [{month, income, spent}]
export function trendChart(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent)), 1);
  const w = 560;
  const h = 220;
  const pad = 34;
  const colW = (w - pad * 2) / rows.length;
  const bars = rows
    .map((r, i) => {
      const x = pad + i * colW + colW * 0.18;
      const bw = colW * 0.28;
      const ih = ((r.income / max) * (h - pad - 26)).toFixed(1);
      const sh = ((r.spent / max) * (h - pad - 26)).toFixed(1);
      const y0 = h - 26;
      return `<rect x="${x.toFixed(1)}" y="${(y0 - ih).toFixed(1)}" width="${bw.toFixed(1)}" height="${ih}" rx="3" fill="#1f4d3a"><title>${esc(r.month)} income $${r.income.toLocaleString('en-US')}</title></rect>
      <rect x="${(x + bw + 3).toFixed(1)}" y="${(y0 - sh).toFixed(1)}" width="${bw.toFixed(1)}" height="${sh}" rx="3" fill="#c96f3f"><title>${esc(r.month)} spent $${r.spent.toLocaleString('en-US')}</title></rect>
      <text x="${(pad + i * colW + colW / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#5c665e">${esc(r.month)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Income versus spending, last six months">${bars}</svg>`;
}
