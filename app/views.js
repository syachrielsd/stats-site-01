// views.js — one render function per page. Each returns HTML for the
// shell's <main> and a mount() that draws its charts and wires its
// controls, so every link and control on the site does what it says.

import {
  HEADLINES, GDP_QUARTERS, GDP_YEARS, ECONOMY_FACTS, INFLATION_PARTS,
  ISLANDS, CENSUS, PROVINCES, PEOPLE_FACTS, LABOUR_FACTS, SECTORS,
  POVERTY, TRADE_FACTS, EXPORT_GOODS, RELEASES, META,
} from './data.js';
import { lineChart, barChart, hbarChart, donutChart } from './charts.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const millions = v => (v / 1e6).toFixed(1) + ' m';
const commas = v => v.toLocaleString('en-US');

function factCards(facts) {
  return `<div class="fact-grid">${facts.map(f => `
    <div class="fact"><span class="fact-label">${esc(f.label)}</span>
    <span class="fact-value">${esc(f.value)}</span>
    <span class="fact-source">Source: ${esc(f.source)}</span></div>`).join('')}</div>`;
}

function chartCard(id, title, note, source) {
  return `<figure class="chart-card"><figcaption><h3>${esc(title)}</h3>
    <p class="chart-note">${esc(note)}</p></figcaption>
    <canvas id="${id}" class="chart"></canvas>
    <p class="chart-source">Source: ${esc(source)}</p></figure>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="intro">${esc(intro)}</p>`;
}

// ---------- Overview ----------
export function viewOverview() {
  const cards = HEADLINES.map(hd => `
    <a class="kpi" href="#/${hd.id === 'population' ? 'people' : hd.id === 'growth' || hd.id === 'inflation' ? 'economy' : hd.id === 'trade' ? 'trade' : 'work'}">
      <span class="kpi-label">${esc(hd.label)}</span>
      <span class="kpi-value">${esc(hd.value)}</span>
      <span class="kpi-detail">${esc(hd.detail)}</span>
      <span class="kpi-delta">${esc(hd.delta)}</span>
      <span class="kpi-source">${esc(hd.source)}</span>
    </a>`).join('');
  const releases = RELEASES.map(r => `<li><strong>${esc(r.date)}</strong> \u2014 ${esc(r.what)}</li>`).join('');
  return {
    html: `
      <section class="hero">
        <p class="kicker">Indonesia \u00B7 Official statistics, plainly told</p>
        <h1>Indonesia in numbers</h1>
        <p class="intro">The figures people actually look up about the world\u2019s fourth most
        populous country \u2014 how many people, how fast the economy is growing, what prices,
        jobs and trade are doing \u2014 each with its source and the period it covers.
        Updated ${esc(META.updated)} from the latest BPS-Statistics Indonesia releases.</p>
      </section>
      <section class="kpi-grid">${cards}</section>
      <div class="two-col">
        ${chartCard('ov-growth', 'Economic growth is holding above 5%',
          'GDP growth, percent year on year, by quarter. Growth has stayed in a 4.9\u20135.6% band for seven quarters.',
          'BPS quarterly GDP releases, 2025\u20132026')}
        ${chartCard('ov-islands', 'More than half the country lives on Java',
          'Population by island group, mid-2025. Java holds 55.6% of all Indonesians on 6.6% of the land area.',
          'BPS population estimate, mid-2025')}
      </div>
      <section class="panel">
        <h2>What to read next</h2>
        <ul class="next-links">
          <li><a href="#/economy">Economy</a> \u2014 GDP, growth and inflation in full, with the quarterly chart.</li>
          <li><a href="#/people">People &amp; provinces</a> \u2014 all 38 provinces, searchable, with capitals and densities.</li>
          <li><a href="#/work">Work &amp; living</a> \u2014 jobs, wages, formality and the falling poverty rate.</li>
          <li><a href="#/trade">Trade</a> \u2014 exports, imports and what Indonesia sells the world.</li>
        </ul>
        <h2>Coming from BPS</h2>
        <ul class="releases">${releases}</ul>
      </section>`,
    mount() {
      const shortQ = GDP_QUARTERS.map(d => ({ q: d.q.replace(' 20', ' \u2019'), v: d.v }));
      lineChart(document.getElementById('ov-growth'), shortQ, { unit: '%', height: 250 });
      donutChart(document.getElementById('ov-islands'), ISLANDS, { center: '284.4 m', height: 250 });
    },
  };
}

