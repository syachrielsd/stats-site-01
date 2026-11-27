// main.js — hash router and shell behaviour. Each route is a link in
// the header; the router swaps the view, redraws its charts, and keeps
// the nav state and page title in step. Works fully offline: every
// route is rendered from this app's own files.

import { viewOverview, viewEconomy, viewPeople, viewWork, viewTrade, viewSources } from './views.js';

const ROUTES = {
  '/': { view: viewOverview, title: 'Indonesia in numbers', nav: 'overview' },
  '/economy': { view: viewEconomy, title: 'Economy \u2014 growth, output and prices', nav: 'economy' },
  '/people': { view: viewPeople, title: 'People & provinces', nav: 'people' },
  '/work': { view: viewWork, title: 'Work & living \u2014 jobs, wages and poverty', nav: 'work' },
  '/trade': { view: viewTrade, title: 'Trade \u2014 exports and imports', nav: 'trade' },
  '/sources': { view: viewSources, title: 'Sources & method', nav: 'sources' },
};

function currentPath() {
  const raw = location.hash.replace(/^#/, '');
  return ROUTES[raw] ? raw : '/';
}

function render() {
  const route = ROUTES[currentPath()];
  const { html, mount } = route.view();
  document.getElementById('app').innerHTML = html;
  document.title = route.title + ' \u00B7 Nusantara in Numbers';
  document.querySelectorAll('.nav-link').forEach(a =>
    a.classList.toggle('active', a.dataset.nav === route.nav));
  window.scrollTo(0, 0);
  mount();
}

window.addEventListener('hashchange', render);
// Charts size themselves from their canvas width, so redraw on resize.
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(render, 180);
});
render();
