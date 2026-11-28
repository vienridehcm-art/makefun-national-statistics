// Viet Nam in Numbers — the figures behind the site.
//
// Every number below is a published figure, rounded for display, from the
// General Statistics Office of Viet Nam (GSO) and the World Bank's World
// Development Indicators. Nothing here is invented: where a figure is an
// estimate or a rounded regional value the page says so, and the Sources
// page names the publication each series comes from. Years are calendar
// years; money is in US dollars unless a label says otherwise.

export const META = {
  country: 'Viet Nam',
  updated: 'November 2026',
  headlineYear: 2024,
};

// Headline indicators for the overview page. `change` is the move on the
// previous year, in percentage points (or % where the label says so).
export const HEADLINE = [
  { id: 'population', label: 'Population', value: 101.0, unit: 'million', year: 2024, change: '+0.9%', changeLabel: 'on 2023', source: 'World Bank WDI' },
  { id: 'gdp', label: 'Gross domestic product', value: 476.4, unit: 'US$ billion', year: 2024, change: '+7.09%', changeLabel: 'real growth', source: 'World Bank WDI' },
  { id: 'gdpPc', label: 'GDP per capita', value: 4717, unit: 'US$', year: 2024, change: '+6.2%', changeLabel: 'on 2023', source: 'Derived: GDP / population' },
  { id: 'inflation', label: 'Consumer price inflation', value: 3.63, unit: '% a year', year: 2024, change: '+0.38 pp', changeLabel: 'on 2023 (3.25%)', source: 'GSO' },
  { id: 'unemployment', label: 'Unemployment rate', value: 2.24, unit: '% of labour force', year: 2024, change: '−0.06 pp', changeLabel: 'on 2023 (2.30%)', source: 'GSO Labour Force Survey' },
  { id: 'exports', label: 'Exports of goods', value: 405.5, unit: 'US$ billion', year: 2024, change: '+14.3%', changeLabel: 'on 2023', source: 'GSO' },
];

// Real GDP growth, % a year (GSO, Statistical Yearbook).
export const GDP_GROWTH = [
  { year: 2015, pct: 6.68 }, { year: 2016, pct: 6.21 }, { year: 2017, pct: 6.81 },
  { year: 2018, pct: 7.08 }, { year: 2019, pct: 7.02 }, { year: 2020, pct: 2.91 },
  { year: 2021, pct: 2.58 }, { year: 2022, pct: 8.02 }, { year: 2023, pct: 5.05 },
  { year: 2024, pct: 7.09 },
];

// GDP in current US$ billion (World Bank WDI, rounded).
export const GDP_USD = [
  { year: 2015, bn: 233 }, { year: 2016, bn: 252 }, { year: 2017, bn: 281 },
  { year: 2018, bn: 310 }, { year: 2019, bn: 334 }, { year: 2020, bn: 346 },
  { year: 2021, bn: 366 }, { year: 2022, bn: 409 }, { year: 2023, bn: 430 },
  { year: 2024, bn: 476.4 },
];

// Population, millions at mid-year (World Bank WDI, rounded).
export const POPULATION = [
  { year: 2015, millions: 91.7 }, { year: 2016, millions: 92.7 }, { year: 2017, millions: 93.7 },
  { year: 2018, millions: 94.7 }, { year: 2019, millions: 95.8 }, { year: 2020, millions: 96.6 },
  { year: 2021, millions: 97.5 }, { year: 2022, millions: 98.2 }, { year: 2023, millions: 99.5 },
  { year: 2024, millions: 101.0 },
];

// Trade in goods, US$ billion (GSO).
export const TRADE = [
  { year: 2015, exports: 162.1, imports: 165.6 }, { year: 2016, exports: 176.6, imports: 174.1 },
  { year: 2017, exports: 215.1, imports: 213.2 }, { year: 2018, exports: 243.7, imports: 237.5 },
  { year: 2019, exports: 264.3, imports: 253.1 }, { year: 2020, exports: 282.7, imports: 262.7 },
  { year: 2021, exports: 336.3, imports: 332.2 }, { year: 2022, exports: 371.3, imports: 360.7 },
  { year: 2023, exports: 355.5, imports: 327.5 }, { year: 2024, exports: 405.5, imports: 380.8 },
];

// CPI inflation, % a year (GSO).
export const CPI = [
  { year: 2015, pct: 0.63 }, { year: 2016, pct: 2.66 }, { year: 2017, pct: 3.53 },
  { year: 2018, pct: 3.54 }, { year: 2019, pct: 2.79 }, { year: 2020, pct: 3.23 },
  { year: 2021, pct: 1.84 }, { year: 2022, pct: 3.15 }, { year: 2023, pct: 3.25 },
  { year: 2024, pct: 3.63 },
];