// ---------- Economy ----------
export function viewEconomy() {
  return {
    html: `
      ${pageHead('Economy', 'Growth, output and prices',
        'Indonesia\u2019s economy grew 5.47% in the year to Q3 2026, the fastest third quarter since 2023, ' +
        'while inflation eased to 3.23% in October 2026 \u2014 inside Bank Indonesia\u2019s 1.5\u20133.5% target band. ' +
        'Switch the chart between quarters and full years; both series are BPS figures.')}
      <section class="panel">
        <div class="seg" role="group" aria-label="Growth chart period">
          <button id="seg-q" class="seg-btn active" type="button">By quarter</button>
          <button id="seg-y" class="seg-btn" type="button">By year</button>
        </div>
        ${chartCard('ec-growth', 'GDP growth, percent year on year',
          'Quarterly growth since Q1 2025. The 2020 full-year contraction of \u22122.07% is the only negative year in the annual view.',
          'BPS quarterly and annual GDP releases')}
      </section>
      ${factCards(ECONOMY_FACTS)}
      ${chartCard('ec-inflation', 'What is driving inflation, October 2026',
        'Year-on-year price rises by component. Volatile food prices rose fastest at 5.81%; core inflation, which strips out food and administered prices, was 2.56%. The highest provincial rate was North Sulawesi at 8.07% and the lowest Jakarta at 2.52%.',
        'BPS consumer price release, 2 Nov 2026; Bank Indonesia')}
      <section class="panel">
        <h2>How to read these numbers</h2>
        <p>Growth is measured at constant 2010 prices, so it counts real output, not price rises.
        Inflation is the change in the consumer price index (2022 = 100) over twelve months, gathered
        in 150 cities. A figure is only as good as its period: every number on this page names the
        quarter or month it describes, and the <a href="#/sources">Sources page</a> lists the release it came from.</p>
      </section>`,
    mount() {
      const cv = document.getElementById('ec-growth');
      const drawQ = () => lineChart(cv, GDP_QUARTERS, { unit: '%', height: 260 });
      drawQ();
      const bq = document.getElementById('seg-q'), by = document.getElementById('seg-y');
      bq.addEventListener('click', () => { bq.classList.add('active'); by.classList.remove('active'); drawQ(); });
      by.addEventListener('click', () => { by.classList.add('active'); bq.classList.remove('active'); barChart(cv, GDP_YEARS, { unit: '%', height: 260 }); });
      hbarChart(document.getElementById('ec-inflation'), INFLATION_PARTS, { unit: '%', colour: 2 });
    },
  };
}

