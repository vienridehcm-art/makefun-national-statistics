// Small SVG charts, drawn from the data with no library and no network:
// a bar chart, a line chart and a donut. Every chart labels its values so
// the page is readable without hovering, and every number comes from data.js.

const NAVY = '#0b3d66';
const TEAL = '#0e7c7b';
const AMBER = '#d98e04';
const SLATE = '#5b6b7a';
const LIGHT = '#dce6ee';
const PALETTE = [NAVY, TEAL, AMBER, '#7a5ea8', '#c25e4b', '#4a9a4f'];

const fmt = (n, digits = 1) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Vertical bar chart. `series` is [{label, value}]; `unit` is printed on the
// top axis label; `highlight` marks one label's bar in teal.
export function barChart(series, { unit = '', highlight = null, height = 220 } = {}) {
  const w = 640;
  const h = height;
  const padL = 44;
  const padB = 28;
  const padT = 26;
  const max = Math.max(...series.map((s) => s.value));
  const min = Math.min(0, ...series.map((s) => s.value));
  const span = max - min || 1;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const slot = innerW / series.length;
  const barW = Math.min(34, slot * 0.62);
  const y = (v) => padT + innerH - ((v - min) / span) * innerH;
  const zeroY = y(0);
  const bars = series
    .map((s, i) => {
      const x = padL + i * slot + (slot - barW) / 2;
      const top = Math.min(y(s.value), zeroY);
      const bh = Math.abs(zeroY - y(s.value));
      const fill = s.label === highlight ? TEAL : NAVY;
      return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="2" fill="${fill}"/>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="${SLATE}">${fmt(s.value)}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="${SLATE}">${s.label}</text>`;
    })
    .join('');
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = min + span * f;
      return `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${w - 12}" y2="${y(v).toFixed(1)}" stroke="${LIGHT}" stroke-width="1"/>` +
        `<text x="${padL - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="${SLATE}">${fmt(v, 0)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart${unit ? ` in ${unit}` : ''}" class="chart">${grid}${bars}` +
    `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - 12}" y2="${zeroY.toFixed(1)}" stroke="${SLATE}" stroke-width="1"/>` +
    (unit ? `<text x="${padL}" y="14" font-size="11" fill="${SLATE}">${unit}</text>` : '') + `</svg>`;
}

// Line chart with a dot and a value label on every point.
export function lineChart(series, { unit = '', height = 220 } = {}) {
  const w = 640;
  const h = height;
  const padL = 48;
  const padB = 28;
  const padT = 26;
  const values = series.map((s) => s.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const innerW = w - padL - 16;
  const innerH = h - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - lo) / (hi - lo)) * innerH;
  const points = series.map((s, i) => `${x(i).toFixed(1)},${y(s.value).toFixed(1)}`).join(' ');
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = lo + (hi - lo) * f;
      return `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${w - 16}" y2="${y(v).toFixed(1)}" stroke="${LIGHT}" stroke-width="1"/>` +
        `<text x="${padL - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="${SLATE}">${fmt(v, 0)}</text>`;
    })
    .join('');
  const dots = series
    .map((s, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(s.value).toFixed(1)}" r="3.5" fill="${TEAL}"/>` +
      `<text x="${x(i).toFixed(1)}" y="${(y(s.value) - 9).toFixed(1)}" text-anchor="middle" font-size="11" fill="${SLATE}">${fmt(s.value)}</text>` +
      `<text x="${x(i).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="${SLATE}">${s.label}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart${unit ? ` in ${unit}` : ''}" class="chart">${grid}` +
    `<polyline points="${points}" fill="none" stroke="${TEAL}" stroke-width="2.5"/>${dots}` +
    (unit ? `<text x="${padL}" y="14" font-size="11" fill="${SLATE}">${unit}</text>` : '') + `</svg>`;
}

// Donut chart: `parts` is [{name, share}]. The centre shows the total.
export function donut(parts, { centre = '100%', height = 240 } = {}) {
  const size = height;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = parts.reduce((a, p) => a + p.share, 0);
  let angle = -Math.PI / 2;
  const arcs = parts
    .map((p, i) => {
      const frac = p.share / total;
      const a0 = angle;
      const a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const xi1 = cx + inner * Math.cos(a1);
      const yi1 = cy + inner * Math.sin(a1);
      const xi0 = cx + inner * Math.cos(a0);
      const yi0 = cy + inner * Math.sin(a0);
      return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
    })
    .join('');
  const legend = parts
    .map((p, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${p.name ?? p.group} — <strong>${fmt(p.share)}%</strong></li>`)
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Shares adding to 100 percent" class="donut">${arcs}` +
    `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="700" fill="${NAVY}">${centre}</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${SLATE}">of total</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

// A horizontal bar used for region comparisons: label, bar, value.
export function hbar(label, value, max, unit) {
  const pct = Math.max(2, (value / max) * 100);
  return `<div class="hbar"><span class="hbar-label">${label}</span>` +
    `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%"></span></span>` +
    `<span class="hbar-value">${value.toLocaleString('en-US')}${unit ? ` ${unit}` : ''}</span></div>`;
}
