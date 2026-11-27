// data.js — every figure shown on Nusantara in Numbers, in one place.
// Each series carries its source and reference period; the Sources page
// renders the same records so a visitor can check any number on the site.
// All figures are from BPS-Statistics Indonesia (Badan Pusat Statistik)
// releases, verified against the published releases in November 2026.

export const META = {
  country: 'Indonesia',
  brand: 'Nusantara in Numbers',
  updated: '27 November 2026',
  compiler: 'Compiled from BPS-Statistics Indonesia releases; see Sources.',
};

// Headline indicators for the overview page. `delta` is the change a
// reader most wants next to the number, in plain words.
export const HEADLINES = [
  {
    id: 'population', label: 'Population', value: '284.4 million',
    detail: '284,438,800 people, mid-2025 estimate',
    delta: 'World\u2019s 4th most populous country',
    source: 'BPS, population estimate, mid-2025',
  },
  {
    id: 'growth', label: 'Economic growth', value: '+5.47%',
    detail: 'GDP growth, year on year, Q3 2026',
    delta: 'Up from +5.29% in Q2 2026',
    source: 'BPS, Berita Resmi Statistik No. 111/11/Th. XXIX, 5 Nov 2026',
  },
  {
    id: 'inflation', label: 'Inflation', value: '3.23%',
    detail: 'Consumer prices, year on year, October 2026',
    delta: 'Down from 3.28% in September 2026',
    source: 'BPS, press release, 2 Nov 2026',
  },
  {
    id: 'unemployment', label: 'Unemployment', value: '4.75%',
    detail: 'Open unemployment rate (TPT), August 2026',
    delta: 'Down from 4.85% in August 2025',
    source: 'BPS, Sakernas labour force survey, 5 Nov 2026',
  },
  {
    id: 'poverty', label: 'Poverty rate', value: '8.07%',
    detail: 'Share of people below the poverty line, March 2026',
    delta: '22.93 million people; lowest in the BPS series',
    source: 'BPS, Susenas, released 5 Aug 2026',
  },
  {
    id: 'trade', label: 'Trade surplus', value: 'US$3.36 bn',
    detail: 'Goods trade balance, September 2026',
    delta: 'Exports US$27.59 bn, imports US$24.23 bn',
    source: 'BPS, foreign trade release, 2 Nov 2026',
  },
];

// GDP growth, percent year on year, by quarter. BPS quarterly releases.
export const GDP_QUARTERS = [
  { q: 'Q1 2025', v: 4.87 }, { q: 'Q2 2025', v: 5.12 },
  { q: 'Q3 2025', v: 5.04 }, { q: 'Q4 2025', v: 5.39 },
  { q: 'Q1 2026', v: 5.61 }, { q: 'Q2 2026', v: 5.29 },
  { q: 'Q3 2026', v: 5.47 },
];

// GDP growth, percent year on year, full years. BPS annual releases.
export const GDP_YEARS = [
  { q: '2020', v: -2.07 }, { q: '2021', v: 3.70 }, { q: '2022', v: 5.31 },
  { q: '2023', v: 5.05 }, { q: '2024', v: 5.03 }, { q: '2025', v: 5.11 },
];

export const ECONOMY_FACTS = [
  { label: 'GDP at current prices, Q3 2026', value: 'Rp6,741.0 trillion', source: 'BPS, 5 Nov 2026' },
  { label: 'GDP at constant 2010 prices, Q3 2026', value: 'Rp3,633.2 trillion', source: 'BPS, 5 Nov 2026' },
  { label: 'GDP growth, Jan\u2013Sep 2026 (cumulative)', value: '+5.45%', source: 'BPS, 5 Nov 2026' },
  { label: 'GDP at current prices, full year 2025', value: 'Rp23,821.1 trillion', source: 'BPS, 5 Feb 2026' },
  { label: 'GDP per person, 2025', value: 'Rp83.7 million \u2248 US$5,083', source: 'BPS, 5 Feb 2026' },
  { label: 'Java\u2019s share of GDP, Q3 2025', value: '56.68%', source: 'BPS, 5 Nov 2025' },
  { label: 'Consumer price index, Oct 2026', value: '112.56 (2022 = 100)', source: 'BPS, 2 Nov 2026' },
  { label: 'Core inflation, Oct 2026', value: '2.56% year on year', source: 'BPS via Bank Indonesia, 2 Nov 2026' },
];

// What pushed consumer prices up, October 2026, percent year on year.
export const INFLATION_PARTS = [
  { label: 'Volatile food', v: 5.81 },
  { label: 'Food, beverages & tobacco group', v: 4.82 },
  { label: 'Administered prices', v: 3.24 },
  { label: 'Headline inflation', v: 3.23 },
  { label: 'Core inflation', v: 2.56 },
];

