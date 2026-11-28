// Viet Nam in Numbers — the router. Five pages on hash routes, each reached
// by a link in the header; the page's own controls (year range, GDP units,
// region search and sort, CSV download) all work without a network.
//
//   #/            Overview — headline indicators and latest releases
//   #/economy     GDP, sectors, trade, inflation
//   #/people      Age structure, population, unemployment
//   #/regions     Regional comparison and the largest provinces
//   #/sources     Sources, methods, and the data download
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { overview, economy, people, regions, sources, missing, regionTable } from './views.js';
import { GDP_GROWTH, GDP_USD, POPULATION, TRADE, CPI } from './data.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

// Page state, kept across navigation so a control's choice survives a
// round trip (the year range on the overview, the GDP units on Economy,
// the search text and sort on Regions).
const state = {
  growthRange: 'all',
  gdpMode: 'usd',
  regionQuery: '',
  regionSort: 'population',
};

const ROUTES = [
  { hash: '#/', label: 'Overview', render: () => overview(state) },
  { hash: '#/economy', label: 'Economy', render: () => economy(state) },
  { hash: '#/people', label: 'People', render: () => people() },
  { hash: '#/regions', label: 'Regions', render: () => regions(state) },
  { hash: '#/sources', label: 'Sources & methods', render: () => sources() },
];

function route() {
  const hash = location.hash || '#/';
  const hit = ROUTES.find((r) => hash === r.hash || hash.startsWith(r.hash + '?'));
  return hit ?? null;
}

function render() {
  window.__shotReady = false;
  const hit = route();
  document.title = hit ? `${hit.label} | Viet Nam in Numbers` : 'Page not found | Viet Nam in Numbers';
  app.innerHTML = hit ? hit.render() : missing();
  for (const link of nav.querySelectorAll('a')) {
    link.setAttribute('aria-current', link.getAttribute('href') === (hit ? hit.hash : '') ? 'page' : 'false');
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// The CSV download: the headline series, generated in the browser from the
// site's own data. Nothing is sent anywhere.
function downloadCsv() {
  const rows = [['series', 'year', 'value', 'unit']];
  for (const r of GDP_GROWTH) rows.push(['real GDP growth', r.year, r.pct, '% a year']);
  for (const r of GDP_USD) rows.push(['GDP', r.year, r.bn, 'US$ billion']);
  for (const r of POPULATION) rows.push(['population', r.year, r.millions, 'million']);
  for (const r of TRADE) {
    rows.push(['exports of goods', r.year, r.exports, 'US$ billion']);
    rows.push(['imports of goods', r.year, r.imports, 'US$ billion']);
  }
  for (const r of CPI) rows.push(['CPI inflation', r.year, r.pct, '% a year']);
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'viet-nam-in-numbers.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// One delegated listener for every control on every page.
document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.getAttribute('data-action');
  if (action === 'growth-range') {
    state.growthRange = el.getAttribute('data-value');
    render();
  } else if (action === 'gdp-mode') {
    state.gdpMode = el.getAttribute('data-value');
    render();
  } else if (action === 'download-csv') {
    downloadCsv();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'region-search') {
    state.regionQuery = event.target.value;
    refreshRegionTable();
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'region-sort') {
    state.regionSort = event.target.value;
    refreshRegionTable();
  }
});

// Search and sort update only the table body and the count line, so typing
// never destroys the input the visitor is typing in.
function refreshRegionTable() {
  const tbody = document.getElementById('region-tbody');
  const count = document.getElementById('region-count');
  if (!tbody || !count) return;
  const { rows, count: text } = regionTable(state);
  tbody.innerHTML = rows;
  count.textContent = text;
}

window.addEventListener('hashchange', render);
render();
