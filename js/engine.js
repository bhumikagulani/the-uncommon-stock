/* ==========================================================================
   THE ALTERNATE EXCHANGE — Core Financial Simulation & Trading Ledger
   Exact weighted-average P&L, cash/share reservation, deterministic sessions.
   ========================================================================== */

TAE.engine = (function () {
  const STORE_KEY = 'tae_stocks2_v5';
  const BASE_SYMBOLS = new Set(TAE.DATA.stocks.map((x) => x.symbol));
  const BASE_IPO_STATUS = Object.fromEntries(TAE.DATA.ipos.map((x) => [x.id, x.status]));
  let state = null;

  const r2 = (n) => (Number.isFinite(n) ? Math.round((n + Number.EPSILON) * 100) / 100 : 0);
  const inr = (v, { signed = false, compact = false, dec = 2 } = {}) => {
    const n = Number(v) || 0;
    const abs = Math.abs(n);
    let body = '';
    if (compact) {
      if (abs >= 1e7) body = (abs / 1e7).toFixed(2) + ' Cr';
      else if (abs >= 1e5) body = (abs / 1e5).toFixed(2) + ' L';
      else if (abs >= 1e3) body = (abs / 1e3).toFixed(1) + 'K';
      else body = abs.toFixed(0);
    } else {
      body = abs.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }
    return `${n < 0 ? '-' : (signed && n > 0 ? '+' : '')}₹${body}`;
  };
  const pct = (v) => `${(Number(v) || 0) >= 0 ? '+' : ''}${(Number(v) || 0).toFixed(2)}%`;

  function hash(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function rng(seed) {
    let a = hash(String(seed));
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function genId(prefix) {
    return `${prefix}-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
  }

  function calcCharges(gross, isSell) {
    const g = Math.max(0, Number(gross) || 0);
    const brok = Math.min(20, r2(g * 0.0005));
    const stt = r2(g * (isSell ? 0.001 : 0.0005));
    const exch = r2(g * 0.0002);
    const gst = r2((brok + exch) * 0.18);
    return { brok, stt, exch, gst, total: r2(brok + stt + exch + gst) };
  }

  function buildInitial() {
    const prices = {};
    TAE.DATA.stocks.forEach((st) => {
      prices[st.symbol] = {
        price: st.price,
        prevClose: r2(st.price / (1 + st.changePct / 100)),
        changePct: st.changePct,
        basePrice: st.price,
        dayHigh: r2(st.price * (1 + st.vol * 0.45)),
        dayLow: r2(st.price * (1 - st.vol * 0.45))
      };
    });

    const fundNavs = {};
    TAE.DATA.mutualFunds.forEach((f) => { fundNavs[f.id] = f.nav; });

    return {
      v: 5,
      day: 1,
      cash: TAE.DATA.startingCapital,
      lockedCash: 0,
      realisedPnl: 0,
      charges: 0,
      prices,
      fundNavs,
      holdings: {},
      mfHoldings: {},
      bondHoldings: {},
      orders: [],
      ipoApps: [],
      watchlist: ['JNBX', 'MHTJ', 'ASKW', 'CALM', 'SHWR'],
      listedIpos: [],
      newsLog: [],
      reserves: { JAZBA: 0, SUKOON: 0, YAQEEN: 0, HUNAR: 0, MOHABBAT: 0, JUNOON: 0, LAGAAV: 0 },
      reserveLedger: [],
      evaluatedKeys: [],
      inspected: [],
      sellStamp: {}
    };
  }

  function buildStockFromIpo(ipo, meta) {
    const revMatch = String(ipo.financials || '').match(/Rev\s*(₹[\d,]+\s*Cr)/i);
    const patMatch = String(ipo.financials || '').match(/PAT\s*(₹[\d,]+\s*Cr)/i);
    const mgnMatch = String(ipo.financials || '').match(/Margin\s*([\d.]+%)/i);
    const grwMatch = String(ipo.financials || '').match(/\+([\d.]+%)/);
    const revNum = revMatch ? Number(revMatch[1].replace(/[^\d.]/g, '')) || 800 : 800;
    const patNum = patMatch ? Number(patMatch[1].replace(/[^\d.]/g, '')) || 140 : 140;
    const estSharesCr = Math.max(0.5, (ipo.issueSizeCr * 4) / Math.max(ipo.priceHigh, 1));
    const eps = r2(Math.max(1, patNum / estSharesCr));
    const pe = r2(meta.listPrice / eps);
    const mktCapCr = Math.round(estSharesCr * meta.listPrice);
    const accentMap = {
      technology: '#d9c598',
      energy: '#4dc291',
      finance: '#8cb2de',
      infrastructure: '#dca272',
      innovation: '#d9846c'
    };
    const words = ipo.name.replace(/Ltd\.?|Corp\.?|Holdings/gi, '').trim().split(/\s+/);
    const monogram = words.slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || ipo.symbol.slice(0, 2);

    return {
      symbol: ipo.symbol,
      name: ipo.name,
      sector: ipo.sector,
      industry: 'Recent IPO Listing',
      monogram,
      accent: accentMap[ipo.sector] || '#d9c598',
      image: ipo.image,
      founded: `Listed Day ${meta.day}`,
      founders: ipo.founders || 'Executive Leadership',
      price: meta.listPrice,
      changePct: r2(((meta.listPrice - meta.bidPrice) / Math.max(meta.bidPrice, 1)) * 100),
      fairValue: Math.round(meta.listPrice * 1.12),
      mktCapCr,
      risk: ipo.sector === 'innovation' ? 'High' : (ipo.sector === 'energy' ? 'Low-Medium' : 'Medium'),
      pe,
      eps,
      roe: '16.5%',
      debtEq: '0.22',
      revenue: revMatch ? revMatch[1] : `₹${revNum} Cr`,
      profit: patMatch ? patMatch[1] : `₹${patNum} Cr`,
      growth: grwMatch ? `+${grwMatch[1]}` : '+18.0%',
      margin: mgnMatch ? mgnMatch[1] : `${r2((patNum / revNum) * 100)}%`,
      divYield: '0.00%',
      vol: ipo.sector === 'innovation' ? 0.036 : 0.024,
      drift: 0.0012,
      overview: ipo.summary,
      model: ipo.financials,
      strategy: ipo.projection || ipo.growth,
      risks: ipo.risks,
      history: `Debuted on The Alternate Exchange at ₹${meta.listPrice.toFixed(2)} against an issue bid of ₹${meta.bidPrice.toFixed(2)} following ${ipo.subTotal} overall subscription.`,
      quarters: [],
      announcements: [
        { date: `Day ${meta.day}`, tag: 'Listing', text: `Commenced secondary-market trading after ${ipo.subTotal} public subscription.` }
      ],
      fromIpo: true
    };
  }

  function registerListedIpo(meta) {
    if (!meta || !meta.symbol) return;
    const ipo = TAE.DATA.ipos.find((x) => x.id === meta.ipoId || x.symbol === meta.symbol);
    if (!ipo) return;
    ipo.status = 'Listed';
    if (!TAE.DATA.stockMap[meta.symbol]) {
      const stockObj = buildStockFromIpo(ipo, meta);
      TAE.DATA.stocks.push(stockObj);
      TAE.DATA.stockMap[meta.symbol] = stockObj;
    }
  }

  function resetCatalogToBase() {
    for (let i = TAE.DATA.stocks.length - 1; i >= 0; i--) {
      const sym = TAE.DATA.stocks[i].symbol;
      if (!BASE_SYMBOLS.has(sym)) {
        TAE.DATA.stocks.splice(i, 1);
        delete TAE.DATA.stockMap[sym];
      }
    }
    TAE.DATA.ipos.forEach((ipo) => {
      if (BASE_IPO_STATUS[ipo.id]) ipo.status = BASE_IPO_STATUS[ipo.id];
    });
  }

  function syncLive() {
    if (!state) return;
    TAE.DATA.stocks.forEach((st) => {
      const mp = state.prices[st.symbol];
      if (mp) { st.price = mp.price; st.changePct = mp.changePct; }
    });
    TAE.DATA.mutualFunds.forEach((f) => {
      if (state.fundNavs[f.id]) f.nav = state.fundNavs[f.id];
    });
  }

  function save() {
    if (!state) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) { state = buildInitial(); save(); }
      else {
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.v !== 5 || !parsed.prices) { state = buildInitial(); save(); }
        else state = Object.assign(buildInitial(), parsed);
      }
    } catch { state = buildInitial(); }
    resetCatalogToBase();
    (state.listedIpos || []).forEach(registerListedIpo);
    syncLive();
    return state;
  }

  function getState() { if (!state) load(); return state; }

  function getIndices() {
    const s = getState();
    return TAE.DATA.indexDefs.map((def) => {
      const members = TAE.DATA.stocks.filter((x) => !def.sector || x.sector === def.sector);
      let rNow = 0, rPrev = 0;
      members.forEach((st) => {
        const mp = s.prices[st.symbol];
        if (!mp) return;
        rNow += mp.price / mp.basePrice;
        rPrev += mp.prevClose / mp.basePrice;
      });
      const n = Math.max(members.length, 1);
      const val = r2(def.base * (rNow / n));
      const prev = r2(def.base * (rPrev / n));
      const chg = r2(val - prev);
      return { id: def.id, sector: def.sector, name: def.name, value: val, change: chg, changePct: prev > 0 ? r2((chg / prev) * 100) : 0 };
    });
  }

  function getMetrics() {
    const s = getState();
    let eqInv = 0, eqVal = 0, dayPnl = 0;
    const eqRows = [];
    const sectorsHeld = new Set();

    Object.keys(s.holdings).forEach((sym) => {
      const h = s.holdings[sym];
      const st = TAE.DATA.stockMap[sym];
      const mp = s.prices[sym];
      if (!h || h.qty <= 0 || !st || !mp) return;
      const inv = r2(h.qty * h.avgPrice);
      const val = r2(h.qty * mp.price);
      eqInv += inv; eqVal += val;
      dayPnl += r2(h.qty * (mp.price - mp.prevClose));
      sectorsHeld.add(st.sector);
      eqRows.push({
        symbol: sym, name: st.name, sector: st.sector, risk: st.risk,
        qty: h.qty, lockedQty: h.lockedQty || 0, avgPrice: r2(h.avgPrice), ltp: mp.price,
        changePct: mp.changePct, invested: inv, current: val, pnl: r2(val - inv),
        pnlPct: inv > 0 ? r2(((val - inv) / inv) * 100) : 0, sessionsHeld: h.sessionsHeld || 1
      });
    });

    let mfInv = 0, mfVal = 0;
    const mfRows = [];
    Object.keys(s.mfHoldings).forEach((id) => {
      const h = s.mfHoldings[id];
      const f = TAE.DATA.mutualFunds.find((x) => x.id === id);
      if (!h || h.units <= 0 || !f) return;
      const cur = r2(h.units * f.nav);
      mfInv += r2(h.totalCost); mfVal += cur;
      mfRows.push({ id, name: f.name, category: f.category, units: r2(h.units), nav: f.nav, invested: r2(h.totalCost), current: cur, pnl: r2(cur - h.totalCost) });
    });

    let bondInv = 0, bondVal = 0;
    const bondRows = [];
    Object.keys(s.bondHoldings).forEach((id) => {
      const h = s.bondHoldings[id];
      const b = TAE.DATA.bonds.find((x) => x.id === id);
      if (!h || h.units <= 0 || !b) return;
      const cur = r2(h.units * b.price);
      bondInv += r2(h.totalCost); bondVal += cur;
      bondRows.push({ id, name: b.name, rating: b.rating, coupon: b.coupon, maturity: b.maturity, units: h.units, invested: r2(h.totalCost), current: cur });
    });

    let ipoVal = 0;
    s.ipoApps.forEach((a) => { if (a.status === 'allotted' && !a.listed) ipoVal += r2(a.amount); });

    const invested = r2(eqInv + mfInv + bondInv + ipoVal);
    const currentValue = r2(eqVal + mfVal + bondVal + ipoVal);
    const unrealised = r2(currentValue - invested);
    const realised = r2(s.realisedPnl || 0);
    const totalReturns = r2(unrealised + realised);
    const availableCash = Math.max(0, r2(s.cash - (s.lockedCash || 0)));
    const netWorth = r2(s.cash + currentValue);

    return {
      cash: r2(s.cash), lockedCash: r2(s.lockedCash || 0), availableCash,
      invested, currentValue, eqVal: r2(eqVal), mfVal: r2(mfVal), bondVal: r2(bondVal), ipoVal: r2(ipoVal),
      unrealised, realised, totalReturns,
      returnPct: invested > 0 ? r2((unrealised / invested) * 100) : 0,
      dayPnl: r2(dayPnl), netWorth, charges: r2(s.charges || 0),
      eqRows: eqRows.sort((a, b) => b.current - a.current),
      mfRows, bondRows, uniqueSectors: sectorsHeld.size
    };
  }

  function previewOrder(symbol, side, type, rawQty, rawLimit) {
    const s = getState();
    const st = TAE.DATA.stockMap[symbol];
    const mp = s.prices[symbol];
    const qty = Math.floor(Number(rawQty) || 0);
    const execPrice = type === 'LIMIT' ? r2(Number(rawLimit) || (mp ? mp.price : 0)) : (mp ? mp.price : 0);
    const gross = r2(qty * execPrice);
    const ch = calcCharges(gross, side === 'SELL');
    const netOutlay = r2(gross + ch.total);
    const netProceeds = r2(gross - ch.total);
    const availCash = Math.max(0, r2(s.cash - (s.lockedCash || 0)));
    const h = s.holdings[symbol];
    const availQty = h ? Math.max(0, h.qty - (h.lockedQty || 0)) : 0;
    return {
      stock: st, qty, execPrice, gross, charges: ch, netOutlay, netProceeds, availCash, availQty,
      valid: Boolean(st && mp && qty > 0 && execPrice > 0 && (side === 'BUY' ? netOutlay <= availCash : qty <= availQty))
    };
  }

  function _fill({ id, symbol, side, type, qty, fillPrice, limitPrice, existing }) {
    const s = getState();
    const st = TAE.DATA.stockMap[symbol];
    const gross = r2(qty * fillPrice);
    const ch = calcCharges(gross, side === 'SELL');

    if (side === 'BUY') {
      const debit = r2(gross + ch.total);
      if (existing) s.lockedCash = Math.max(0, r2(s.lockedCash - (existing.reserved || 0)));
      if (debit > r2(s.cash)) { if (existing) existing.status = 'CANCELLED'; return { ok: false, error: 'Insufficient cash.' }; }
      s.cash = r2(s.cash - debit);
      s.charges = r2(s.charges + ch.total);
      const prev = s.holdings[symbol];
      if (prev && prev.qty > 0) {
        const nq = prev.qty + qty;
        const nc = r2(prev.totalCost + gross);
        s.holdings[symbol] = Object.assign({}, prev, { qty: nq, totalCost: nc, avgPrice: r2(nc / nq) });
      } else {
        s.holdings[symbol] = { symbol, qty, lockedQty: 0, avgPrice: fillPrice, totalCost: gross, entryDay: s.day, sessionsHeld: 1 };
      }
      const ord = existing || { id, symbol, name: st.name, side, type, qty, price: fillPrice, limitPrice, charges: ch.total, total: debit, pnl: 0, status: 'EXECUTED', day: s.day };
      if (existing) Object.assign(existing, { price: fillPrice, charges: ch.total, total: debit, status: 'EXECUTED', day: s.day });
      else s.orders.unshift(ord);
      if (TAE.rewards) TAE.rewards.onBuy(ord, { gross, fillPrice, fairValue: st.fairValue });
      syncLive(); save();
      return { ok: true, filled: true, order: ord };
    } else {
      const h = s.holdings[symbol];
      if (!h || h.qty < qty) { if (existing) existing.status = 'CANCELLED'; return { ok: false, error: 'Insufficient shares.' }; }
      if (existing) h.lockedQty = Math.max(0, (h.lockedQty || 0) - qty);
      const credit = r2(gross - ch.total);
      const costSold = r2(qty * h.avgPrice);
      const pnl = r2(gross - costSold);
      s.cash = r2(s.cash + credit);
      s.charges = r2(s.charges + ch.total);
      s.realisedPnl = r2(s.realisedPnl + pnl);
      s.sellStamp[symbol] = s.day;
      const heldBefore = h.sessionsHeld || 1;
      const rem = h.qty - qty;
      if (rem <= 0) delete s.holdings[symbol];
      else { h.qty = rem; h.totalCost = r2(rem * h.avgPrice); }
      const ord = existing || { id, symbol, name: st.name, side, type, qty, price: fillPrice, limitPrice, charges: ch.total, total: credit, pnl, status: 'EXECUTED', day: s.day };
      if (existing) Object.assign(existing, { price: fillPrice, charges: ch.total, total: credit, pnl, status: 'EXECUTED', day: s.day });
      else s.orders.unshift(ord);
      if (TAE.rewards) TAE.rewards.onSell(ord, { costSold, pnl, heldBefore });
      syncLive(); save();
      return { ok: true, filled: true, order: ord };
    }
  }

  function placeOrder({ symbol, side, type, qty, limitPrice }) {
    const s = getState();
    const pv = previewOrder(symbol, side, type, qty, limitPrice);
    if (!pv.valid) return { ok: false, error: side === 'BUY' ? 'Insufficient cash or invalid quantity.' : 'Insufficient free shares.' };
    const spot = s.prices[symbol].price;
    const instant = type === 'MARKET' || (side === 'BUY' && pv.execPrice >= spot) || (side === 'SELL' && pv.execPrice <= spot);
    const id = genId('ORD');
    if (instant) {
      const fp = type === 'MARKET' ? spot : (side === 'BUY' ? Math.min(pv.execPrice, spot) : Math.max(pv.execPrice, spot));
      return _fill({ id, symbol, side, type, qty: pv.qty, fillPrice: r2(fp), limitPrice: type === 'LIMIT' ? pv.execPrice : null });
    }
    if (side === 'BUY') s.lockedCash = r2(s.lockedCash + pv.netOutlay);
    else s.holdings[symbol].lockedQty = (s.holdings[symbol].lockedQty || 0) + pv.qty;
    const ord = { id, symbol, name: pv.stock.name, side, type: 'LIMIT', qty: pv.qty, price: pv.execPrice, limitPrice: pv.execPrice, charges: pv.charges.total, total: side === 'BUY' ? pv.netOutlay : pv.netProceeds, reserved: side === 'BUY' ? pv.netOutlay : 0, pnl: 0, status: 'OPEN', day: s.day };
    s.orders.unshift(ord);
    syncLive(); save();
    return { ok: true, filled: false, order: ord };
  }

  function cancelOrder(id) {
    const s = getState();
    const o = s.orders.find((x) => x.id === id);
    if (!o || o.status !== 'OPEN') return { ok: false, error: 'Order is no longer open.' };
    if (o.side === 'BUY') s.lockedCash = Math.max(0, r2(s.lockedCash - (o.reserved || 0)));
    else if (s.holdings[o.symbol]) s.holdings[o.symbol].lockedQty = Math.max(0, (s.holdings[o.symbol].lockedQty || 0) - o.qty);
    o.status = 'CANCELLED';
    save();
    return { ok: true, order: o };
  }

  function toggleWatch(sym) {
    const s = getState();
    const i = s.watchlist.indexOf(sym);
    if (i >= 0) { s.watchlist.splice(i, 1); save(); return false; }
    s.watchlist.push(sym); save(); return true;
  }

  function reviewHold(sym) {
    const s = getState();
    const h = s.holdings[sym];
    if (!h) return { ok: false };
    if (TAE.rewards) TAE.rewards.onHoldReview(sym, h);
    save();
    return { ok: true };
  }

  function applyIpo(ipoId, rawLots, rawBid) {
    const s = getState();
    const ipo = TAE.DATA.ipos.find((x) => x.id === ipoId);
    if (!ipo || ipo.status !== 'Open') return { ok: false, error: 'IPO not open for bidding.' };
    if (s.ipoApps.some((a) => a.ipoId === ipoId && a.status === 'pending')) return { ok: false, error: 'Application already pending.' };
    const lots = Math.floor(Number(rawLots) || 1);
    const bid = r2(Number(rawBid) || ipo.priceHigh);
    if (lots < 1 || lots > 10 || bid < ipo.priceLow || bid > ipo.priceHigh) return { ok: false, error: 'Enter 1–10 lots within price band.' };
    const shares = lots * ipo.lotSize;
    const amount = r2(shares * bid);
    const avail = Math.max(0, r2(s.cash - s.lockedCash));
    if (amount > avail) return { ok: false, error: 'Insufficient cash for IPO.' };
    s.lockedCash = r2(s.lockedCash + amount);
    const app = { id: genId('IPO'), ipoId, symbol: ipo.symbol, name: ipo.name, lots, shares, bidPrice: bid, amount, status: 'pending', day: s.day };
    s.ipoApps.unshift(app);
    if (TAE.rewards) TAE.rewards.onIpoApply(ipo.symbol);
    save();
    return { ok: true, app };
  }

  function investFund(mfId, rawAmt) {
    const s = getState();
    const f = TAE.DATA.mutualFunds.find((x) => x.id === mfId);
    const amt = r2(Number(rawAmt) || 0);
    if (!f || amt < f.minInvest) return { ok: false, error: `Minimum investment is ${inr(f ? f.minInvest : 1000)}.` };
    if (amt > Math.max(0, r2(s.cash - s.lockedCash))) return { ok: false, error: 'Insufficient available cash.' };
    const nav = s.fundNavs[mfId] || f.nav;
    const units = r2(amt / nav);
    s.cash = r2(s.cash - amt);
    const prev = s.mfHoldings[mfId];
    if (prev) {
      const nu = r2(prev.units + units);
      const nc = r2(prev.totalCost + amt);
      s.mfHoldings[mfId] = { id: mfId, units: nu, avgNav: r2(nc / nu), totalCost: nc };
    } else {
      s.mfHoldings[mfId] = { id: mfId, units, avgNav: nav, totalCost: amt };
    }
    if (TAE.rewards) TAE.rewards.onFundInvest(mfId, amt);
    syncLive(); save();
    return { ok: true, units, nav, name: f.name };
  }

  function redeemFund(mfId) {
    const s = getState();
    const h = s.mfHoldings[mfId];
    const f = TAE.DATA.mutualFunds.find((x) => x.id === mfId);
    if (!h || !f) return { ok: false, error: 'No holding found.' };
    const proceeds = r2(h.units * (s.fundNavs[mfId] || f.nav));
    s.cash = r2(s.cash + proceeds);
    s.realisedPnl = r2(s.realisedPnl + (proceeds - h.totalCost));
    delete s.mfHoldings[mfId];
    save();
    return { ok: true, proceeds, name: f.name };
  }

  function buyBond(bondId, rawUnits) {
    const s = getState();
    const b = TAE.DATA.bonds.find((x) => x.id === bondId);
    const units = Math.floor(Number(rawUnits) || 0);
    if (!b || units <= 0) return { ok: false, error: 'Enter valid bond units.' };
    const cost = r2(units * b.price);
    if (cost > Math.max(0, r2(s.cash - s.lockedCash))) return { ok: false, error: 'Insufficient available cash.' };
    s.cash = r2(s.cash - cost);
    const prev = s.bondHoldings[bondId];
    if (prev) {
      const nu = prev.units + units;
      s.bondHoldings[bondId] = { id: bondId, units: nu, totalCost: r2(prev.totalCost + cost) };
    } else {
      s.bondHoldings[bondId] = { id: bondId, units, totalCost: cost };
    }
    if (TAE.rewards) TAE.rewards.onBondBuy(bondId, cost);
    save();
    return { ok: true, units, cost, name: b.name };
  }

  function advanceDay() {
    const s = getState();
    s.day += 1;
    const dr = rng(`S2_DAY_${s.day}`);
    const macro = (dr() - 0.48) * 0.011;

    let ev = null;
    if (dr() < 0.8) {
      ev = TAE.DATA.dynamicNews[s.day % TAE.DATA.dynamicNews.length];
      s.newsLog.unshift({ tag: ev.tag, date: `Day ${s.day}`, headline: ev.headline, body: ev.body, tickers: ev.tickers });
      if (s.newsLog.length > 16) s.newsLog.pop();
    }

    TAE.DATA.stocks.forEach((st) => {
      const mp = s.prices[st.symbol];
      const r = rng(`S2_${s.day}_${st.symbol}`);
      const prev = mp.price;
      const shock = ((r() + r() + r()) / 3 - 0.5) * 2 * st.vol * 1.15;
      const evImp = (ev && ev.impacts && ev.impacts[st.symbol]) ? ev.impacts[st.symbol] : 0;
      const move = Math.max(-0.08, Math.min(0.09, st.drift + macro + shock + evImp));
      const next = r2(Math.max(mp.basePrice * 0.4, prev * (1 + move)));
      mp.prevClose = prev;
      mp.price = next;
      mp.changePct = prev > 0 ? r2(((next - prev) / prev) * 100) : 0;
      mp.dayHigh = r2(Math.max(prev, next) * (1 + Math.abs(r() * st.vol * 0.55)));
      mp.dayLow = r2(Math.min(prev, next) * (1 - Math.abs(r() * st.vol * 0.55)));
    });

    if (TAE.charts) TAE.charts.resetCache();
    syncLive();

    // Update Mutual Fund NAVs
    TAE.DATA.mutualFunds.forEach((f) => {
      let wr = 0;
      Object.keys(f.weights).forEach((sym) => {
        const mp = s.prices[sym];
        if (mp) wr += (mp.changePct / 100) * f.weights[sym];
      });
      const nextNav = r2(Math.max(10, (s.fundNavs[f.id] || f.nav) * (1 + wr * 0.85)));
      s.fundNavs[f.id] = nextNav;
      f.nav = nextNav;
    });

    // Match Limit Orders
    const filled = [];
    s.orders.forEach((o) => {
      if (o.status !== 'OPEN') return;
      const mp = s.prices[o.symbol];
      if (!mp) return;
      if (o.side === 'BUY' && mp.dayLow <= o.limitPrice) {
        const res = _fill({ id: o.id, symbol: o.symbol, side: 'BUY', type: 'LIMIT', qty: o.qty, fillPrice: r2(Math.min(o.limitPrice, mp.price)), limitPrice: o.limitPrice, existing: o });
        if (res.ok) filled.push(res.order);
      } else if (o.side === 'SELL' && mp.dayHigh >= o.limitPrice) {
        const res = _fill({ id: o.id, symbol: o.symbol, side: 'SELL', type: 'LIMIT', qty: o.qty, fillPrice: r2(Math.max(o.limitPrice, mp.price)), limitPrice: o.limitPrice, existing: o });
        if (res.ok) filled.push(res.order);
      }
    });

    // Resolve IPO apps after 2 days & graduate allotted IPOs into listed market
    const ipoSettled = [];
    s.ipoApps.forEach((a) => {
      if (a.status !== 'pending' || s.day - a.day < 2) return;
      s.lockedCash = Math.max(0, r2(s.lockedCash - a.amount));
      const r = rng(`IPO_S2_${a.id}`);
      if (r() < 0.65) {
        a.status = 'allotted';
        s.cash = r2(s.cash - a.amount);
        const listGain = 0.02 + r() * 0.14;
        const listPrice = r2(a.bidPrice * (1 + listGain));
        const chgPct = r2(((listPrice - a.bidPrice) / Math.max(a.bidPrice, 1)) * 100);
        const meta = { ipoId: a.ipoId, symbol: a.symbol, bidPrice: a.bidPrice, listPrice, day: s.day };
        a.listed = true;
        a.listPrice = listPrice;
        s.listedIpos = s.listedIpos || [];
        if (!s.listedIpos.some((x) => x.symbol === a.symbol)) s.listedIpos.push(meta);
        registerListedIpo(meta);
        s.prices[a.symbol] = {
          price: listPrice,
          prevClose: a.bidPrice,
          changePct: chgPct,
          basePrice: listPrice,
          dayHigh: r2(listPrice * 1.025),
          dayLow: r2(a.bidPrice * 0.99)
        };
        const prev = s.holdings[a.symbol];
        if (prev && prev.qty > 0) {
          const nq = prev.qty + a.shares;
          const nc = r2(prev.totalCost + a.amount);
          s.holdings[a.symbol] = Object.assign({}, prev, { qty: nq, totalCost: nc, avgPrice: r2(nc / nq) });
        } else {
          s.holdings[a.symbol] = {
            symbol: a.symbol,
            qty: a.shares,
            lockedQty: 0,
            avgPrice: a.bidPrice,
            totalCost: a.amount,
            entryDay: s.day,
            sessionsHeld: 1
          };
        }
        s.newsLog.unshift({
          tag: 'Listing',
          date: `Day ${s.day}`,
          headline: `${a.name} (${a.symbol}) Lists on Exchange at ₹${listPrice.toFixed(2)}`,
          body: `Debuted ${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}% over allotment bid price of ₹${a.bidPrice.toFixed(2)} and is now open for secondary trading.`,
          tickers: [a.symbol]
        });
        if (s.newsLog.length > 16) s.newsLog.pop();
      } else {
        a.status = 'refunded';
      }
      ipoSettled.push(a);
    });

    Object.values(s.holdings).forEach((h) => { if (h && h.qty > 0 && h.entryDay < s.day) h.sessionsHeld = (h.sessionsHeld || 1) + 1; });
    if (TAE.rewards) TAE.rewards.onSession();

    save();
    return { day: s.day, filled, ipoSettled, event: ev };
  }

  function reset() {
    resetCatalogToBase();
    state = buildInitial();
    if (TAE.charts) TAE.charts.resetCache();
    syncLive();
    save();
  }

  return { STORE_KEY, r2, inr, pct, hash, rng, genId, load, save, getState, getIndices, getMetrics, previewOrder, placeOrder, cancelOrder, toggleWatch, reviewHold, applyIpo, investFund, redeemFund, buyBond, advanceDay, reset };
})();
