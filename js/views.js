/* ==========================================================================
   THE ALTERNATE EXCHANGE — 6 Primary Image-Led Editorial Views
   Overview · Markets (+ Watchlist) · IPOs · Funds & Bonds · Portfolio (+ Orders) · My Reserves
   ========================================================================== */

TAE.views = (function () {
  const ui = {
    marketTab: 'all', // all | watchlist
    marketSector: 'all',
    marketSearch: '',
    marketSort: 'mktcap',
    portfolioTab: 'holdings', // holdings | orders
    fundTab: 'funds' // funds | bonds
  };

  const inr = (v, opt) => TAE.engine.inr(v, opt);
  const pct = (v) => TAE.engine.pct(v);
  const cCls = (v) => (v > 0.004 ? 'up' : (v < -0.004 ? 'down' : 'silver'));
  const emblem = (st, lg = false) => `<span class="emblem ${lg ? 'lg' : ''}" style="color:${st.accent}; border-color:${st.accent}66;">${st.monogram}</span>`;

  function hero(img, eyebrow, title, desc, figuresHTML = '', tall = false, crumbHTML = '') {
    return `
      <section class="photo-hero ${tall ? 'tall' : ''}">
        <div class="photo-hero-bg" style="background-image:url('${img}');"></div>
        <div class="photo-hero-scrim"></div>
        ${crumbHTML ? `<div class="crumb">${crumbHTML}</div>` : ''}
        <div class="photo-hero-content">
          <div>
            <div class="eyebrow">${eyebrow}</div>
            <h1 class="hero-title">${title}</h1>
            ${desc ? `<p class="hero-desc">${desc}</p>` : ''}
          </div>
          ${figuresHTML ? `<div class="hero-figures">${figuresHTML}</div>` : ''}
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     1. OVERVIEW (#overview)
     ------------------------------------------------------------------------ */
  function overview(el) {
    const s = TAE.engine.getState();
    const m = TAE.engine.getMetrics();
    const idxs = TAE.engine.getIndices();
    const lead = idxs[0];
    const movers = TAE.DATA.stocks.slice().sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)).slice(0, 6);
    const wire = [...(s.newsLog || []), ...TAE.DATA.news].slice(0, 4);

    el.innerHTML = `<div class="view-frame">
      ${hero(
        TAE.DATA.images.overview,
        `Market Open &middot; Trading Day ${s.day}`,
        'The Alternate Exchange',
        `${TAE.DATA.stocks.length} listed companies, ${TAE.DATA.ipos.length} public offerings, ${TAE.DATA.mutualFunds.length} multi-asset funds, and rated debt instruments across five sectors.`,
        `
          <div class="hero-fig">
            <span class="fig-label">${lead.name}</span>
            <span class="fig-val">${lead.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            <span class="fig-sub ${cCls(lead.changePct)}">${pct(lead.changePct)}</span>
          </div>
          <div class="hero-fig">
            <span class="fig-label">Net Account Value</span>
            <span class="fig-val gold">${inr(m.netWorth, { compact: true })}</span>
            <span class="fig-sub silver">Cash ${inr(m.availableCash, { compact: true })}</span>
          </div>
          <div class="hero-fig">
            <span class="fig-label">Total Returns</span>
            <span class="fig-val ${cCls(m.totalReturns)}">${inr(m.totalReturns, { signed: true, compact: true })}</span>
            <span class="fig-sub silver">${m.eqRows.length} equity position${m.eqRows.length === 1 ? '' : 's'}</span>
          </div>
        `,
        true
      )}

      <!-- Five Photographic Sector Entrances -->
      <section class="band">
        <div class="band-head">
          <div>
            <h2 class="band-title">Market Sectors</h2>
            <p class="band-sub">Five distinct sectors across the exchange</p>
          </div>
          <a href="#markets" class="btn btn-sm">Explore All Stocks &rarr;</a>
        </div>
        <div class="grid-5">
          ${TAE.DATA.sectors.map((sec) => {
            const idx = idxs.find((x) => x.id === sec.id);
            const cnt = TAE.DATA.stocks.filter((x) => x.sector === sec.id).length;
            return `
              <div class="photo-tile" style="background-image:url('${sec.image}');" data-go-sector="${sec.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="tag gold">${sec.indexCode}</span>
                  <span class="tag ${idx.changePct >= 0 ? 'up' : 'down'}">${pct(idx.changePct)}</span>
                </div>
                <div>
                  <div class="photo-tile-title" style="font-size:21px;">${sec.name}</div>
                  <div class="photo-tile-foot">
                    <span class="silver">${cnt} companies</span>
                    <span class="gold tabular">${idx.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Active Tape Movers + Market Wire -->
      <section class="band">
        <div class="split-2">
          <div>
            <div class="band-head" style="margin-bottom:12px;">
              <div>
                <h2 class="band-title">Session Activity</h2>
                <p class="band-sub">Most active instruments on Day ${s.day}</p>
              </div>
              <a href="#markets" class="btn btn-sm">Full Board</a>
            </div>
            <div class="table-wrap">
              <table class="ledger-table">
                <thead><tr><th>Company</th><th>Sector</th><th class="num">LTP</th><th class="num">Change</th><th class="num">Trend</th></tr></thead>
                <tbody>
                  ${movers.map((st) => `
                    <tr class="click-row" data-open-stock="${st.symbol}">
                      <td><div class="co-flex">${emblem(st)}<div><div class="co-sym">${st.symbol}</div><div class="co-name">${st.name}</div></div></div></td>
                      <td class="muted">${TAE.DATA.sectorMap[st.sector].name}</td>
                      <td class="num" style="color:var(--ivory); font-weight:600;">${inr(st.price)}</td>
                      <td class="num ${cCls(st.changePct)}" style="font-weight:600;">${pct(st.changePct)}</td>
                      <td class="num">${TAE.charts.spark(st)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div class="band-head" style="margin-bottom:6px;">
              <div>
                <h2 class="band-title">Market Wire</h2>
                <p class="band-sub">Deals, earnings &amp; disclosures</p>
              </div>
            </div>
            ${wire.map((n) => `
              <article class="wire-entry">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <span class="tag gold">${n.tag}</span>
                  <span class="dim" style="font-size:11px;">${n.date}</span>
                </div>
                <h3 class="wire-headline" style="font-size:19px;">${n.headline}</h3>
                <p class="wire-body">${n.body}</p>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    </div>`;

    el.querySelectorAll('[data-go-sector]').forEach((t) => {
      t.addEventListener('click', () => {
        ui.marketTab = 'all';
        ui.marketSector = t.dataset.goSector;
        window.location.hash = '#markets';
      });
    });
    el.querySelectorAll('[data-open-stock]').forEach((r) => {
      r.addEventListener('click', () => { window.location.hash = `#stock/${r.dataset.openStock}`; });
    });
  }

  /* ------------------------------------------------------------------------
     2. MARKETS (#markets) — Sectors, Listed Stocks & Watchlist Utility
     ------------------------------------------------------------------------ */
  function markets(el) {
    const s = TAE.engine.getState();
    const idxs = TAE.engine.getIndices();
    const baseList = ui.marketTab === 'watchlist'
      ? s.watchlist.map((sym) => TAE.DATA.stockMap[sym]).filter(Boolean)
      : TAE.DATA.stocks;

    const q = ui.marketSearch.trim().toLowerCase();
    const filtered = baseList.filter((st) => {
      const okSec = ui.marketSector === 'all' || st.sector === ui.marketSector;
      const okQ = !q || st.symbol.toLowerCase().includes(q) || st.name.toLowerCase().includes(q) || st.industry.toLowerCase().includes(q);
      return okSec && okQ;
    }).sort((a, b) => {
      if (ui.marketSort === 'price') return b.price - a.price;
      if (ui.marketSort === 'change') return b.changePct - a.changePct;
      return b.mktCapCr - a.mktCapCr;
    });

    const activeSecObj = ui.marketSector !== 'all' ? TAE.DATA.sectorMap[ui.marketSector] : null;
    const bannerImg = activeSecObj ? activeSecObj.image : TAE.DATA.images.markets;
    const bannerTitle = activeSecObj ? activeSecObj.name : 'Markets';
    const bannerDesc = activeSecObj
      ? activeSecObj.summary
      : `${TAE.DATA.stocks.length} listed entries across ${TAE.DATA.sectors.map((x) => x.name).join(', ')}.`;

    el.innerHTML = `<div class="view-frame">
      ${hero(
        bannerImg,
        activeSecObj ? `${activeSecObj.indexCode} &middot; Sector View` : 'Listed Equities &middot; Discovery Board',
        bannerTitle,
        bannerDesc,
        `
          <div class="hero-fig">
            <span class="fig-label">Listed Equities</span>
            <span class="fig-val">${TAE.DATA.stocks.length}</span>
            <span class="fig-sub silver">5 Sectors</span>
          </div>
          <div class="hero-fig">
            <span class="fig-label">Watchlist</span>
            <span class="fig-val gold">${s.watchlist.length}</span>
            <span class="fig-sub silver">Saved Instruments</span>
          </div>
        `
      )}

      <section class="band">
        <div class="tabs-row">
          <button class="chip-tab ${ui.marketTab === 'all' ? 'active' : ''}" data-mtab="all">All Equities (${TAE.DATA.stocks.length})</button>
          <button class="chip-tab ${ui.marketTab === 'watchlist' ? 'active' : ''}" data-mtab="watchlist">Watchlist (${s.watchlist.length})</button>
        </div>

        <div class="toolbar">
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button class="btn btn-sm ${ui.marketSector === 'all' ? 'btn-gold' : ''}" data-msec="all">All Sectors</button>
            ${TAE.DATA.sectors.map((sec) => `
              <button class="btn btn-sm ${ui.marketSector === sec.id ? 'btn-gold' : ''}" data-msec="${sec.id}">${sec.name}</button>
            `).join('')}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input id="mkt-search" class="field-input" type="search" placeholder="Search ticker or name..." value="${ui.marketSearch.replace(/"/g, '&quot;')}" style="width:210px;" />
            <select id="mkt-sort" class="field-select">
              <option value="mktcap" ${ui.marketSort === 'mktcap' ? 'selected' : ''}>Sort: Market Cap</option>
              <option value="price" ${ui.marketSort === 'price' ? 'selected' : ''}>Sort: Share Price</option>
              <option value="change" ${ui.marketSort === 'change' ? 'selected' : ''}>Sort: Day Change</option>
            </select>
          </div>
        </div>

        ${filtered.length === 0 ? `<div class="empty-note">${ui.marketTab === 'watchlist' ? 'No watchlisted equities match. Click the star next to any company to track it.' : 'No companies match your search.'}</div>` : `
          <div class="table-wrap">
            <table class="ledger-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Industry</th>
                  <th class="num">Price</th>
                  <th class="num">Change</th>
                  <th class="num">Market Cap</th>
                  <th>Risk</th>
                  <th class="num">Trend</th>
                  <th class="num">Save</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((st) => {
                  const saved = s.watchlist.includes(st.symbol);
                  return `
                    <tr class="click-row" data-open-stock="${st.symbol}">
                      <td><div class="co-flex">${emblem(st)}<div><div class="co-sym">${st.symbol}</div><div class="co-name">${st.name}</div></div></div></td>
                      <td class="muted">${st.industry}</td>
                      <td class="num" style="color:var(--ivory); font-weight:600;">${inr(st.price)}</td>
                      <td class="num ${cCls(st.changePct)}" style="font-weight:600;">${pct(st.changePct)}</td>
                      <td class="num">₹${st.mktCapCr.toLocaleString('en-IN')} Cr</td>
                      <td><span class="tag ${st.risk === 'Low' ? 'up' : (st.risk === 'High' ? 'down' : 'gold')}">${st.risk}</span></td>
                      <td class="num">${TAE.charts.spark(st)}</td>
                      <td class="num"><button class="star-toggle ${saved ? 'saved' : ''}" data-watch="${st.symbol}" title="Watchlist">${saved ? '&#9733;' : '&#9734;'}</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>
    </div>`;

    el.querySelectorAll('[data-mtab]').forEach((b) => b.addEventListener('click', () => { ui.marketTab = b.dataset.mtab; markets(el); }));
    el.querySelectorAll('[data-msec]').forEach((b) => b.addEventListener('click', () => { ui.marketSector = b.dataset.msec; markets(el); }));
    document.getElementById('mkt-sort').addEventListener('change', (e) => { ui.marketSort = e.target.value; markets(el); });
    const sr = document.getElementById('mkt-search');
    sr.addEventListener('input', (e) => {
      ui.marketSearch = e.target.value;
      const pos = e.target.selectionStart;
      markets(el);
      const next = document.getElementById('mkt-search');
      if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });
    el.querySelectorAll('[data-open-stock]').forEach((r) => r.addEventListener('click', (e) => {
      if (e.target.closest('[data-watch]')) return;
      window.location.hash = `#stock/${r.dataset.openStock}`;
    }));
    el.querySelectorAll('[data-watch]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const added = TAE.engine.toggleWatch(b.dataset.watch);
      TAE.app.toast(added ? `${b.dataset.watch} added to Watchlist.` : `${b.dataset.watch} removed from Watchlist.`);
      markets(el);
    }));
  }

  /* ------------------------------------------------------------------------
     3. IPOs (#ipos)
     ------------------------------------------------------------------------ */
  function ipos(el) {
    const s = TAE.engine.getState();
    const openCount = TAE.DATA.ipos.filter((x) => x.status === 'Open').length;

    el.innerHTML = `<div class="view-frame">
      ${hero(
        TAE.DATA.images.ipos,
        'Primary Offerings',
        'Initial Public Offerings',
        'New issues opening up on growth ahead, lighter days, future banter, and everything still waiting to be built.',
        `
          <div class="hero-fig"><span class="fig-label">Open Issues</span><span class="fig-val up">${openCount}</span><span class="fig-sub silver">Accepting bids</span></div>
          <div class="hero-fig"><span class="fig-label">Applications</span><span class="fig-val gold">${s.ipoApps.length}</span><span class="fig-sub silver">Submitted</span></div>
        `
      )}

      <section class="band">
        <div class="grid-2">
          ${TAE.DATA.ipos.map((ipo) => {
            const app = s.ipoApps.find((a) => a.ipoId === ipo.id);
            return `
              <article class="photo-tile" style="min-height:290px; background-image:url('${ipo.image}');" data-open-ipo="${ipo.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="tag ${ipo.status === 'Open' || ipo.status === 'Listed' ? 'up' : 'gold'}">${ipo.status}</span>
                  <span class="tag">${ipo.symbol} &middot; Sub ${ipo.subTotal}</span>
                </div>
                <div>
                  <h2 class="photo-tile-title">${ipo.name}</h2>
                  <p class="photo-tile-desc">${ipo.summary}</p>
                  <div class="photo-tile-foot">
                    <span class="silver">Band <strong>₹${ipo.priceLow}–₹${ipo.priceHigh}</strong> &middot; Lot ${ipo.lotSize} sh</span>
                    <span class="gold">${ipo.status === 'Listed' ? `Listed &middot; Trade &rarr;` : (app ? app.status.toUpperCase() : 'Inspect &amp; Apply &rarr;')}</span>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    </div>`;

    el.querySelectorAll('[data-open-ipo]').forEach((t) => {
      t.addEventListener('click', () => {
        const ipo = TAE.DATA.ipos.find((x) => x.id === t.dataset.openIpo);
        window.location.hash = (ipo && ipo.status === 'Listed') ? `#stock/${ipo.symbol}` : `#ipo/${t.dataset.openIpo}`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. FUNDS & BONDS (#funds)
     ------------------------------------------------------------------------ */
  function funds(el) {
    const s = TAE.engine.getState();

    el.innerHTML = `<div class="view-frame">
      ${hero(
        TAE.DATA.images.funds,
        'Managed Portfolios &amp; Fixed Income',
        'Funds &amp; Bonds',
        'Curated baskets pairing matching moments alongside long-term notes built to hold steady.',
        `
          <div class="hero-fig"><span class="fig-label">Mutual Funds</span><span class="fig-val">${TAE.DATA.mutualFunds.length}</span><span class="fig-sub silver">Live NAV</span></div>
          <div class="hero-fig"><span class="fig-label">Rated Bonds</span><span class="fig-val gold">${TAE.DATA.bonds.length}</span><span class="fig-sub silver">7.65% – 8.40%</span></div>
        `
      )}

      <section class="band">
        <div class="tabs-row">
          <button class="chip-tab ${ui.fundTab === 'funds' ? 'active' : ''}" data-ftab="funds">Mutual Funds (${TAE.DATA.mutualFunds.length})</button>
          <button class="chip-tab ${ui.fundTab === 'bonds' ? 'active' : ''}" data-ftab="bonds">Corporate &amp; Infra Bonds (${TAE.DATA.bonds.length})</button>
        </div>

        ${ui.fundTab === 'funds' ? `
          <div class="grid-2">
            ${TAE.DATA.mutualFunds.map((f) => {
              const held = s.mfHoldings[f.id];
              return `
                <article class="photo-tile" style="min-height:270px; background-image:url('${f.image}');" data-open-fund="${f.id}">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="tag gold">${f.category}</span>
                    <span class="tag up">1Y ${f.ret1Y}</span>
                  </div>
                  <div>
                    <h2 class="photo-tile-title">${f.name}</h2>
                    <p class="photo-tile-desc">${f.objective}</p>
                    <div class="photo-tile-foot">
                      <span class="silver">NAV <strong>₹${f.nav.toFixed(2)}</strong> &middot; Exp ${f.expense}${held ? ` &middot; Held ${held.units.toFixed(1)} u` : ''}</span>
                      <span class="gold">Open Fund &rarr;</span>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="table-wrap">
            <table class="ledger-table">
              <thead><tr><th>Bond Issue</th><th>Issuer</th><th>Rating</th><th class="num">Coupon</th><th class="num">YTM</th><th>Maturity</th><th>Schedule</th><th class="num">Action</th></tr></thead>
              <tbody>
                ${TAE.DATA.bonds.map((b) => {
                  const held = s.bondHoldings[b.id];
                  return `
                    <tr class="click-row" data-open-bond="${b.id}">
                      <td><strong style="color:var(--ivory);">${b.name}</strong>${held ? `<div class="co-name gold">Held: ${held.units} units</div>` : ''}</td>
                      <td class="muted">${b.issuer}</td>
                      <td><span class="tag gold">${b.rating}</span></td>
                      <td class="num up" style="font-weight:600;">${b.coupon}</td>
                      <td class="num gold" style="font-weight:600;">${b.ytm}</td>
                      <td class="muted">${b.maturity}</td>
                      <td class="muted">${b.schedule}</td>
                      <td class="num"><button class="btn btn-sm">Inspect</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>
    </div>`;

    el.querySelectorAll('[data-ftab]').forEach((b) => b.addEventListener('click', () => { ui.fundTab = b.dataset.ftab; funds(el); }));
    el.querySelectorAll('[data-open-fund]').forEach((t) => t.addEventListener('click', () => { window.location.hash = `#fund/${t.dataset.openFund}`; }));
    el.querySelectorAll('[data-open-bond]').forEach((r) => r.addEventListener('click', () => { window.location.hash = `#bond/${r.dataset.openBond}`; }));
  }

  /* ------------------------------------------------------------------------
     5. PORTFOLIO (#portfolio) — Holdings + Integrated Orders Utility
     ------------------------------------------------------------------------ */
  function portfolio(el) {
    const s = TAE.engine.getState();
    const m = TAE.engine.getMetrics();
    const openOrd = s.orders.filter((o) => o.status === 'OPEN').length;

    el.innerHTML = `<div class="view-frame">
      ${hero(
        TAE.DATA.images.portfolio,
        `Account Ledger &middot; Day ${s.day}`,
        'Portfolio',
        'Equities, mutual funds, rated bonds, IPO allocations, and order history reconciled in real time.',
        `
          <div class="hero-fig"><span class="fig-label">Net Worth</span><span class="fig-val gold">${inr(m.netWorth)}</span><span class="fig-sub silver">Available ${inr(m.availableCash)}</span></div>
          <div class="hero-fig"><span class="fig-label">Holdings Value</span><span class="fig-val">${inr(m.currentValue)}</span><span class="fig-sub silver">Invested ${inr(m.invested)}</span></div>
          <div class="hero-fig"><span class="fig-label">Total Returns</span><span class="fig-val ${cCls(m.totalReturns)}">${inr(m.totalReturns, { signed: true })}</span><span class="fig-sub silver">Charges ${inr(m.charges)}</span></div>
        `
      )}

      <section class="band">
        <div class="tabs-row">
          <button class="chip-tab ${ui.portfolioTab === 'holdings' ? 'active' : ''}" data-ptab="holdings">Holdings (${m.eqRows.length + m.mfRows.length + m.bondRows.length})</button>
          <button class="chip-tab ${ui.portfolioTab === 'orders' ? 'active' : ''}" data-ptab="orders">Orders (${s.orders.length}${openOrd ? ` · ${openOrd} open` : ''})</button>
        </div>

        ${ui.portfolioTab === 'holdings' ? `
          <div class="split-2">
            <div>
              ${(m.eqRows.length === 0 && m.mfRows.length === 0 && m.bondRows.length === 0 && m.ipoVal === 0) ? `
                <div class="empty-note">Your portfolio holds ₹10,00,000 in cash. Explore Markets, IPOs, or Funds &amp; Bonds to begin allocating.</div>
              ` : `
                ${m.eqRows.length ? `
                  <h3 class="band-title" style="font-size:21px; margin-bottom:10px;">Equities</h3>
                  <div class="table-wrap" style="margin-bottom:24px;">
                    <table class="ledger-table">
                      <thead><tr><th>Stock</th><th class="num">Qty</th><th class="num">Avg</th><th class="num">LTP</th><th class="num">P&amp;L</th><th class="num">Review</th></tr></thead>
                      <tbody>
                        ${m.eqRows.map((r) => `
                          <tr class="click-row" data-open-stock="${r.symbol}">
                            <td><strong style="color:var(--ivory);">${r.symbol}</strong><div class="co-name">${r.name} · Day ${r.sessionsHeld}</div></td>
                            <td class="num">${r.qty}${r.lockedQty ? ` (${r.lockedQty})` : ''}</td>
                            <td class="num">${inr(r.avgPrice)}</td>
                            <td class="num">${inr(r.ltp)}</td>
                            <td class="num ${cCls(r.pnl)}" style="font-weight:600;">${inr(r.pnl, { signed: true })}</td>
                            <td class="num"><button class="btn btn-sm" data-hold="${r.symbol}">Affirm</button></td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : ''}

                ${(m.mfRows.length || m.bondRows.length) ? `
                  <h3 class="band-title" style="font-size:21px; margin-bottom:10px;">Funds &amp; Bonds</h3>
                  <div class="table-wrap">
                    <table class="ledger-table">
                      <thead><tr><th>Instrument</th><th>Type</th><th class="num">Units</th><th class="num">Value</th></tr></thead>
                      <tbody>
                        ${m.mfRows.map((r) => `<tr class="click-row" data-open-fund="${r.id}"><td><strong style="color:var(--ivory);">${r.name}</strong></td><td><span class="tag gold">Fund</span></td><td class="num">${r.units.toFixed(2)}</td><td class="num">${inr(r.current)}</td></tr>`).join('')}
                        ${m.bondRows.map((b) => `<tr class="click-row" data-open-bond="${b.id}"><td><strong style="color:var(--ivory);">${b.name}</strong></td><td><span class="tag">${b.rating} Bond</span></td><td class="num">${b.units}</td><td class="num">${inr(b.current)}</td></tr>`).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : ''}
              `}
            </div>

            <aside class="desk-panel">
              <div class="eyebrow" style="margin-bottom:6px;">Capital Summary</div>
              <div class="kv-line"><span>Available Cash</span><strong class="gold">${inr(m.availableCash)}</strong></div>
              <div class="kv-line"><span>Blocked (Limits / IPO)</span><strong>${inr(m.lockedCash)}</strong></div>
              <div class="kv-line"><span>Equities Value</span><strong>${inr(m.eqVal)}</strong></div>
              <div class="kv-line"><span>Mutual Funds Value</span><strong>${inr(m.mfVal)}</strong></div>
              <div class="kv-line"><span>Bonds Value</span><strong>${inr(m.bondVal)}</strong></div>
              ${m.ipoVal > 0 ? `<div class="kv-line"><span>IPO Allocations</span><strong>${inr(m.ipoVal)}</strong></div>` : ''}
              <div class="kv-line"><span>Realised P&amp;L</span><strong class="${cCls(m.realised)}">${inr(m.realised, { signed: true })}</strong></div>
              <div class="kv-line"><span>Today's Equity P&amp;L</span><strong class="${cCls(m.dayPnl)}">${inr(m.dayPnl, { signed: true })}</strong></div>
              <button class="btn btn-gold btn-block" id="pf-reset-btn" style="margin-top:16px;">Reset Exchange Account</button>
            </aside>
          </div>
        ` : `
          ${s.orders.length === 0 ? `<div class="empty-note">No orders placed yet. Open any stock to execute a Market or Limit order.</div>` : `
            <div class="table-wrap">
              <table class="ledger-table">
                <thead><tr><th>Order</th><th>Symbol</th><th>Side / Type</th><th class="num">Qty</th><th class="num">Price</th><th class="num">Total</th><th>Status</th><th class="num">Action</th></tr></thead>
                <tbody>
                  ${s.orders.map((o) => `
                    <tr>
                      <td class="mono" style="font-size:11px; color:var(--ivory);">${o.id}<div class="dim">Day ${o.day}</div></td>
                      <td><a href="#stock/${o.symbol}" class="gold" style="font-weight:600;">${o.symbol}</a></td>
                      <td><span class="tag ${o.side === 'BUY' ? 'up' : 'down'}">${o.side}</span> <span class="tag">${o.type}</span></td>
                      <td class="num">${o.qty}</td>
                      <td class="num">${inr(o.status === 'OPEN' ? o.limitPrice : o.price)}</td>
                      <td class="num">${inr(o.total)}</td>
                      <td><span class="tag ${o.status === 'EXECUTED' ? 'up' : (o.status === 'OPEN' ? 'gold' : '')}">${o.status}</span></td>
                      <td class="num">${o.status === 'OPEN' ? `<button class="btn btn-sell btn-sm" data-cancel="${o.id}">Cancel</button>` : '—'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        `}
      </section>
    </div>`;

    el.querySelectorAll('[data-ptab]').forEach((b) => b.addEventListener('click', () => { ui.portfolioTab = b.dataset.ptab; portfolio(el); }));
    el.querySelectorAll('[data-open-stock]').forEach((r) => r.addEventListener('click', (e) => { if (!e.target.closest('[data-hold]')) window.location.hash = `#stock/${r.dataset.openStock}`; }));
    el.querySelectorAll('[data-open-fund]').forEach((r) => r.addEventListener('click', () => { window.location.hash = `#fund/${r.dataset.openFund}`; }));
    el.querySelectorAll('[data-open-bond]').forEach((r) => r.addEventListener('click', () => { window.location.hash = `#bond/${r.dataset.openBond}`; }));
    el.querySelectorAll('[data-hold]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      TAE.engine.reviewHold(b.dataset.hold);
      TAE.app.toast(`Position review logged for ${b.dataset.hold}.`);
    }));
    el.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', () => {
      const res = TAE.engine.cancelOrder(b.dataset.cancel);
      if (res.ok) { TAE.app.toast(`Order ${res.order.id} cancelled.`); TAE.app.syncChrome(); portfolio(el); }
    }));
    const rst = document.getElementById('pf-reset-btn');
    if (rst) rst.addEventListener('click', () => {
      if (confirm('Reset virtual account back to ₹10,00,000 and clear all holdings, orders, and reserves?')) {
        TAE.engine.reset();
        TAE.app.syncChrome();
        TAE.app.toast('Exchange account reset to ₹10,00,000.');
        portfolio(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. MY RESERVES (#reserves) — Names & Quantities ONLY (Zero explanations!)
     ------------------------------------------------------------------------ */
  function reserves(el) {
    const s = TAE.engine.getState();
    const names = TAE.rewards.NAMES;
    const total = names.reduce((acc, k) => acc + (s.reserves[k] || 0), 0);

    el.innerHTML = `<div class="view-frame">
      ${hero(
        TAE.DATA.images.reserves,
        'Secondary Account Ledger',
        'My Reserves',
        'Tracked independently of cash trading credits.',
        `<div class="hero-fig"><span class="fig-label">Combined Units</span><span class="fig-val gold">${total}</span><span class="fig-sub silver">7 Reserves</span></div>`
      )}

      <section class="band">
        <div class="reserve-row">
          ${names.map((n) => `
            <div class="reserve-cell">
              <span class="reserve-name">${n}</span>
              <span class="reserve-num">${s.reserves[n] || 0}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="band">
        <div class="band-head">
          <h2 class="band-title">Reserve History</h2>
          <span class="muted" style="font-size:12px;">${s.reserveLedger.length} entries</span>
        </div>
        ${s.reserveLedger.length === 0 ? `<div class="empty-note">No entries recorded yet.</div>` : `
          <div class="table-wrap">
            <table class="ledger-table">
              <thead><tr><th>Ref ID</th><th>Reserve</th><th class="num">Amount</th><th>Reference</th><th class="num">Session</th><th class="num">Date</th></tr></thead>
              <tbody>
                ${s.reserveLedger.map((r) => `
                  <tr>
                    <td class="mono" style="font-size:11px; color:var(--ivory);">${r.id}</td>
                    <td><span class="tag gold">${r.currency}</span></td>
                    <td class="num up" style="font-weight:600;">+${r.amount}</td>
                    <td class="silver">${r.ref}</td>
                    <td class="num muted">Day ${r.day}</td>
                    <td class="num muted">${r.date}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>
    </div>`;
  }

  return { overview, markets, ipos, funds, portfolio, reserves, hero, emblem, cCls, ui };
})();