// Population by island group, mid-2025 estimate (persons). BPS.
export const ISLANDS = [
  { label: 'Java', v: 158079100 },
  { label: 'Sumatra', v: 62259500 },
  { label: 'Sulawesi', v: 21044800 },
  { label: 'Kalimantan', v: 17951300 },
  { label: 'Bali & Nusa Tenggara', v: 15935000 },
  { label: 'Papua', v: 5824500 },
  { label: 'Maluku', v: 3344200 },
];

// Population at each census or intercensal count (millions). BPS.
export const CENSUS = [
  { q: '1971', v: 119.2 }, { q: '1980', v: 147.5 }, { q: '1990', v: 179.4 },
  { q: '2000', v: 206.3 }, { q: '2010', v: 237.6 }, { q: '2015', v: 255.5 },
  { q: '2020', v: 270.2 }, { q: '2025', v: 284.4 },
];

// The 38 provinces: name, capital, island group, land area (km2),
// population (mid-2025 estimate, persons) and density (people per km2).
// Source: BPS mid-2025 provincial estimates.
export const PROVINCES = [
  ['Aceh', 'Banda Aceh', 'Sumatra', 56835, 5626000, 99],
  ['North Sumatra', 'Medan', 'Sumatra', 72438, 15785800, 218],
  ['West Sumatra', 'Padang', 'Sumatra', 42108, 5914300, 140],
  ['Riau', 'Pekanbaru', 'Sumatra', 89901, 6811200, 76],
  ['Jambi', 'Jambi', 'Sumatra', 49023, 3768500, 77],
  ['South Sumatra', 'Palembang', 'Sumatra', 86772, 8928500, 103],
  ['Bengkulu', 'Bengkulu', 'Sumatra', 20122, 2138000, 106],
  ['Lampung', 'Bandar Lampung', 'Sumatra', 33571, 9522900, 284],
  ['Bangka Belitung Islands', 'Pangkal Pinang', 'Sumatra', 16690, 1550800, 93],
  ['Riau Islands', 'Tanjung Pinang', 'Sumatra', 8170, 2213500, 268],
  ['Jakarta', 'Jakarta', 'Java', 662, 10678000, 16155],
  ['West Java', 'Bandung', 'Java', 37053, 50759000, 1370],
  ['Central Java', 'Semarang', 'Java', 34347, 38233900, 1113],
  ['Yogyakarta', 'Yogyakarta', 'Java', 3170, 3781500, 1193],
  ['East Java', 'Surabaya', 'Java', 48056, 42089300, 876],
  ['Banten', 'Serang', 'Java', 9356, 12537400, 1341],
  ['Bali', 'Denpasar', 'Bali & Nusa Tenggara', 5583, 4461300, 798],
  ['West Nusa Tenggara', 'Mataram', 'Bali & Nusa Tenggara', 19632, 5731100, 291],
  ['East Nusa Tenggara', 'Kupang', 'Bali & Nusa Tenggara', 46378, 5742600, 124],
  ['West Kalimantan', 'Pontianak', 'Kalimantan', 147018, 5766000, 39],
  ['Central Kalimantan', 'Palangka Raya', 'Kalimantan', 153430, 2845000, 19],
  ['South Kalimantan', 'Banjarbaru', 'Kalimantan', 37125, 4323300, 116],
  ['East Kalimantan', 'Samarinda', 'Kalimantan', 126952, 4267600, 34],
  ['North Kalimantan', 'Tanjung Selor', 'Kalimantan', 69901, 749400, 11],
  ['North Sulawesi', 'Manado', 'Sulawesi', 14488, 2721400, 188],
  ['Central Sulawesi', 'Palu', 'Sulawesi', 61497, 3156100, 51],
  ['South Sulawesi', 'Makassar', 'Sulawesi', 45324, 9563100, 211],
  ['Southeast Sulawesi', 'Kendari', 'Sulawesi', 36139, 2836700, 78],
  ['Gorontalo', 'Gorontalo', 'Sulawesi', 12025, 1242200, 103],
  ['West Sulawesi', 'Mamuju', 'Sulawesi', 16591, 1525300, 92],
  ['Maluku', 'Ambon', 'Maluku', 46134, 1970600, 43],
  ['North Maluku', 'Sofifi', 'Maluku', 31466, 1373800, 42],
  ['Papua', 'Jayapura', 'Papua', 81383, 1073600, 13],
  ['West Papua', 'Manokwari', 'Papua', 60309, 587600, 10],
  ['South Papua', 'Merauke', 'Papua', 117859, 549700, 5],
  ['Central Papua', 'Nabire', 'Papua', 61080, 1492300, 24],
  ['Highland Papua', 'Jayawijaya', 'Papua', 52509, 1484900, 29],
  ['Southwest Papua', 'Sorong', 'Papua', 39103, 636400, 16],
].map(([name, capital, island, area, pop, density]) => ({ name, capital, island, area, pop, density }));

