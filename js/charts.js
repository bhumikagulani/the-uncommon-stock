/* ==========================================================================
   THE ALTERNATE EXCHANGE — Crisp Interactive Historical Price Charts
   Supports 1D, 1W, 1M, 3M, 1Y (Line & Candlestick + Volume + Hover HUD)
   ========================================================================== */

TAE.charts = (function () {
  const cache = {};
  const r2 = TAE.engine.r2;

  function daily(st) {
    const k = `D_${st.symbol}`;
    if (cache[k]) return cache[k];
    const N = 250;
    const rng = TAE.engine.rng(`CH2_${st.symbol}`);
    const closes = new Array(N);
    const prev = r2(st.price / (1 + st.changePct / 100));
    closes[N - 1] = st.price;
    closes[N - 2] = prev;
    let p = prev;
    for (let i = N - 3; i >= 0; i--) {
      const shock = ((rng() + rng() + rng()) / 3 - 0.5) * 2 * st.vol * 1.25;
      p = Math.max(st.price * 0.45, p / (1 + st.drift + shock));
      closes[i] = r2(p);
    }
    const now = new Date('2026-12-20T15:30:00+05:30');
    const bars = [];
    let hi52 = 0, lo52 = Infinity;
    for (let i = 0; i < N; i++) {
      const close = closes[i];
      const open = i === 0 ? r2(close * (1 + (rng() - 0.5) * st.vol * 0.5)) : closes[i - 1];
      const high = r2(Math.max(open, close) * (1 + Math.abs(rng() * st.vol * 0.6)));
      const low = r2(Math.min(open, close) * (1 - Math.abs(rng() * st.vol * 0.6)));
      const volume = Math.round(Math.max(120000, st.mktCapCr * 30) * (0.7 + rng() * 0.8));
      if (high > hi52) hi52 = high;
      if (low < lo52) lo52 = low;
      const d = new Date(now.getTime() - (N - 1 - i) * 86400000 * 1.46);
      bars.push({ label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }), open, high, low, close, volume });
    }
    return (cache[k] = { bars, hi52: r2(hi52), lo52: r2(lo52), prev });
  }

  function intraday(st) {
    const k = `I_${st.symbol}`;
    if (cache[k]) return cache[k];
    const today = daily(st).bars[249];
    const rng = TAE.engine.rng(`CH2I_${st.symbol}`);
    const bars = [];
    let p = today.open;
    for (let i = 0; i < 26; i++) {
      const frac = i / 25;
      const spread = Math.max(today.high - today.low, today.open * 0.008);
      const open = r2(p);
      const close = i === 25 ? today.close : r2(Math.min(today.high, Math.max(today.low, today.open + (today.close - today.open) * frac + (rng() - 0.5) * spread * 0.36)));
      const high = r2(Math.min(today.high, Math.max(open, close) + Math.abs(rng() * spread * 0.14)));
      const low = r2(Math.max(today.low, Math.min(open, close) - Math.abs(rng() * spread * 0.14)));
      const mins = 555 + i * 15;
      bars.push({
        label: `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`,
        open, high, low, close, volume: Math.round((today.volume / 26) * (0.7 + rng() * 0.7))
      });
      p = close;
    }
    return (cache[k] = bars);
  }

  function series(st, iv) {
    if (iv === '1D') return intraday(st);
    const b = daily(st).bars;
    if (iv === '1W') return b.slice(-5);
    if (iv === '1M') return b.slice(-22);
    if (iv === '3M') return b.slice(-65);
    return b;
  }

  function stats52(st) {
    const d = daily(st);
    return { hi52: d.hi52, lo52: d.lo52, prev: d.prev };
  }

  function renderSVG(bars, mode) {
    if (!bars.length) return '';
    const W = 780, H = 300, pad = { t: 14, r: 62, b: 26, l: 8 }, vH = 48;
    const pH = H - pad.t - pad.b - vH - 12;
    const iW = W - pad.l - pad.r;
    let minP = Infinity, maxP = -Infinity, maxV = 1;
    bars.forEach((b) => { if (b.low < minP) minP = b.low; if (b.high > maxP) maxP = b.high; if (b.volume > maxV) maxV = b.volume; });
    const m = (maxP - minP || 1) * 0.08;
    minP -= m; maxP += m;
    const xAt = (i) => pad.l + ((i + 0.5) / bars.length) * iW;
    const yAt = (p) => pad.t + pH - ((p - minP) / (maxP - minP)) * pH;
    const vTop = pad.t + pH + 12;
    const yV = (v) => vTop + vH - (v / maxV) * vH;
    const sW = iW / bars.length;
    const bW = Math.max(1.8, Math.min(13, sW * 0.58));

    let grid = '';
    for (let t = 0; t <= 4; t++) {
      const pv = minP + ((maxP - minP) * t) / 4;
      const y = yAt(pv).toFixed(1);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="rgba(244,239,230,0.07)" stroke-dasharray="2,4"/>`;
      grid += `<text x="${W - pad.r + 8}" y="${(Number(y) + 3.5).toFixed(1)}" fill="#8f9cad" font-size="10" font-family="Inter, sans-serif">${pv.toFixed(pv >= 1000 ? 0 : 1)}</text>`;
    }

    const isUp = bars[bars.length - 1].close >= bars[0].open;
    const col = isUp ? '#38b882' : '#de6666';
    let body = '';
    if (mode === 'candle') {
      bars.forEach((b, i) => {
        const cx = xAt(i), c = b.close >= b.open ? '#38b882' : '#de6666';
        body += `<line x1="${cx.toFixed(1)}" y1="${yAt(b.high).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yAt(b.low).toFixed(1)}" stroke="${c}" stroke-width="1.2"/>`;
        body += `<rect x="${(cx - bW / 2).toFixed(1)}" y="${Math.min(yAt(b.open), yAt(b.close)).toFixed(1)}" width="${bW.toFixed(1)}" height="${Math.max(1.5, Math.abs(yAt(b.close) - yAt(b.open))).toFixed(1)}" fill="${c}"/>`;
      });
    } else {
      const gid = `g-${Math.floor(Math.random() * 1e6)}`;
      const d = bars.map((b, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(b.close).toFixed(1)}`).join(' ');
      body += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${col}" stop-opacity="0.24"/><stop offset="100%" stop-color="${col}" stop-opacity="0.01"/></linearGradient></defs>`;
      body += `<path d="${d} L${xAt(bars.length - 1).toFixed(1)},${(pad.t + pH).toFixed(1)} L${xAt(0).toFixed(1)},${(pad.t + pH).toFixed(1)} Z" fill="url(#${gid})"/>`;
      body += `<path d="${d}" fill="none" stroke="${col}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>`;
    }

    let vol = '';
    bars.forEach((b, i) => {
      const c = b.close >= b.open ? 'rgba(56,184,130,0.32)' : 'rgba(222,102,102,0.32)';
      vol += `<rect x="${(xAt(i) - bW / 2).toFixed(1)}" y="${yV(b.volume).toFixed(1)}" width="${bW.toFixed(1)}" height="${Math.max(1, vTop + vH - yV(b.volume)).toFixed(1)}" fill="${c}"/>`;
    });

    const last = bars[bars.length - 1];
    const ly = yAt(last.close).toFixed(1);
    const ref = `<line x1="${pad.l}" y1="${ly}" x2="${W - pad.r}" y2="${ly}" stroke="${col}" stroke-dasharray="3,3" opacity="0.6"/><rect x="${W - pad.r + 2}" y="${(Number(ly) - 8.5).toFixed(1)}" width="56" height="17" fill="${col}"/><text x="${W - pad.r + 30}" y="${(Number(ly) + 3.5).toFixed(1)}" text-anchor="middle" fill="#080d16" font-size="10" font-weight="700" font-family="Inter, sans-serif">${last.close.toFixed(last.close >= 1000 ? 0 : 1)}</text>`;

    let xl = '';
    const ticks = Math.min(6, bars.length);
    for (let k = 0; k < ticks; k++) {
      const idx = ticks === 1 ? 0 : Math.round((k / (ticks - 1)) * (bars.length - 1));
      xl += `<text x="${xAt(idx).toFixed(1)}" y="${H - 7}" text-anchor="middle" fill="#8f9cad" font-size="10" font-family="Inter, sans-serif">${bars[idx].label}</text>`;
    }

    const hits = bars.map((_, i) => `<rect class="c-hit" data-i="${i}" x="${(pad.l + i * sW).toFixed(1)}" y="${pad.t}" width="${Math.max(sW, 1).toFixed(1)}" height="${(vTop + vH - pad.t).toFixed(1)}" fill="transparent"/>`).join('');
    return `<svg class="c-svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;">${grid}${body}${vol}${ref}<line class="c-x" x1="0" y1="${pad.t}" x2="0" y2="${vTop + vH}" stroke="rgba(244,239,230,0.3)" stroke-dasharray="3,3" visibility="hidden"/>${xl}${hits}</svg>`;
  }

  function bindHover(wrap, bars, hud) {
    if (!wrap || !hud || !bars.length) return;
    const svg = wrap.querySelector('.c-svg');
    if (!svg) return;
    const cross = svg.querySelector('.c-x');
    const sW = (780 - 8 - 62) / bars.length;
    const show = (b) => {
      hud.innerHTML = `<span><strong>${b.label}</strong></span><span>O <strong>₹${b.open.toFixed(2)}</strong></span><span>H <strong class="up">₹${b.high.toFixed(2)}</strong></span><span>L <strong class="down">₹${b.low.toFixed(2)}</strong></span><span>C <strong class="${b.close >= b.open ? 'up' : 'down'}">₹${b.close.toFixed(2)}</strong></span><span>Vol <strong>${(b.volume / 1000).toFixed(0)}K</strong></span>`;
    };
    show(bars[bars.length - 1]);
    svg.querySelectorAll('.c-hit').forEach((r) => {
      r.addEventListener('mouseenter', () => {
        const i = Number(r.dataset.i);
        show(bars[i]);
        if (cross) { const x = 8 + (i + 0.5) * sW; cross.setAttribute('x1', x.toFixed(1)); cross.setAttribute('x2', x.toFixed(1)); cross.setAttribute('visibility', 'visible'); }
      });
    });
    svg.addEventListener('mouseleave', () => { show(bars[bars.length - 1]); if (cross) cross.setAttribute('visibility', 'hidden'); });
  }

  function spark(st, w = 68, h = 22) {
    const vals = daily(st).bars.slice(-16).map((b) => b.close);
    const min = Math.min(...vals), max = Math.max(...vals), span = max - min || 1;
    const d = vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${(1 + (i / (vals.length - 1)) * (w - 2)).toFixed(1)},${(h - 2 - ((v - min) / span) * (h - 4)).toFixed(1)}`).join(' ');
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;" aria-hidden="true"><path d="${d}" fill="none" stroke="${st.changePct >= 0 ? '#38b882' : '#de6666'}" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  }

  function resetCache() { Object.keys(cache).forEach((k) => delete cache[k]); }

  return { series, stats52, renderSVG, bindHover, spark, resetCache };
})();
