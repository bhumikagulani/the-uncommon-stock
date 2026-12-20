/* ==========================================================================
   THE ALTERNATE EXCHANGE — Seven Hidden Currencies Engine
   Exact names only. Deduplicated, non-profit-only, anti-churn.
   Zero emotional explanations or romantic text exposed anywhere in UI.
   ========================================================================== */

TAE.rewards = (function () {
  const NAMES = ['JAZBA', 'SUKOON', 'YAQEEN', 'HUNAR', 'MOHABBAT', 'JUNOON', 'LAGAAV'];

  function grant(curr, amt, key, ref) {
    if (!NAMES.includes(curr)) return false;
    const s = TAE.engine.getState();
    if (s.evaluatedKeys.includes(key)) return false;
    const n = Math.floor(Number(amt) || 0);
    if (n <= 0) return false;
    s.evaluatedKeys.push(key);
    s.reserves[curr] = (s.reserves[curr] || 0) + n;
    s.reserveLedger.unshift({
      id: TAE.engine.genId('RS'),
      currency: curr,
      amount: n,
      ref,
      day: s.day,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    });
    if (s.reserveLedger.length > 120) s.reserveLedger.pop();
    return true;
  }

  function onResearch(sym) {
    const s = TAE.engine.getState();
    if (s.inspected.includes(sym)) return;
    s.inspected.push(sym);
    const n = s.inspected.length;
    if (n === 3) grant('HUNAR', 2, 'res_3', 'Research · 3 Instruments');
    if (n === 6) grant('HUNAR', 3, 'res_6', 'Research · 6 Instruments');
    if (n === 10) grant('YAQEEN', 3, 'res_10', 'Research · 10 Instruments');
    TAE.engine.save();
  }

  function onBuy(ord, ctx) {
    const s = TAE.engine.getState();
    const st = TAE.DATA.stockMap[ord.symbol];
    if (!st) return;
    if (s.sellStamp[ord.symbol] === s.day) return; // anti-churn

    const m = TAE.engine.getMetrics();
    const nw = Math.max(m.netWorth, 1);
    const weight = ((s.holdings[ord.symbol]?.qty || 0) * ctx.fillPrice / nw) * 100;
    const researched = s.inspected.includes(ord.symbol);

    // Block reckless over-concentration in High-risk tickers
    if (st.risk === 'High' && weight > 50) return;

    grant('JAZBA', 2, `sec:${st.sector}`, `${ord.symbol} · Sector Entry`);
    if (researched && ctx.gross >= 2500) grant('YAQEEN', 2, `buy_r:${ord.id}`, `${ord.symbol} · ${ord.id}`);
    if (ord.type === 'LIMIT') grant('YAQEEN', 2, `lim:${ord.symbol}:${s.day}`, `${ord.symbol} · Limit Entry`);
    if (ctx.fairValue && ctx.fillPrice <= ctx.fairValue * 0.95 && ctx.gross >= 2500) {
      grant('HUNAR', 3, `val:${ord.symbol}`, `${ord.symbol} · Allocation`);
    }
    if (m.uniqueSectors >= 2) grant('SUKOON', 2, 'div_2', 'Portfolio · 2 Sectors');
    if (m.uniqueSectors >= 4) grant('SUKOON', 3, 'div_4', 'Portfolio · 4 Sectors');
    if ((st.risk === 'Low' || st.risk === 'Low-Medium') && ctx.gross >= 5000) {
      grant('SUKOON', 2, `def:${ord.symbol}`, `${ord.symbol} · Allocation`);
    }
    if ((st.risk === 'High' || st.risk === 'Medium-High') && researched && weight <= 30) {
      grant('JUNOON', 2, `cr:${ord.symbol}`, `${ord.symbol} · Sized Position`);
    }
    if ((st.sector === 'infrastructure' || st.sector === 'energy' || st.symbol === 'ASKW' || st.symbol === 'MHTJ') && ctx.gross >= 10000 && researched) {
      grant('MOHABBAT', 2, `lt:${ord.symbol}`, `${ord.symbol} · Core Allocation`);
    }
  }

  function onSell(ord, ctx) {
    const s = TAE.engine.getState();
    const st = TAE.DATA.stockMap[ord.symbol];
    if (!st || ctx.heldBefore < 2) return;
    const roi = ctx.costSold > 0 ? (ctx.pnl / ctx.costSold) * 100 : 0;
    if (ctx.pnl > 0 && roi >= 2 && s.inspected.includes(ord.symbol)) {
      grant('HUNAR', 2, `exit:${ord.id}`, `${ord.symbol} · ${ord.id}`);
    } else if (ctx.pnl < 0 && (st.risk === 'High' || st.risk === 'Medium-High')) {
      grant('SUKOON', 2, `cut:${ord.symbol}:${s.day}`, `${ord.symbol} · Risk Adjustment`);
    }
  }

  function onHoldReview(sym, h) {
    const s = TAE.engine.getState();
    const st = TAE.DATA.stockMap[sym];
    const mp = s.prices[sym];
    if (!st || !mp) return;
    const m = TAE.engine.getMetrics();
    if (st.risk === 'High' && ((h.qty * mp.price) / Math.max(m.netWorth, 1)) * 100 > 45) return;
    if (mp.changePct < 0 && s.inspected.includes(sym)) {
      grant('YAQEEN', 2, `hr:${sym}:${s.day}`, `${sym} · Day ${s.day} Review`);
      grant('SUKOON', 1, `hc:${sym}:${s.day}`, `${sym} · Day ${s.day} Review`);
    } else if (h.sessionsHeld >= 2 && s.inspected.includes(sym)) {
      grant('LAGAAV', 1, `hl:${sym}:${s.day}`, `${sym} · Day ${s.day} Review`);
    }
  }

  function onIpoApply(sym) { grant('JAZBA', 2, `ipo:${sym}`, `${sym} · Application`); }
  function onFundInvest(id, amt) {
    if (amt >= 5000) grant('MOHABBAT', 2, `mf:${id}`, `${id} · Fund Allocation`);
    if (id === 'MF-ANCH' && amt >= 2500) grant('SUKOON', 2, `mfb:${id}`, `${id} · Allocation`);
  }
  function onBondBuy(id, cost) {
    if (cost >= 2000) grant('SUKOON', 2, `bd:${id}`, `${id} · Fixed Income`);
    if (cost >= 5000) grant('LAGAAV', 2, `bdl:${id}`, `${id} · Term Allocation`);
  }

  function onSession() {
    const s = TAE.engine.getState();
    const m = TAE.engine.getMetrics();
    Object.keys(s.holdings).forEach((sym) => {
      const h = s.holdings[sym];
      const st = TAE.DATA.stockMap[sym];
      const mp = s.prices[sym];
      if (!h || !st || !mp) return;
      if (st.risk === 'High' && ((h.qty * mp.price) / Math.max(m.netWorth, 1)) * 100 > 45) return;
      if (h.sessionsHeld === 3) grant('LAGAAV', 2, `s3:${sym}`, `${sym} · Held 3 Sessions`);
      if (h.sessionsHeld === 5) grant('MOHABBAT', 3, `s5:${sym}`, `${sym} · Held 5 Sessions`);
      if (h.sessionsHeld === 6) grant('LAGAAV', 3, `s6:${sym}`, `${sym} · Held 6 Sessions`);
    });
  }

  return { NAMES, onResearch, onBuy, onSell, onHoldReview, onIpoApply, onFundInvest, onBondBuy, onSession };
})();