export const PEOPLE_FACTS = [
  { label: 'Life expectancy at birth, 2026', value: '74.68 years', source: 'BPS, reported 5 Nov 2026' },
  { label: 'Provinces', value: '38', source: 'BPS, 2025' },
  { label: 'Share living on Java, mid-2025', value: '55.6%', source: 'BPS mid-2025 estimate' },
  { label: 'Largest province', value: 'West Java, 50,759,000 people', source: 'BPS mid-2025 estimate' },
  { label: 'Smallest province', value: 'South Papua, 549,700 people', source: 'BPS mid-2025 estimate' },
  { label: 'Densest province', value: 'Jakarta, 16,155 people per km\u00B2', source: 'BPS mid-2025 estimate' },
];

// Labour market, August 2026 (Sakernas). BPS release of 5 Nov 2026.
export const LABOUR_FACTS = [
  { label: 'Labour force', value: '155.37 million', source: 'BPS Sakernas, Aug 2026' },
  { label: 'People in work', value: '147.99 million', source: 'BPS Sakernas, Aug 2026' },
  { label: 'People unemployed', value: '7.38 million', source: 'BPS Sakernas, Aug 2026' },
  { label: 'Labour force participation', value: '70.33%', source: 'BPS Sakernas, Aug 2026' },
  { label: 'Average employee wage', value: 'Rp3.42 million / month', source: 'BPS Sakernas, Aug 2026' },
  { label: 'Formal workers', value: '42.07% of people in work', source: 'BPS Sakernas, Aug 2026' },
  { label: 'Informal workers', value: '57.93% of people in work', source: 'BPS Sakernas, Aug 2026' },
  { label: 'Underemployed (want more hours)', value: '12.84 million, 8.68%', source: 'BPS Sakernas, Aug 2026' },
];

// Where people work: share of employment by sector, August 2026. BPS.
export const SECTORS = [
  { label: 'Agriculture, forestry & fishing', v: 28.20 },
  { label: 'Wholesale & retail trade', v: 17.86 },
  { label: 'Manufacturing', v: 13.75 },
  { label: 'All other sectors', v: 40.19 },
];

// Poverty rate, March each year, percent of population. BPS (Susenas).
export const POVERTY = [
  { q: '2022', v: 9.54 }, { q: '2023', v: 9.36 }, { q: '2024', v: 9.03 },
  { q: '2025', v: 8.47 }, { q: '2026', v: 8.07 },
];

// Goods trade. BPS release of 2 Nov 2026 (September 2026 data).
export const TRADE_FACTS = [
  { label: 'Exports, September 2026', value: 'US$27.59 billion (+11.87% y/y)', source: 'BPS, 2 Nov 2026' },
  { label: 'Imports, September 2026', value: 'US$24.23 billion (+18.41% y/y)', source: 'BPS, 2 Nov 2026' },
  { label: 'Surplus, January\u2013September 2026', value: 'US$10.61 billion', source: 'BPS, 2 Nov 2026' },
  { label: 'Exports, January\u2013September 2026', value: 'US$221.23 billion', source: 'BPS, 2 Nov 2026' },
  { label: 'Imports, January\u2013September 2026', value: 'US$210.63 billion', source: 'BPS, 2 Nov 2026' },
  { label: 'Biggest export markets', value: 'China, United States, India', source: 'BPS, 2 Nov 2026' },
];

// Top export earners, January\u2013September 2026, US$ billions. BPS.
export const EXPORT_GOODS = [
  { label: 'Fats and oils (incl. palm oil)', v: 29.31 },
  { label: 'Mineral fuels (incl. coal)', v: 21.42 },
  { label: 'Iron and steel', v: 13.95 },
  { label: 'Nickel and nickel products', v: 9.52 },
  { label: 'Footwear', v: 4.86 },
];

// The release calendar a regular reader needs: what BPS publishes when.
export const RELEASES = [
  { date: '1 Dec 2026', what: 'Consumer prices (inflation) for November 2026 and trade for October 2026' },
  { date: '5 Jan 2027', what: 'Consumer prices for December 2026 and trade for November 2026' },
  { date: '5 Feb 2027', what: 'Economic growth for Q4 and full year 2026; labour force for November 2026' },
  { date: 'Mar 2027', what: 'Poverty and inequality from the March Susenas survey' },
];
