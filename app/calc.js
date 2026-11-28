// Derived figures: everything the pages compute from data.js, kept in one
// place so the numbers on screen and the numbers in the tests come from the
// same arithmetic. All inputs are published figures from data.js.

import { GDP_USD, POPULATION, TRADE, GDP_GROWTH, SECTORS, AGE } from './data.js';

// GDP per capita in US$ for a given year: GDP (US$ bn) / population (millions)
// gives thousands of dollars, so multiply by 1,000.
export function gdpPerCapita(year) {
  const gdp = GDP_USD.find((r) => r.year === year);
  const pop = POPULATION.find((r) => r.year === year);
  if (!gdp || !pop) return null;
  return (gdp.bn * 1e9) / (pop.millions * 1e6);
}

// Trade balance (exports minus imports) in US$ billion for a year.
export function tradeBalance(year) {
  const row = TRADE.find((r) => r.year === year);
  if (!row) return null;
  return row.exports - row.imports;
}

// Mean real GDP growth over the series, in percentage points.
export function meanGrowth() {
  const sum = GDP_GROWTH.reduce((a, r) => a + r.pct, 0);
  return sum / GDP_GROWTH.length;
}

// GDP as an index with 2015 = 100, from the current-US$ series.
export function gdpIndex() {
  const base = GDP_USD[0].bn;
  return GDP_USD.map((r) => ({ label: String(r.year), value: (r.bn / base) * 100 }));
}

// Sum of shares; used to prove the sector and age splits add to 100.
export function shareTotal(parts) {
  return parts.reduce((a, p) => a + p.share, 0);
}

export function sectorTotal() {
  return shareTotal(SECTORS);
}

export function ageTotal() {
  return shareTotal(AGE);
}

// Population change over the whole series, in millions.
export function populationChange() {
  return POPULATION[POPULATION.length - 1].millions - POPULATION[0].millions;
}

// Regions sorted by GRDP per capita, highest first.
export function regionsByIncome(regions) {
  return [...regions].sort((a, b) => b.grdpPerCapita - a.grdpPerCapita);
}
