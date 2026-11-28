// HTML for each page, built from the data. Every value is escaped before
// it goes into the page, and every chart is drawn from data.js by charts.js,
// so what the screenshots show is what the code computes.

import {
  HEADLINE, GDP_GROWTH, GDP_USD, POPULATION, TRADE, CPI, UNEMPLOYMENT, SECTORS, AGE,
  REGIONS, PROVINCES, PEOPLE, ECONOMY, RELEASES, META,
} from './data.js';
import { barChart, lineChart, donut, hbar } from './charts.js';
import { gdpPerCapita, tradeBalance, meanGrowth, gdpIndex, regionsByIncome } from './calc.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function kpiCard(h) {
  return `<article class="kpi"><p class="kpi-label">${esc(h.label)}</p>` +
    `<p class="kpi-value">${esc(h.value.toLocaleString('en-US'))} <span>${esc(h.unit)}</span></p>` +
    `<p class="kpi-meta">${esc(h.change)} ${esc(h.changeLabel)} · ${h.year}</p>` +
    `<p class="kpi-source">Source: ${esc(h.source)}</p></article>`;
}

function note(text) {
  return `<p class="note">${text}</p>`;
}

function section(title, body, extra = '') {
  return `<section class="card ${extra}"><h2>${title}</h2>${body}</section>`;
}

// ---- Overview: #/ -------------------------------------------------------
export function overview(state) {
  const years = state.growthRange === 'recent'
    ? GDP_GROWTH.filter((r) => r.year >= 2020)
    : GDP_GROWTH;
  const rangeButtons = `<div class="controls" role="group" aria-label="Years shown">
    <button data-action="growth-range" data-value="all" class="${state.growthRange === 'all' ? 'active' : ''}">2015–2024</button>
    <button data-action="growth-range" data-value="recent" class="${state.growthRange === 'recent' ? 'active' : ''}">2020–2024</button>
  </div>`;
  const releases = RELEASES.map(
    (r) => `<li><time>${esc(r.date)}</time> — ${esc(r.title)}</li>`,
  ).join('');
  return `<h1>Viet Nam in Numbers</h1>
<p class="lede">The country's key statistics in one place: how many people live here,
how fast the economy grows, what it trades, and how life is changing —
from the General Statistics Office and the World Bank, updated ${esc(META.updated)}.</p>
<div class="kpis">${HEADLINE.map(kpiCard).join('')}</div>
${section('Real GDP growth, % a year', rangeButtons + barChart(years.map((r) => ({ label: String(r.year), value: r.pct })), { unit: '% a year', highlight: '2024' }) +
  note(`Average growth 2015–2024: <strong>${meanGrowth().toFixed(2)}% a year</strong>. The 2020–2021 dip is the COVID-19 pandemic; 2022 rebounded to 8.02%. Source: GSO.`))}
${section('Population, millions', lineChart(POPULATION.map((r) => ({ label: String(r.year), value: r.millions })), { unit: 'millions, mid-year' }) +
  note(`Population passed 100 million in 2023 and reached <strong>101.0 million in 2024</strong>. GDP per capita in 2024 was <strong>US$ ${Math.round(gdpPerCapita(2024)).toLocaleString('en-US')}</strong>. Source: World Bank WDI.`))}
${section('Latest releases', `<ul class="releases">${releases}</ul>` +
  note('Releases follow the GSO publication calendar. See <a href="#/sources">Sources &amp; methods</a> for where each figure comes from.'))}`;
}

