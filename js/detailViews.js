/* ==========================================================================
   THE ALTERNATE EXCHANGE — Image-Led Detail Views
   Stock (#stock/SYM) · IPO (#ipo/ID) · Mutual Fund (#fund/ID) · Bond (#bond/ID)
   ========================================================================== */

TAE.details = (function () {
  const st = { iv: '3M', mode: 'line', side: 'BUY', type: 'MARKET', qty: 10, limit: null, lastSym: null };
  const inr = (v, opt) => TAE.engine.inr(v, opt);
  const pct = (v) => TAE.engine.pct(v);

  function stock(el, symbol) {
    const co = TAE.DATA.stockMap[symbol];
    if (!co) { window.location.hash = '#markets'; return; }
    const s = TAE.engine.getState();
    const sec = TAE.DATA.sectorMap[co.sector];
    const bars = TAE.charts.series(co, st.iv);
    const s52 = TAE.charts.stats52(co);
    const held = s.holdings[symbol];
    const watched = s.watchlist.includes(symbol);
    if (st.lastSym !== symbol) { st.limit = co.price; st.lastSym = symbol; }

    if (TAE.rewards) TAE.rewards.onResearch(symbol);

    const peers = TAE.DATA.stocks.filter((x) => x.sector === co.sector);
    const idx = peers.findIndex((x) => x.symbol === symbol);
    const nextPeer = peers[(idx + 1) % peers.length];

    el.innerHTML = `<div class="view-frame">
      ${TAE.views.hero(
        co.image,
        `${co.symbol} &middot; ${sec.name} &middot; ${co.industry}`,
        co.name,
        co.overview,
        `
          <div class="hero-fig">
            <span class="fig-label">Share Price</span>
            <span class="fig-val">${inr(co.price)}</span>
            <span class="fig-sub ${TAE.views.cCls(co.changePct)}">${pct(co.changePct)} today</span>
          </div>
          <div class="hero-fig">
            <span class="fig-label">52W Range</span>
            <span class="fig-val" style="font-size:22px;">₹${s52.lo52.toFixed(0)} – ₹${s52.hi52.toFixed(0)}</span>
            <span class="fig-sub silver">Mkt Cap ₹${co.mktCapCr.toLocaleString('en-IN')} Cr</span>
          </div>
        `,
        false,
        `<span><a href="#markets">&larr; Markets</a> &nbsp;/&nbsp; ${co.symbol}</span>
         <div style="display:flex; gap:12px; align-items:center;">
           <button id="sd-watch" class="btn btn-sm">${watched ? '&#9733; Watchlisted' : '&#9734; Watchlist'}</button>
           <a href="#stock/${nextPeer.symbol}" class="btn btn-sm">Next: ${nextPeer.symbol} &rarr;</a>
         </div>`
      )}

      <section class="band">
        <div class="split-2">
          <div>
            <!-- Interactive Price Chart -->
            <div class="toolbar" style="margin-bottom:8px;">
              <div style="display:flex; gap:4px;">
                ${['1D', '1W', '1M', '3M', '1Y'].map((iv) => `<button class="chip-tab ${st.iv === iv ? 'active' : ''}" data-iv="${iv}">${iv}</button>`).join('')}
              </div>
              <div style="display:flex; gap:4px;">
                <button class="chip-tab ${st.mode === 'line' ? 'active' : ''}" data-cm="line">Line</button>
                <button class="chip-tab ${st.mode === 'candle' ? 'active' : ''}" data-cm="candle">Candles</button>
              </div>
            </div>
            <div id="sd-hud" class="chart-hud"></div>
            <div id="sd-chart">${TAE.charts.renderSVG(bars, st.mode)}</div>

            <!-- Corporate Profile & History -->
            <div style="margin-top:34px; padding-top:26px; border-top:1px solid var(--line);">
              <div class="eyebrow">Business &amp; Origins &middot; Est. ${co.founded}</div>
              <h2 class="band-title" style="margin-bottom:10px;">Company Profile</h2>
              <p class="silver" style="line-height:1.68; margin-bottom:10px;">${co.model}</p>
              <p class="serif" style="font-size:19px; font-style:italic; color:var(--champagne); line-height:1.5; border-left:2px solid var(--line-gold); padding-left:14px; margin:16px 0;">${co.history}</p>
              <div class="muted" style="font-size:12px;">Leadership: ${co.founders}</div>

              <div class="grid-4" style="margin-top:22px;">
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>Revenue</span><strong>${co.revenue}</strong></div>
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>Net Profit</span><strong class="up">${co.profit}</strong></div>
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>Growth &middot; Margin</span><strong>${co.growth} / ${co.margin}</strong></div>
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>P/E &middot; ROE</span><strong>${co.pe}x / ${co.roe}</strong></div>
              </div>
              <div class="grid-4" style="margin-top:6px;">
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>EPS</span><strong>₹${Number(co.eps).toFixed(2)}</strong></div>
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>Debt / Equity</span><strong>${co.debtEq}</strong></div>
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>Dividend Yield</span><strong>${co.divYield}</strong></div>
                <div class="kv-line" style="flex-direction:column; align-items:flex-start;"><span>Risk Class</span><strong class="gold">${co.risk}</strong></div>
              </div>

              ${co.strategy ? `<p class="silver" style="font-size:13px; line-height:1.6; margin-top:16px;"><strong style="color:var(--ivory);">Growth Strategy:</strong> ${co.strategy}</p>` : ''}
              ${co.risks ? `<p class="muted" style="font-size:13px; line-height:1.6; margin-top:8px;"><strong class="down">Key Risks:</strong> ${co.risks}</p>` : ''}

              ${co.quarters && co.quarters.length ? `
                <h3 class="band-title" style="font-size:21px; margin:24px 0 8px;">Quarterly Financials</h3>
                <div class="table-wrap">
                  <table class="ledger-table">
                    <thead><tr><th>Quarter</th><th class="num">Revenue</th><th class="num">PAT</th></tr></thead>
                    <tbody>
                      ${co.quarters.map((q) => `
                        <tr>
                          <td class="silver">${q.q}</td>
                          <td class="num">${q.rev}</td>
                          <td class="num up" style="font-weight:600;">${q.pat}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              ` : ''}

              <h3 class="band-title" style="font-size:21px; margin:26px 0 8px;">Recent Announcements</h3>
              ${co.announcements.map((a) => `
                <div class="wire-entry" style="padding:11px 0;">
                  <div style="display:flex; gap:10px; align-items:center;"><span class="tag gold">${a.tag}</span><span class="dim" style="font-size:11px;">${a.date}</span></div>
                  <p class="silver" style="font-size:12.5px; margin-top:4px;">${a.text}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Execution Desk -->
          <aside class="desk-panel" style="position:sticky; top:112px;">
            <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:14px;">
              <div>
                <div class="eyebrow" style="margin-bottom:2px;">Execution Desk</div>
                <h2 class="serif" style="font-size:24px; color:var(--ivory);">${co.symbol}</h2>
              </div>
              <span class="gold tabular" style="font-size:12px;">Avail. ${inr(s.cash - s.lockedCash)}</span>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
              <button class="btn ${st.side === 'BUY' ? 'btn-buy' : ''}" id="sd-buy">BUY</button>
              <button class="btn ${st.side === 'SELL' ? 'btn-sell' : ''}" id="sd-sell">SELL</button>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px;">
              <button class="btn btn-sm ${st.type === 'MARKET' ? 'btn-gold' : ''}" id="sd-mkt">Market</button>
              <button class="btn btn-sm ${st.type === 'LIMIT' ? 'btn-gold' : ''}" id="sd-lim">Limit</button>
            </div>

            <div style="margin-bottom:10px;">
              <label class="fig-label" style="display:flex; justify-content:space-between; margin-bottom:4px;"><span>Quantity</span><span>${st.side === 'SELL' ? `Owned: ${held ? held.qty - (held.lockedQty || 0) : 0}` : 'Shares'}</span></label>
              <input id="sd-qty" class="field-input tabular" style="width:100%;" type="number" min="1" step="1" value="${st.qty}" />
            </div>

            ${st.type === 'LIMIT' ? `
              <div style="margin-bottom:10px;">
                <label class="fig-label" style="display:block; margin-bottom:4px;">Limit Price (₹)</label>
                <input id="sd-limp" class="field-input tabular" style="width:100%;" type="number" min="0.05" step="0.05" value="${st.limit}" />
              </div>
            ` : ''}

            <div id="sd-sum" style="margin:12px 0;"></div>

            <button id="sd-exec" class="btn btn-block ${st.side === 'BUY' ? 'btn-buy' : 'btn-sell'}"></button>
            ${held ? `<div class="muted" style="text-align:center; font-size:11px; margin-top:10px;">Position: ${held.qty} sh @ ${inr(held.avgPrice)}</div>` : ''}
          </aside>
        </div>
      </section>
    </div>`;

    TAE.charts.bindHover(document.getElementById('sd-chart'), bars, document.getElementById('sd-hud'));

    const updateSum = () => {
      const pv = TAE.engine.previewOrder(symbol, st.side, st.type, st.qty, st.limit);
      document.getElementById('sd-sum').innerHTML = `
        <div class="kv-line"><span>Order Value</span><strong>${inr(pv.gross)}</strong></div>
        <div class="kv-line"><span>Est. Charges</span><strong>${inr(pv.charges.total)}</strong></div>
        <div class="kv-line"><span>${st.side === 'BUY' ? 'Total Debit' : 'Est. Credit'}</span><strong class="gold">${inr(st.side === 'BUY' ? pv.netOutlay : pv.netProceeds)}</strong></div>
      `;
      const btn = document.getElementById('sd-exec');
      btn.disabled = !pv.valid;
      btn.textContent = pv.valid ? `${st.type === 'LIMIT' ? 'Place Limit ' : ''}${st.side} ${pv.qty} ${symbol}` : (st.side === 'BUY' ? 'Insufficient Cash' : 'Insufficient Shares');
    };
    updateSum();

    el.querySelectorAll('[data-iv]').forEach((b) => b.addEventListener('click', () => { st.iv = b.dataset.iv; stock(el, symbol); }));
    el.querySelectorAll('[data-cm]').forEach((b) => b.addEventListener('click', () => { st.mode = b.dataset.cm; stock(el, symbol); }));
    document.getElementById('sd-watch').onclick = () => { const a = TAE.engine.toggleWatch(symbol); TAE.app.toast(a ? `${symbol} watchlisted.` : `${symbol} removed.`); stock(el, symbol); };
    document.getElementById('sd-buy').onclick = () => { st.side = 'BUY'; stock(el, symbol); };
    document.getElementById('sd-sell').onclick = () => { st.side = 'SELL'; stock(el, symbol); };
    document.getElementById('sd-mkt').onclick = () => { st.type = 'MARKET'; stock(el, symbol); };
    document.getElementById('sd-lim').onclick = () => { st.type = 'LIMIT'; st.limit = co.price; stock(el, symbol); };
    document.getElementById('sd-qty').addEventListener('input', (e) => { st.qty = Math.max(0, Math.floor(Number(e.target.value) || 0)); updateSum(); });
    const lp = document.getElementById('sd-limp');
    if (lp) lp.addEventListener('input', (e) => { st.limit = Math.max(0, Number(e.target.value) || 0); updateSum(); });

    document.getElementById('sd-exec').onclick = () => {
      const res = TAE.engine.placeOrder({ symbol, side: st.side, type: st.type, qty: st.qty, limitPrice: st.limit });
      if (!res.ok) { TAE.app.toast(res.error); return; }
      TAE.app.toast(res.filled ? `Executed ${res.order.side} ${res.order.qty} ${symbol} @ ${inr(res.order.price)}.` : `Limit order queued @ ${inr(res.order.limitPrice)}.`);
      TAE.app.syncChrome();
      stock(el, symbol);
    };
  }

  function ipo(el, ipoId) {
    const item = TAE.DATA.ipos.find((x) => x.id === ipoId);
    if (!item) { window.location.hash = '#ipos'; return; }
    const s = TAE.engine.getState();
    const app = s.ipoApps.find((a) => a.ipoId === item.id);

    el.innerHTML = `<div class="view-frame">
      ${TAE.views.hero(
        item.image,
        `${item.symbol} &middot; ${item.status} Offering`,
        item.name,
        item.summary,
        `
          <div class="hero-fig"><span class="fig-label">Price Band</span><span class="fig-val">₹${item.priceLow}–₹${item.priceHigh}</span><span class="fig-sub silver">Lot: ${item.lotSize} shares</span></div>
          <div class="hero-fig"><span class="fig-label">Subscription</span><span class="fig-val gold">${item.subTotal}</span><span class="fig-sub silver">Issue ₹${item.issueSizeCr} Cr</span></div>
        `,
        false,
        `<span><a href="#ipos">&larr; IPOs</a> &nbsp;/&nbsp; ${item.symbol}</span>`
      )}

      <section class="band">
        <div class="split-2">
          <div>
            <h2 class="band-title" style="margin-bottom:10px;">Financial Profile &amp; Prospects</h2>
            ${item.founders ? `<p class="silver" style="margin-bottom:10px;"><strong>Founders:</strong> ${item.founders}</p>` : ''}
            <p class="silver" style="margin-bottom:10px;"><strong>Financials:</strong> ${item.financials}</p>
            ${item.projection ? `<p class="silver" style="margin-bottom:10px;"><strong>Projections:</strong> ${item.projection}</p>` : ''}
            <p class="silver" style="margin-bottom:10px;"><strong>Growth Outlook:</strong> ${item.growth}</p>
            <p class="muted" style="margin-bottom:16px;"><strong class="down">Key Risks:</strong> ${item.risks}</p>
            <div class="kv-line"><span>Issue Window</span><strong>${item.openDate} – ${item.closeDate}</strong></div>
            <div class="kv-line"><span>Retail / QIB Subscription</span><strong>${item.subRetail} / ${item.subQib}</strong></div>
          </div>

          <aside class="desk-panel">
            <div class="eyebrow">IPO Application</div>
            ${item.status === 'Listed' ? `
              <div class="tag up" style="margin-top:8px;">LISTED &middot; NOW TRADING</div>
              ${app && app.listPrice ? `<div class="muted" style="font-size:12px; margin-top:10px;">Allotted ${app.shares} sh @ ${inr(app.bidPrice)} &middot; Listed @ ${inr(app.listPrice)}</div>` : ''}
              <a href="#stock/${item.symbol}" class="btn btn-buy btn-block" style="margin-top:14px;">Trade ${item.symbol} &rarr;</a>
            ` : (app ? `<div class="tag gold" style="margin-top:8px;">Application ${app.status.toUpperCase()} &middot; ${app.lots} lot(s)</div>`
              : (item.status === 'Open' ? `
                <div style="margin:12px 0;">
                  <label class="fig-label" style="display:block; margin-bottom:4px;">Lots (${item.lotSize} shares/lot)</label>
                  <input id="ipo-lots" class="field-input tabular" style="width:100%;" type="number" min="1" max="10" value="1" />
                </div>
                <div style="margin-bottom:12px;">
                  <label class="fig-label" style="display:block; margin-bottom:4px;">Bid Price (₹${item.priceLow}–₹${item.priceHigh})</label>
                  <input id="ipo-bid" class="field-input tabular" style="width:100%;" type="number" min="${item.priceLow}" max="${item.priceHigh}" value="${item.priceHigh}" />
                </div>
                <button id="ipo-apply" class="btn btn-buy btn-block">Submit Application</button>
              ` : `<div class="muted" style="margin-top:10px;">Subscription opens ${item.openDate}.</div>`))}
          </aside>
        </div>
      </section>
    </div>`;

    const applyBtn = document.getElementById('ipo-apply');
    if (applyBtn) {
      applyBtn.onclick = () => {
        const res = TAE.engine.applyIpo(item.id, document.getElementById('ipo-lots').value, document.getElementById('ipo-bid').value);
        if (!res.ok) { TAE.app.toast(res.error); return; }
        TAE.app.toast(`IPO application submitted (${res.app.shares} shares blocked).`);
        TAE.app.syncChrome();
        ipo(el, ipoId);
      };
    }
  }

  function fund(el, mfId) {
    const f = TAE.DATA.mutualFunds.find((x) => x.id === mfId);
    if (!f) { window.location.hash = '#funds'; return; }
    const s = TAE.engine.getState();
    const held = s.mfHoldings[mfId];

    el.innerHTML = `<div class="view-frame">
      ${TAE.views.hero(
        f.image,
        `${f.category} &middot; ${f.manager}`,
        f.name,
        f.objective,
        `
          <div class="hero-fig"><span class="fig-label">Live NAV</span><span class="fig-val">₹${f.nav.toFixed(2)}</span><span class="fig-sub up">1Y ${f.ret1Y} &middot; 3Y ${f.ret3Y}</span></div>
          <div class="hero-fig"><span class="fig-label">Expense Ratio</span><span class="fig-val gold">${f.expense}</span><span class="fig-sub silver">Risk: ${f.risk}</span></div>
        `,
        false,
        `<span><a href="#funds">&larr; Funds &amp; Bonds</a> &nbsp;/&nbsp; ${f.id}</span>`
      )}

      <section class="band">
        <div class="split-2">
          <div>
            <h2 class="band-title" style="margin-bottom:12px;">Allocation &amp; Portfolio Holdings</h2>
            <div class="kv-line"><span>Equity Allocation</span><strong>${f.allocation.equity}%</strong></div>
            <div class="kv-line"><span>Debt Allocation</span><strong>${f.allocation.debt}%</strong></div>
            <div class="kv-line"><span>Cash &amp; Equivalents</span><strong>${f.allocation.cash}%</strong></div>
            <div class="kv-line"><span>Minimum Investment</span><strong>${inr(f.minInvest)}</strong></div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:18px;">
              ${Object.entries(f.weights).sort((a, b) => b[1] - a[1]).map(([sym, w]) => `<a href="#stock/${sym}" class="btn btn-sm">${sym} &middot; ${Math.round(w * 100)}% &rarr;</a>`).join('')}
            </div>
          </div>

          <aside class="desk-panel">
            <div class="eyebrow">Invest / Redeem</div>
            ${held ? `<div class="kv-line"><span>Units Held</span><strong>${held.units.toFixed(2)} (${inr(held.units * f.nav)})</strong></div>` : ''}
            <div style="margin:12px 0;">
              <label class="fig-label" style="display:block; margin-bottom:4px;">Amount (₹)</label>
              <input id="mf-amt" class="field-input tabular" style="width:100%;" type="number" min="${f.minInvest}" step="500" value="${Math.max(f.minInvest, 5000)}" />
            </div>
            <button id="mf-buy" class="btn btn-buy btn-block">Invest Now</button>
            ${held ? `<button id="mf-red" class="btn btn-sell btn-block" style="margin-top:8px;">Redeem All Units</button>` : ''}
          </aside>
        </div>
      </section>
    </div>`;

    document.getElementById('mf-buy').onclick = () => {
      const res = TAE.engine.investFund(mfId, document.getElementById('mf-amt').value);
      if (!res.ok) { TAE.app.toast(res.error); return; }
      TAE.app.toast(`Allotted ${res.units.toFixed(2)} units of ${res.name}.`);
      TAE.app.syncChrome();
      fund(el, mfId);
    };
    const red = document.getElementById('mf-red');
    if (red) red.onclick = () => {
      const res = TAE.engine.redeemFund(mfId);
      if (res.ok) { TAE.app.toast(`Redeemed for ${inr(res.proceeds)}.`); TAE.app.syncChrome(); fund(el, mfId); }
    };
  }

  function bond(el, bondId) {
    const b = TAE.DATA.bonds.find((x) => x.id === bondId);
    if (!b) { window.location.hash = '#funds'; return; }
    const s = TAE.engine.getState();
    const held = s.bondHoldings[bondId];

    el.innerHTML = `<div class="view-frame">
      ${TAE.views.hero(
        TAE.DATA.images.funds,
        `${b.rating} Rated Bond &middot; ${b.issuer}`,
        b.name,
        b.note,
        `
          <div class="hero-fig"><span class="fig-label">Coupon Rate</span><span class="fig-val up">${b.coupon}</span><span class="fig-sub silver">YTM ${b.ytm}</span></div>
          <div class="hero-fig"><span class="fig-label">Maturity</span><span class="fig-val gold" style="font-size:22px;">${b.maturity}</span><span class="fig-sub silver">${b.schedule}</span></div>
        `,
        false,
        `<span><a href="#funds">&larr; Funds &amp; Bonds</a> &nbsp;/&nbsp; ${b.id}</span>`
      )}

      <section class="band">
        <div class="split-2">
          <div>
            <h2 class="band-title" style="margin-bottom:12px;">Bond Terms</h2>
            <div class="kv-line"><span>Face Value</span><strong>₹${b.faceValue}</strong></div>
            <div class="kv-line"><span>Clean Unit Price</span><strong>${inr(b.price)}</strong></div>
            <div class="kv-line"><span>Credit Rating</span><strong class="gold">${b.rating}</strong></div>
            <div class="kv-line"><span>Interest Schedule</span><strong>${b.schedule}</strong></div>
            ${b.repayment ? `<div class="kv-line"><span>Repayment Structure</span><strong style="text-align:right; max-width:60%;">${b.repayment}</strong></div>` : ''}
            <div class="kv-line"><span>Risk Classification</span><strong>${b.risk}</strong></div>
          </div>

          <aside class="desk-panel">
            <div class="eyebrow">Purchase Units</div>
            ${held ? `<div class="kv-line"><span>Units Held</span><strong>${held.units} (${inr(held.units * b.price)})</strong></div>` : ''}
            <div style="margin:12px 0;">
              <label class="fig-label" style="display:block; margin-bottom:4px;">Bond Units</label>
              <input id="bd-qty" class="field-input tabular" style="width:100%;" type="number" min="1" step="1" value="5" />
            </div>
            <button id="bd-buy" class="btn btn-buy btn-block">Buy Bond Units</button>
          </aside>
        </div>
      </section>
    </div>`;

    document.getElementById('bd-buy').onclick = () => {
      const res = TAE.engine.buyBond(bondId, document.getElementById('bd-qty').value);
      if (!res.ok) { TAE.app.toast(res.error); return; }
      TAE.app.toast(`Purchased ${res.units} unit(s) of ${b.name}.`);
      TAE.app.syncChrome();
      bond(el, bondId);
    };
  }

  return { stock, ipo, fund, bond };
})();
