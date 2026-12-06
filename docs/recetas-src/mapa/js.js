/* 4. Stack: el mapa de herramientas. Eliges un proyecto (con el ratón, el teclado o tocando) y se iluminan
   las que usó, unidas por líneas de la app a la base de datos. Las fichas se agrandan como un dock al acercar el ratón.
   Cada herramienta lleva su nombre en texto. Con movimiento reducido: sin dock y las líneas salen ya dibujadas. */
(() => {
  const map = document.querySelector('[data-map]');
  if (!map) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tiles = [...map.querySelectorAll('.tool')];
  const btns = [...document.querySelectorAll('[data-proj]')];
  const svg = map.querySelector('svg');
  let cur = null, pinned = null;

  function lines() {
    svg.replaceChildren();
    if (!cur) return;
    const rc = map.getBoundingClientRect();
    const lit = tiles.filter((t) => t.classList.contains('is-on') && !t.dataset.in.includes('noline'));
    const byRow = new Map();
    lit.forEach((t) => { const r = +t.dataset.row; byRow.set(r, [...(byRow.get(r) || []), t]); });
    const keys = [...byRow.keys()].sort((a, b) => a - b);
    const pt = (t, top) => { const r = t.querySelector('.tool__ico').getBoundingClientRect(); return [r.left + r.width / 2 - rc.left, (top ? r.top : r.bottom) - rc.top]; };
    for (let i = 0; i < keys.length - 1; i++) for (const a of byRow.get(keys[i])) for (const b of byRow.get(keys[i + 1])) {
      const [ax, ay] = pt(a, false), [bx, by] = pt(b, true), m = (by - ay) / 2;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M${ax} ${ay}C${ax} ${ay + m} ${bx} ${by - m} ${bx} ${by}`);
      svg.append(path);
      if (!still) { const L = path.getTotalLength(); path.style.strokeDasharray = L; path.style.strokeDashoffset = L; requestAnimationFrame(() => requestAnimationFrame(() => { path.style.strokeDashoffset = 0; })); }
    }
  }
  const outN = document.querySelector('.pick__n'), outT = document.querySelector('.pick__t'), outD = document.querySelector('.pick__d');
  let nRaf = 0;
  function readout(key) {
    if (!outN) return;
    const b = btns.find((x) => x.dataset.proj === key);
    const to = key ? tiles.filter((t) => t.classList.contains('is-on')).length : tiles.length;
    outT.textContent = b ? b.dataset.name : 'Todo el stack';
    outD.textContent = b ? b.dataset.sub + ' · ' + to + ' herramientas' : tiles.length + ' herramientas. Elige un proyecto.';
    cancelAnimationFrame(nRaf);
    const from = +outN.textContent || 0, t0 = performance.now();
    if (still) { outN.textContent = to; return; }
    const tick = (now) => { const k = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3); outN.textContent = Math.round(from + (to - from) * e); if (k < 1) nRaf = requestAnimationFrame(tick); };
    nRaf = requestAnimationFrame(tick);
  }
  function show(key) {
    cur = key;
    tiles.forEach((t) => { const hit = !key || t.dataset.in.split(' ').includes(key); t.classList.toggle('is-on', !!key && hit); t.classList.toggle('is-dim', !!key && !hit); });
    btns.forEach((b) => b.classList.toggle('is-on', b.dataset.proj === key));
    readout(key);
    lines();
  }
  btns.forEach((b) => {
    const k = b.dataset.proj;
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(k); });
    b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(pinned); });
    b.addEventListener('focus', () => show(k));
    b.addEventListener('blur', () => show(pinned));
    b.addEventListener('click', () => { pinned = pinned === k ? null : k; btns.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.proj === pinned))); show(pinned); });
  });
  addEventListener('resize', lines);

  // dock: las fichas crecen según lo cerca que pasa el ratón
  if (still) return;
  const icos = tiles.map((t) => t.querySelector('.tool__ico'));
  let raf = 0, mx = 0, my = 0, centers = [];
  const measure = () => { centers = icos.map((i) => { const r = i.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); };
  const paint = () => {
    raf = 0;
    icos.forEach((ico, i) => {
      const d = Math.hypot(mx - centers[i][0], my - centers[i][1]), k = Math.max(0, 1 - d / 130), e = k * k;
      ico.style.transform = e > 0.003 ? `translateY(${(-8 * e).toFixed(1)}px) scale(${(1 + 0.42 * e).toFixed(3)})` : '';
    });
  };
  map.addEventListener('pointerenter', measure);
  map.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(paint); });
  map.addEventListener('pointerleave', () => { mx = my = -9999; if (!raf) raf = requestAnimationFrame(paint); });
  addEventListener('scroll', () => { if (matchMedia('(hover:hover)').matches) measure(); }, { passive: true });
})();