// ---- Economy: #/economy -------------------------------------------------
export function economy(state) {
  const gdpSeries = state.gdpMode === 'index'
    ? gdpIndex()
    : GDP_USD.map((r) => ({ label: String(r.year), value: r.bn }));
  const gdpUnit = state.gdpMode === 'index' ? 'index, 2015 = 100' : 'US$ billion, current prices';
  const toggle = `<div class="controls" role="group" aria-label="GDP units">
    <button data-action="gdp-mode" data-value="usd" class="${state.gdpMode === 'usd' ? 'active' : ''}">US$ billion</button>
    <button data-action="gdp-mode" data-value="index" class="${state.gdpMode === 'index' ? 'active' : ''}">Index, 2015 = 100</button>
  </div>`;
  const tradeRows = TRADE.slice(-5).reverse().map((r) => {
    const bal = tradeBalance(r.year);
    return `<tr><td>${r.year}</td><td>${r.exports.toFixed(1)}</td><td>${r.imports.toFixed(1)}</td><td class="${bal >= 0 ? 'pos' : 'neg'}">${bal >= 0 ? '+' : ''}${bal.toFixed(1)}</td></tr>`;
  }).join('');
  const econRows = ECONOMY.map((e) => `<tr><td>${esc(e.label)}</td><td><strong>${esc(e.value)}</strong></td><td>${esc(e.note)}</td></tr>`).join('');
  return `<h1>Economy</h1>
<p class="lede">Output, trade, prices and investment — the economy in five views, all
figures for ${META.headlineYear} unless a label says otherwise.</p>
${section('Gross domestic product', toggle + barChart(gdpSeries, { unit: gdpUnit, highlight: '2024' }) +
  note('GDP reached <strong>US$ 476.4 billion in 2024</strong>, about 2.0 times its 2015 level. Source: World Bank WDI.'))}
${section('What the economy makes, 2024', donut(SECTORS, { centre: '100%' }) +
  note('Services are the largest sector at 42.4% of GDP; industry and construction follow at 37.6%. Source: GSO.'))}
${section('Trade in goods, US$ billion', barChart(TRADE.map((r) => ({ label: String(r.year), value: r.exports })), { unit: 'exports, US$ billion', highlight: '2024' }) +
  `<table class="data"><thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead><tbody>${tradeRows}</tbody></table>` +
  note('Exports of goods were <strong>US$ 405.5 billion in 2024</strong>, against imports of US$ 380.8 billion — a surplus of <strong>US$ 24.7 billion</strong>. Source: GSO.'))}
${section('Consumer price inflation, % a year', lineChart(CPI.map((r) => ({ label: String(r.year), value: r.pct })), { unit: '% a year' }) +
  note('Inflation was <strong>3.63% in 2024</strong>, inside the National Assembly’s target of 4–4.5%. Source: GSO.'))}
${section('More economy indicators', `<table class="data"><tbody>${econRows}</tbody></table>`)}`;
}

// ---- People: #/people ---------------------------------------------------
export function people() {
  const peopleRows = PEOPLE.map((p) => `<tr><td>${esc(p.label)}</td><td><strong>${esc(p.value)}</strong></td><td>${esc(p.note)}</td></tr>`).join('');
  return `<h1>People</h1>
<p class="lede">Who lives in Viet Nam, how old they are, and how life is changing.</p>
${section('Age structure, 2024', donut(AGE, { centre: '101.0m' }) +
  note('Two in three Vietnamese are of working age (15–64). The share aged 65 and over, 9.0%, is rising as the population ages. Source: GSO.'))}
${section('Population, millions', lineChart(POPULATION.map((r) => ({ label: String(r.year), value: r.millions })), { unit: 'millions, mid-year' }) +
  note('Population grew by <strong>9.3 million between 2015 and 2024</strong>. Source: World Bank WDI.'))}
${section('Unemployment, % of labour force', lineChart(UNEMPLOYMENT.map((r) => ({ label: String(r.year), value: r.pct })), { unit: '% of labour force' }) +
  note('Unemployment was <strong>2.24% in 2024</strong>, back near its pre-pandemic level after the 2021 peak of 3.20%. Source: GSO Labour Force Survey.'))}
${section('People indicators', `<table class="data"><tbody>${peopleRows}</tbody></table>`)}`;
}

