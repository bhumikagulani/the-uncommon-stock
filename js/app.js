/* ==========================================================================
   THE ALTERNATE EXCHANGE — App Router, Index Tape & Session Chrome
   ========================================================================== */

TAE.app = (function () {
  const routes = [
    ['overview', 'Overview'],
    ['markets', 'Markets'],
    ['ipos', 'IPOs'],
    ['funds', 'Funds & Bonds'],
    ['portfolio', 'Portfolio'],
    ['reserves', 'My Reserves']
  ];

  let toastTimer = null;

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  function syncChrome() {
    const s = TAE.engine.getState();
    const m = TAE.engine.getMetrics();
    const cashEl = document.getElementById('header-cash');
    const sessEl = document.getElementById('session-text');
    if (cashEl) cashEl.textContent = TAE.engine.inr(m.availableCash, { dec: 0 });
    if (sessEl) sessEl.textContent = `Day ${s.day} · Open`;

    const tape = document.getElementById('index-tape-inner');
    if (tape) {
      tape.innerHTML = TAE.engine.getIndices().map((idx) => `
        <span class="tape-item" data-tape-sec="${idx.sector || 'all'}">
          <span class="tape-name">${idx.name}</span>
          <span class="tape-val">${idx.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          <span class="tape-chg ${idx.changePct >= 0 ? 'up' : 'down'}">${TAE.engine.pct(idx.changePct)}</span>
        </span>
      `).join('');
      tape.querySelectorAll('[data-tape-sec]').forEach((item) => {
        item.addEventListener('click', () => {
          TAE.views.ui.marketTab = 'all';
          TAE.views.ui.marketSector = item.dataset.tapeSec;
          window.location.hash = '#markets';
        });
      });
    }
  }

  function renderRoute() {
    const raw = (window.location.hash || '#overview').replace(/^#/, '');
    const [base, param] = raw.split('/');
    const view = document.getElementById('app-view');

    const navMap = { stock: 'markets', ipo: 'ipos', fund: 'funds', bond: 'funds' };
    const active = navMap[base] || (TAE.views[base] ? base : 'overview');

    document.querySelectorAll('[data-route]').forEach((el) => {
      el.classList.toggle('active', el.dataset.route === active);
    });

    if (base === 'stock' && param) TAE.details.stock(view, param);
    else if (base === 'ipo' && param) TAE.details.ipo(view, param);
    else if (base === 'fund' && param) TAE.details.fund(view, param);
    else if (base === 'bond' && param) TAE.details.bond(view, param);
    else if (TAE.views[base]) TAE.views[base](view);
    else TAE.views.overview(view);

    document.getElementById('mobile-drawer').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function init() {
    TAE.engine.load();

    // Populate mobile drawer links
    const drawer = document.getElementById('mobile-drawer');
    drawer.innerHTML = routes.map(([r, label]) => `<a href="#${r}" class="nav-link" data-route="${r}">${label}</a>`).join('');

    document.getElementById('mobile-toggle').addEventListener('click', () => {
      drawer.classList.toggle('hidden');
    });

    document.getElementById('session-btn').addEventListener('click', () => {
      const res = TAE.engine.advanceDay();
      syncChrome();
      renderRoute();
      const extra = [];
      if (res.filled.length) extra.push(`${res.filled.length} limit filled`);
      if (res.ipoSettled.length) extra.push(`${res.ipoSettled.length} IPO settled`);
      toast(`Day ${res.day} open${extra.length ? ' · ' + extra.join(', ') : ''}.`);
    });

    window.addEventListener('hashchange', renderRoute);
    syncChrome();
    renderRoute();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { toast, syncChrome, renderRoute };
})();
