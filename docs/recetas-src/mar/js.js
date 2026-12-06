/* Mar vivo: tres capas de olas, lluvia y rayos según el nivel, y un pez que salta (↑, Espacio o clic).
   Todo se dibuja en un canvas; el nivel (0 a 4) suaviza amplitud, velocidad, colores y cielo hacia el valor elegido. */
(() => {
  const stage = document.querySelector('[data-sea]'); if (!stage) return;
  const cv = stage.querySelector('canvas'), ctx = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(document.documentElement);
  const ACC = (css.getPropertyValue('--accent') || '#c6f19d').trim() || '#c6f19d';           // pez, espuma, salpicaduras
  const EYE = (css.getPropertyValue('--accent-ink') || '#0f1f10').trim() || '#0f1f10';       // ojo del pez

  // ── Lo que puedes cambiar ──
  const AMP = [10, 17, 26, 38, 54];                 // altura de las olas por nivel
  const SPD = [0.5, 0.7, 1, 1.45, 2];               // velocidad de las olas por nivel
  const NAMES = ['mar en calma', 'nivel 2', 'nivel 3', 'nivel 4', 'tormenta'];
  const CAL = [[45, 90, 55], [60, 115, 70], [31, 74, 44]];     // color RGB de cada capa en calma (fondo, medio, frente)
  const STO = [[18, 38, 24], [26, 56, 34], [10, 28, 16]];      // y en tormenta

  const enPantalla = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
  let W = 0, H = 0, dpr = 1, target = 0, lv = 0, t = 0, last = 0, raf = 0, flash = 0, idle = 0;
  const drops = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random(), v: 0.6 + Math.random() * 0.8 }));
  const parts = [];                                 // salpicaduras
  const fish = { y: 0, vy: 0, air: false, rot: 0, tail: 0 };

  function resize() {
    dpr = Math.min(2, devicePixelRatio || 1);
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  // Amplitud y velocidad actuales: mezcla entre el nivel de abajo y el de arriba
  const amp = () => lerp(AMP[Math.floor(lv)], AMP[Math.min(4, Math.ceil(lv))], lv % 1);
  const spd = () => lerp(SPD[Math.floor(lv)], SPD[Math.min(4, Math.ceil(lv))], lv % 1);
  const base = (layer) => H - (200 - layer * 52);
  // Altura de la ola en x: tres senos sumados
  function waveY(x, layer, a, sp) {
    const k = 1 + layer * 0.25;
    return base(layer) - a * (0.55 * Math.sin(x * 0.0055 * k + t * sp * (1 + layer * 0.35) + layer * 2.1) + 0.3 * Math.sin(x * 0.0125 + t * sp * 1.6 + layer) + 0.35 * Math.sin(x * 0.0025 - t * sp * 0.7)) * (1 - layer * 0.18);
  }
  function layer(n, a, sp, foam) {
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W + 8; x += 8) ctx.lineTo(x, waveY(x, n, a, sp));
    ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = mix(CAL[n], STO[n], lv / 4); ctx.fill();
    if (foam) {                                      // línea de espuma
      ctx.beginPath();
      for (let x = 0; x <= W + 8; x += 8) { const y = waveY(x, n, a, sp); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = ACC; ctx.globalAlpha = 0.85; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
    }
  }
  // El pez, dibujado con curvas. Cámbialo por tu personaje (una nave, un pájaro…): se dibuja mirando a la derecha, centrado en (0,0)
  function drawFish(x, y, rot, s) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const flap = fish.air ? 0.55 + 0.45 * Math.sin(t * 22) : 0.12;     // la aleta bate en el aire
    ctx.fillStyle = ACC;
    ctx.beginPath(); ctx.moveTo(30, 0); ctx.quadraticCurveTo(10, -13, -16, -3); ctx.lineTo(-31, -13 - 2 * Math.sin(fish.tail)); ctx.lineTo(-26, 0); ctx.lineTo(-31, 13 + 2 * Math.sin(fish.tail)); ctx.lineTo(-16, 3); ctx.quadraticCurveTo(10, 13, 30, 0); ctx.fill();
    ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.moveTo(10, -3); ctx.quadraticCurveTo(0, -36 * flap, -26, -24 * flap); ctx.quadraticCurveTo(-12, -9, -5, -2); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = EYE; ctx.beginPath(); ctx.arc(20, -3, 2.2, 0, 7); ctx.fill();
    ctx.restore();
  }
  const fx = () => (W > 900 ? W * 0.72 : W * 0.5);                      // dónde está el pez en horizontal
  function splash(x, y, n) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 160, vy: -Math.random() * 200 - 40, life: 1 }); }
  function jump(power = 1) { if (fish.air || still) return; fish.air = true; fish.vy = -(560 + Math.random() * 80) * power; idle = 0; splash(fx(), fish.y, 7); }

  function frame(now) {
    if (document.hidden || !enPantalla(stage)) { last = now; if (!still) raf = requestAnimationFrame(frame); return; }   // fuera de pantalla no se dibuja
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now; t += dt;
    lv += (target - lv) * Math.min(1, dt * 2.2);                         // el nivel se acerca suavemente
    stage.style.setProperty('--storm', (lv / 4).toFixed(3));              // y el cielo con él
    const a = amp(), sp = spd();
    ctx.clearRect(0, 0, W, H);
    if (lv > 2.4) {                                                       // lluvia
      const n = Math.floor((lv - 2.4) * 45);
      ctx.strokeStyle = 'rgba(200,240,200,.35)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let i = 0; i < n; i++) { const d = drops[i]; d.y += dt * d.v * 1.6; d.x -= dt * d.v * 0.25; if (d.y > 1) { d.y = 0; d.x = Math.random() * 1.2; } const x = d.x * W, y = d.y * H; ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 16); }
      ctx.stroke();
    }
    layer(0, a * 0.9, sp * 0.8, false); layer(1, a, sp, true);
    // el pez: nada sobre la ola o vuela
    const x = fx(), surf = waveY(x, 1, a, sp), slope = (waveY(x + 14, 1, a, sp) - waveY(x - 14, 1, a, sp)) / 28;
    fish.tail += dt * (fish.air ? 30 : 8);
    if (fish.air) {
      fish.vy += 1500 * dt; fish.y += fish.vy * dt;
      fish.rot = Math.max(-0.9, Math.min(0.9, Math.atan2(fish.vy, 340)));
      if (fish.vy > 0 && fish.y >= surf - 4) { fish.air = false; splash(x, surf, 9); }
    } else {
      fish.y += (surf - 6 - fish.y) * Math.min(1, dt * 14); fish.rot = Math.atan(slope) * 0.9;
      idle += dt; if (idle > 3.2 && !still) jump(0.7 + Math.random() * 0.4);   // si nadie lo toca, salta solo
    }
    drawFish(x, fish.y, fish.rot, Math.max(0.9, Math.min(1.5, W / 900)));
    layer(2, a * 1.1, sp * 1.15, false);                                  // la ola de delante tapa al pez
    for (let i = parts.length - 1; i >= 0; i--) {                         // salpicaduras
      const p = parts[i]; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 1.6;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = p.life; ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (lv > 2.5 && Math.random() < 0.004 * lv) flash = 0.4;              // rayo
    if (flash > 0.01) { ctx.fillStyle = `rgba(214,255,200,${flash})`; ctx.fillRect(0, 0, W, H); flash *= 0.86; }
    if (!still) raf = requestAnimationFrame(frame);
  }
  // «Reducir movimiento»: una sola imagen fija
  function still1() { resize(); t = 1; fish.y = waveY(fx(), 1, AMP[0], SPD[0]) - 6; frame(performance.now()); }

  resize(); fish.y = H;
  new ResizeObserver(() => { resize(); if (still) still1(); }).observe(stage);
  if (still) still1(); else { last = performance.now(); raf = requestAnimationFrame(frame); }

  // Nivel del mar
  const lvl = stage.querySelector('[data-lvl]'), btns = [...stage.querySelectorAll('[data-lv]')];
  btns.forEach((b) => b.addEventListener('click', () => {
    target = +b.dataset.lv;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    lvl.textContent = NAMES[target];
    if (still) { lv = target; still1(); }
  }));
  // Saltar: clic en el mar, ↑ o Espacio (solo con el mar en pantalla)
  stage.addEventListener('pointerdown', (e) => { if (!e.target.closest('a, button, kbd')) jump(); });
  addEventListener('keydown', (e) => {
    if (!enPantalla(stage)) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (e.code === 'ArrowUp') { e.preventDefault(); jump(); }
    else if (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A' && tag !== 'INPUT') { e.preventDefault(); jump(); }
    else if (e.code === 'ArrowDown' && fish.air) { fish.vy += 500; }
  });
})();