// ---------- People & provinces ----------
export function viewPeople() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map(p => ({ label: p.name, v: p.pop }));
  return {
    html: `
      ${pageHead('People & provinces', '284.4 million people, 38 provinces',
        'BPS estimated 284,438,800 Indonesians at mid-2025. Three Javanese provinces \u2014 West, East and Central Java \u2014 ' +
        'hold 131.1 million people between them, while the six Papuan provinces together hold 5.8 million. ' +
        'Search the table or sort it; the chart follows the ten largest provinces.')}
      <div class="two-col">
        ${chartCard('pe-top', 'The ten largest provinces',
          'Population, mid-2025. West Java alone has more people than the 20 smallest provinces combined.',
          'BPS provincial population estimates, mid-2025')}
        ${chartCard('pe-census', 'A century of growth',
          'Population at each census and intercensal count, millions. The 2025 point is the mid-year estimate.',
          'BPS censuses 1971\u20132020, SUPAS 2015, estimate 2025')}
      </div>
      ${factCards(PEOPLE_FACTS)}
      <section class="panel">
        <h2>All 38 provinces</h2>
        <div class="table-tools">
          <label>Search <input id="prov-search" type="search" placeholder="Province or capital\u2026" autocomplete="off"></label>
          <label>Island
            <select id="prov-island">
              <option value="">All islands</option>
              ${[...new Set(PROVINCES.map(p => p.island))].map(i => `<option>${esc(i)}</option>`).join('')}
            </select>
          </label>
          <label>Sort by
            <select id="prov-sort">
              <option value="pop-desc">Population, largest first</option>
              <option value="pop-asc">Population, smallest first</option>
              <option value="density-desc">Density, highest first</option>
              <option value="name-asc">Name, A\u2013Z</option>
            </select>
          </label>
        </div>
        <p id="prov-count" class="table-count"></p>
        <div class="table-wrap"><table class="prov-table">
          <thead><tr><th>Province</th><th>Capital</th><th>Island group</th>
          <th class="num">Area (km\u00B2)</th><th class="num">Population</th><th class="num">Per km\u00B2</th><th class="num">Share</th></tr></thead>
          <tbody id="prov-body"></tbody>
        </table></div>
        <p class="chart-source">Source: BPS provincial population estimates, mid-2025. Shares are of the national total of 284,438,800.</p>
      </section>`,
    mount() {
      hbarChart(document.getElementById('pe-top'), top10, { format: millions, cycle: false, colour: 1 });
      lineChart(document.getElementById('pe-census'), CENSUS, { height: 250 });
      const body = document.getElementById('prov-body');
      const count = document.getElementById('prov-count');
      const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
      function render() {
        const q = document.getElementById('prov-search').value.trim().toLowerCase();
        const isl = document.getElementById('prov-island').value;
        const sort = document.getElementById('prov-sort').value;
        let rows = PROVINCES.filter(p =>
          (!isl || p.island === isl) &&
          (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
        rows.sort((a, b) =>
          sort === 'pop-asc' ? a.pop - b.pop :
          sort === 'density-desc' ? b.density - a.density :
          sort === 'name-asc' ? a.name.localeCompare(b.name) : b.pop - a.pop);
        body.innerHTML = rows.map(p => `<tr>
          <td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td>
          <td class="num">${commas(p.area)}</td><td class="num">${commas(p.pop)}</td>
          <td class="num">${commas(p.density)}</td><td class="num">${((p.pop / total) * 100).toFixed(1)}%</td></tr>`).join('')
          || '<tr><td colspan="7">No province matches that search.</td></tr>';
        const sum = rows.reduce((s, p) => s + p.pop, 0);
        count.textContent = `Showing ${rows.length} of 38 provinces \u00B7 ${commas(sum)} people (${((sum / total) * 100).toFixed(1)}% of Indonesia)`;
      }
      ['prov-search', 'prov-island', 'prov-sort'].forEach(id =>
        document.getElementById(id).addEventListener('input', render));
      render();
    },
  };
}

// ---------- Work & living ----------
export function viewWork() {
  return {
    html: `
      ${pageHead('Work & living', 'Jobs, wages and poverty',
        'In August 2026 the labour force was 155.37 million people and the open unemployment rate fell to 4.75%, ' +
        'its lowest August reading in the BPS series. The harder story is quality: 57.93% of workers are informal ' +
        'and 12.84 million are underemployed. Poverty, meanwhile, fell to 8.07% in March 2026.')}
      ${factCards(LABOUR_FACTS)}
      <div class="two-col">
        ${chartCard('wk-sectors', 'Where Indonesians work',
          'Share of employment by sector, August 2026. Agriculture still employs more than a quarter of all workers; the three largest sectors together employ 59.81%.',
          'BPS Sakernas, August 2026')}
        ${chartCard('wk-poverty', 'Poverty keeps falling',
          'Share of the population below the BPS poverty line each March. The March 2026 line was Rp669,235 per person per month; 22.93 million people remained below it.',
          'BPS Susenas, March each year')}
      </div>
      <section class="panel">
        <h2>What counts as a job?</h2>
        <p>BPS follows the International Labour Organization definition: anyone who worked at least one hour in the
        reference week counts as employed \u2014 though BPS notes such workers are only about 0.2% of the workforce.
        Full-time work (35 hours or more a week) covers 67.47% of people in work, or 99.85 million people.
        The average employee earned Rp3.42 million a month in August 2026. Participation is 84.16% for men and
        56.37% for women, a gap of 27.79 points that the headline rate hides.</p>
      </section>`,
    mount() {
      donutChart(document.getElementById('wk-sectors'), SECTORS, { center: '147.99 m', height: 250 });
      barChart(document.getElementById('wk-poverty'), POVERTY, { unit: '%', height: 250 });
    },
  };
}

// ---------- Trade ----------
export function viewTrade() {
  return {
    html: `
      ${pageHead('Trade', 'What Indonesia sells and buys',
        'Indonesia has run a goods trade surplus every month since May 2020. September 2026 kept the streak: ' +
        'exports of US$27.59 billion against imports of US$24.23 billion. Imports are growing faster, though, ' +
        'so the January\u2013September surplus of US$10.61 billion is well down on US$33.54 billion a year earlier.')}
      ${factCards(TRADE_FACTS)}
      ${chartCard('tr-goods', 'Top export earners, January\u2013September 2026',
        'US$ billions. Palm oil and other vegetable fats lead, followed by mineral fuels and iron and steel \u2014 the downstream products of Indonesia\u2019s nickel and coal. Non-oil and gas goods made up about 96% of all exports.',
        'BPS foreign trade release, 2 Nov 2026')}
      <section class="panel">
        <h2>September 2026 in detail</h2>
        <p>Exports rose 11.87% on a year earlier to US$27.59 billion, beating market expectations, while imports
        rose 18.41% to US$24.23 billion on machinery for data centres, electric vehicles and smelters. Trade outside
        oil and gas earned a US$5.67 billion surplus in the month, more than covering the US$2.32 billion oil and gas
        deficit. China, the United States and India remain the three biggest destinations for non-oil exports.</p>
      </section>`,
    mount() {
      hbarChart(document.getElementById('tr-goods'), EXPORT_GOODS, { unit: '', format: v => 'US$' + v.toFixed(2) + ' bn', colour: 3 });
    },
  };
}

// ---------- Sources ----------
export function viewSources() {
  const groups = [
    ['Economy', [...ECONOMY_FACTS]],
    ['People', [...PEOPLE_FACTS]],
    ['Work & living', [...LABOUR_FACTS]],
    ['Trade', [...TRADE_FACTS]],
  ];
  return {
    html: `
      ${pageHead('Sources & method', 'Where every figure comes from',
        'Every number on this site comes from BPS-Statistics Indonesia (Badan Pusat Statistik), the national ' +
        'statistics office, and names its release and reference period. Figures were checked against the published ' +
        'releases in November 2026. This site is an independent explainer: it is not BPS, and its design and words are its own.')}
      ${groups.map(([name, facts]) => `
        <section class="panel"><h2>${esc(name)}</h2>
        <ul class="source-list">${facts.map(f =>
          `<li><strong>${esc(f.label)}:</strong> ${esc(f.value)} <span class="src">(${esc(f.source)})</span></li>`).join('')}</ul>
        </section>`).join('')}
      <section class="panel">
        <h2>How BPS counts</h2>
        <p>Population figures between censuses are BPS estimates projected from the 2020 census and the 2025
        intercensal survey (SUPAS). GDP is published quarterly, about five weeks after each quarter ends, and is
        revised as more data arrives \u2014 the Q3 2026 figures are marked very provisional by BPS. Prices are
        collected monthly in 150 cities. Jobs and poverty come from household surveys (Sakernas each February and
        August; Susenas each March and September), so they describe the survey month, not the day they are published.</p>
        <p>Compiled ${esc(META.updated)}. If a figure here disagrees with a later BPS revision, the BPS release wins.</p>
      </section>`,
    mount() {},
  };
}