// ---- Regions: #/regions -------------------------------------------------
export function regions(state) {
  const byIncome = regionsByIncome(REGIONS);
  const maxPop = Math.max(...REGIONS.map((r) => r.population));
  const maxIncome = Math.max(...REGIONS.map((r) => r.grdpPerCapita));
  const bars = `<h3>Population, millions</h3>` +
    byIncome.map((r) => hbar(esc(r.name), r.population, maxPop, 'm')).join('') +
    `<h3>GRDP per capita, US$</h3>` +
    byIncome.map((r) => hbar(esc(r.name), r.grdpPerCapita, maxIncome, '')).join('');
  const { rows, count } = regionTable(state);
  return `<h1>Regions</h1>
<p class="lede">Six socio-economic regions and the largest provinces. Regional figures
are rounded GSO regional-account values for 2024; GRDP per capita is gross
regional domestic product per person.</p>
${section('Regions compared', bars +
  note('The South East leads on income (US$ 7,300 per person); the Red River Delta is the most populous region (23.5 million). Source: GSO.'))}
${section('Largest provinces and cities', `
<div class="controls">
  <label>Search <input id="region-search" type="search" placeholder="Province or region…" value="${esc(state.regionQuery)}" aria-label="Search provinces"></label>
  <label>Sort by
    <select id="region-sort" aria-label="Sort provinces">
      <option value="population" ${state.regionSort === 'population' ? 'selected' : ''}>Population, largest first</option>
      <option value="name" ${state.regionSort === 'name' ? 'selected' : ''}>Name, A–Z</option>
      <option value="region" ${state.regionSort === 'region' ? 'selected' : ''}>Region, A–Z</option>
    </select>
  </label>
</div>
<table class="data"><thead><tr><th>Province / city</th><th>Population, millions</th><th>Region</th></tr></thead><tbody id="region-tbody">${rows}</tbody></table>
<p class="count" id="region-count">${count}</p>` +
  note('Populations are rounded 2024 figures. Ho Chi Minh City and Ha Noi are centrally-run cities. Source: GSO.'))}`;
}

// The provinces table body and count line, recomputed from state. main.js
// calls this on search/sort input so typing never rebuilds the input itself.
export function regionTable(state) {
  const q = state.regionQuery.trim().toLowerCase();
  let provinces = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.region.toLowerCase().includes(q));
  if (state.regionSort === 'name') provinces = [...provinces].sort((a, b) => a.name.localeCompare(b.name));
  else if (state.regionSort === 'region') provinces = [...provinces].sort((a, b) => a.region.localeCompare(b.region));
  else provinces = [...provinces].sort((a, b) => b.population - a.population);
  const rows = provinces.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.population.toFixed(1)}</td><td>${esc(p.region)}</td></tr>`).join('') ||
    `<tr><td colspan="3">No province matches “${esc(state.regionQuery)}”.</td></tr>`;
  return { rows, count: `${provinces.length} of ${PROVINCES.length} places shown.` };
}

// ---- Sources: #/sources -------------------------------------------------
export function sources() {
  return `<h1>Sources &amp; methods</h1>
<p class="lede">Where every number on this site comes from, and how to reuse it.</p>
${section('Sources', `<ul class="sources">
<li><strong>General Statistics Office of Viet Nam (GSO)</strong> — Statistical Yearbook of Viet Nam 2024; monthly socio-economic statistics; Labour Force Survey. GDP growth, inflation, unemployment, trade, sector shares, regional accounts, population by province.</li>
<li><strong>World Bank, World Development Indicators</strong> — population, GDP in current US$, GDP per capita, life expectancy. Accessed November 2026.</li>
</ul>`)}
${section('Methods &amp; notes', `<ul class="sources">
<li>Figures are rounded for display; growth rates and shares are shown as published. GDP per capita is GDP divided by mid-year population.</li>
<li>Regional GRDP per capita values are rounded from GSO regional accounts and are indicative, not exact to the dollar.</li>
<li>Money is in US dollars unless a label says VND. Years are calendar years.</li>
<li>This site is an independent presentation of published public statistics. It is not affiliated with the GSO or the World Bank, and it is not an official publication.</li>
</ul>`)}
${section('Reuse the data', `<p>Download the headline series used on this site as a CSV file — the same numbers the charts draw.</p>
<p><button data-action="download-csv" class="btn">Download data (CSV)</button></p>` +
  note('The file is generated in your browser from the site’s own data; nothing is sent anywhere.'))}`;
}

export function missing() {
  return `<h1>Page not found</h1><p>This page does not exist. <a href="#/">Back to the overview</a>.</p>`;
}