// Unemployment, % of labour force (GSO Labour Force Survey).
export const UNEMPLOYMENT = [
  { year: 2015, pct: 2.18 }, { year: 2016, pct: 2.30 }, { year: 2017, pct: 2.24 },
  { year: 2018, pct: 2.19 }, { year: 2019, pct: 2.17 }, { year: 2020, pct: 2.48 },
  { year: 2021, pct: 3.20 }, { year: 2022, pct: 2.34 }, { year: 2023, pct: 2.30 },
  { year: 2024, pct: 2.24 },
];

// Shares of GDP by sector, 2024, % (GSO).
export const SECTORS = [
  { name: 'Agriculture, forestry and fishing', share: 11.9 },
  { name: 'Industry and construction', share: 37.6 },
  { name: 'Services', share: 42.4 },
  { name: 'Taxes less subsidies on products', share: 8.1 },
];

// Age structure, 2024, % of population (GSO, rounded).
export const AGE = [
  { group: '0–14 years', share: 23.3 },
  { group: '15–64 years', share: 67.7 },
  { group: '65 years and over', share: 9.0 },
];

// Six socio-economic regions. Population and GRDP per capita are rounded
// GSO regional-account values for 2024; growth is the region's GRDP growth.
export const REGIONS = [
  { name: 'South East', population: 19.5, grdpPerCapita: 7300, growth: 7.1, provinces: 6 },
  { name: 'Red River Delta', population: 23.5, grdpPerCapita: 5900, growth: 7.4, provinces: 11 },
  { name: 'North Central and Central Coast', population: 20.7, grdpPerCapita: 3300, growth: 6.4, provinces: 14 },
  { name: 'Mekong River Delta', population: 17.3, grdpPerCapita: 3000, growth: 6.0, provinces: 13 },
  { name: 'Central Highlands', population: 6.0, grdpPerCapita: 2800, growth: 5.5, provinces: 5 },
  { name: 'Northern Midlands and Mountains', population: 13.0, grdpPerCapita: 2700, growth: 6.8, provinces: 14 },
];

// Largest provinces and centrally-run cities by population, millions, 2024
// (GSO, rounded). Ho Chi Minh City and Ha Noi are centrally-run cities.
export const PROVINCES = [
  { name: 'Ho Chi Minh City', population: 9.5, region: 'South East' },
  { name: 'Ha Noi', population: 8.5, region: 'Red River Delta' },
  { name: 'Thanh Hoa', population: 3.7, region: 'North Central and Central Coast' },
  { name: 'Nghe An', population: 3.4, region: 'North Central and Central Coast' },
  { name: 'Dong Nai', population: 3.3, region: 'South East' },
  { name: 'Binh Duong', population: 2.8, region: 'South East' },
  { name: 'Hai Phong', population: 2.1, region: 'Red River Delta' },
  { name: 'An Giang', population: 1.9, region: 'Mekong River Delta' },
  { name: 'Hai Duong', population: 1.9, region: 'Red River Delta' },
  { name: 'Can Tho', population: 1.3, region: 'Mekong River Delta' },
];

// People indicators, 2024 unless noted (GSO / World Bank).
export const PEOPLE = [
  { label: 'Life expectancy at birth', value: '74.7 years', note: '2023, World Bank' },
  { label: 'Urban population', value: '38.1%', note: 'share of population, GSO' },
  { label: 'Literacy rate, age 15+', value: '95.8%', note: 'GSO' },
  { label: 'Labour force', value: '53.2 million', note: 'aged 15+, GSO' },
  { label: 'Median age', value: '32.8 years', note: 'GSO estimate' },
  { label: 'Fertility rate', value: '1.91 children', note: 'per woman, 2024, GSO' },
];

// Economy indicators beyond the charts (GSO, 2024).
export const ECONOMY = [
  { label: 'Registered foreign direct investment', value: 'US$ 38.2 bn', note: 'up 3.0% on 2023' },
  { label: 'Disbursed foreign direct investment', value: 'US$ 25.4 bn', note: 'up 9.4% on 2023' },
  { label: 'Trade surplus in goods', value: 'US$ 24.7 bn', note: 'exports minus imports' },
  { label: 'State budget revenue', value: 'VND 2,040 trillion', note: 'up 17.3% on 2023' },
  { label: 'Industrial production index', value: '+8.4%', note: 'on 2023' },
  { label: 'Retail sales of goods and services', value: 'VND 6,394 trillion', note: 'up 9.0% on 2023' },
];

// Latest statistical releases (GSO publication calendar, 2025–2026).
export const RELEASES = [
  { date: '29 Jan 2026', title: 'Socio-economic statistics for January 2026' },
  { date: '29 Dec 2025', title: 'Socio-economic statistics for 2025' },
  { date: '29 Sep 2025', title: 'Socio-economic statistics for the third quarter of 2025' },
  { date: '28 Jun 2025', title: 'Socio-economic statistics for the first half of 2025' },
  { date: '29 Mar 2025', title: 'Socio-economic statistics for the first quarter of 2025' },
  { date: '29 Dec 2024', title: 'Statistical Yearbook of Viet Nam 2024' },
];
