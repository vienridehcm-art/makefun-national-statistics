// Hand-checked checks for Viet Nam in Numbers (run: node tests/test-stats.mjs).
// Every expected value below was worked out by hand from the published
// figures in app/data.js; a failure means the site's arithmetic drifted.

import {
  gdpPerCapita, tradeBalance, meanGrowth, gdpIndex, sectorTotal, ageTotal,
  populationChange, regionsByIncome,
} from '../app/calc.js';
import { GDP_GROWTH, TRADE, REGIONS, PROVINCES } from '../app/data.js';

let failures = 0;
function check(name, actual, expected) {
  const ok = Object.is(actual, expected) || Math.abs(actual - expected) < 0.005;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: got ${actual}, expected ${expected}`);
  if (!ok) failures += 1;
}

// GDP per capita 2024: 476.4e9 / 101.0e6 = $4,716.83… -> rounds to 4,717.
check('GDP per capita 2024', Math.round(gdpPerCapita(2024)), 4717);
// GDP per capita 2015: 233e9 / 91.7e6 = $2,540.9… -> rounds to 2,541.
check('GDP per capita 2015', Math.round(gdpPerCapita(2015)), 2541);
// Trade balance 2024: 405.5 - 380.8 = 24.7 (US$ bn surplus).
check('trade balance 2024', tradeBalance(2024), 24.7);
// Trade balance 2015: 162.1 - 165.6 = -3.5 (deficit).
check('trade balance 2015', tradeBalance(2015), -3.5);
// Mean real GDP growth 2015-2024: (6.68+6.21+6.81+7.08+7.02+2.91+2.58+8.02+5.05+7.09)/10
// = 59.45/10 = 5.945, which prints as 5.94.
check('mean GDP growth 2015-2024', Number(meanGrowth().toFixed(2)), 5.94);
// GDP index: 2015 is the base (100); 2024 is 476.4/233*100 = 204.46…
check('GDP index 2015', gdpIndex()[0].value, 100);
check('GDP index 2024', Number(gdpIndex()[9].value.toFixed(2)), 204.46);
// Sector shares add to 100.0; age shares add to 100.0.
check('sector shares total', sectorTotal(), 100.0);
check('age shares total', ageTotal(), 100.0);
// Population change 2015-2024: 101.0 - 91.7 = 9.3 million.
check('population change 2015-2024', populationChange(), 9.3);
// Regions by income: South East first (7,300), Northern Midlands last (2,700).
const byIncome = regionsByIncome(REGIONS);
check('richest region', byIncome[0].name, 'South East');
check('poorest region', byIncome[byIncome.length - 1].name, 'Northern Midlands and Mountains');
// 10 provinces listed; populations add to 38.4 million (9.5+8.5+3.7+3.4+3.3+2.8+2.1+1.9+1.9+1.3).
check('province count', PROVINCES.length, 10);
check('top-10 provinces population', Number(PROVINCES.reduce((a, p) => a + p.population, 0).toFixed(1)), 38.4);
// Growth series covers 10 years, 2015-2024, and 2024 growth is 7.09.
check('growth years', GDP_GROWTH.length, 10);
check('growth 2024', GDP_GROWTH[9].pct, 7.09);
// Every trade year has exports above zero and a balance within +/-40.
check('trade rows sane', TRADE.every((r) => r.exports > 0 && Math.abs(tradeBalance(r.year)) < 40), true);

if (failures) {
  console.log(`${failures} FAILURES`);
  process.exit(1);
}
console.log('all checks passed');
