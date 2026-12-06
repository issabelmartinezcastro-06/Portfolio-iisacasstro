// Tarjeta de identificación colgante con cuerda física. Busca cada [data-lanyard]: dentro van el canvas de la cuerda, el riel y la tarjeta.
// Al entrar cae desde arriba, rebota en la cuerda y se queda quieta. Se arrastra y se lanza; un toque (o Intro / Espacio) le da la vuelta.
(() => {
  const NUM_POINTS = 13;
  const GRAVITY = 0.55;
  const FRICTION = 0.98;   // balanceo libre: justo tras la caída o tras soltarla
  const CALM = 0.94;       // después frena hasta quedarse quieta
  const FREE_MS = 1600;    // cuánto dura el balanceo libre
  const REST = 0.006;      // por debajo de este movimiento (px por fotograma) se considera parada
  const ITERATIONS = 6;
  const TAP = 6;
  const MAX_TILT = 9;
  const CARD_W = 236;
  const CARD_H = 460;

  function buildBarcode(el) {
    el.textContent = "";
    for (let i = 0; i < 30; i++) {
      const bar = document.createElement("span");
      bar.style.height = ((i * 37) % 100 > 40 ? 100 : 55) + "%";
      el.appendChild(bar);
    }
  }

  function buildQR(el, seed) {
    el.textContent = "";
    const on = new Set([0, 1, 2, 9, 10, 11, 18, 19, 20, 6, 7, 8, 15, 16, 17, 24, 25, 26, 54, 55, 56, 63, 64, 65, 72, 73, 74]);
    for (let i = 0; i < 81; i++) {
      const cell = document.createElement("i");
      if (on.has(i) || (i * seed) % 97 < 46) cell.className = "on";
      el.appendChild(cell);
    }
  }

  function mount(scene) {
    const canvas = scene.querySelector(".idcl__rope");
    const rail = scene.querySelector(".idcl__rail");
    const card = scene.querySelector(".idcl__card");
    const flipper = scene.querySelector(".idcl__flipper");
    const hint = scene.querySelector(".idcl__hint");
    const front = scene.querySelector(".idcl__front");
    const back = scene.querySelector(".idcl__back");
    let showingBack = false;
    back.hidden = true;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    scene.querySelectorAll("[data-barcode]").forEach(buildBarcode);
    scene.querySelectorAll("[data-qr]").forEach((el) => buildQR(el, Number(el.dataset.qr) || 928371));

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anchorY = 6;
    let W = 0, H = 0, scale = 1, rest = 140, seg = rest / (NUM_POINTS - 1);
    const anchor = { x: 0, y: anchorY };
    const points = [];

    function layout(first) {
      const rect = scene.getBoundingClientRect();
      W = rect.width; H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // la tarjeta y la cuerda caben en el marco a cualquier ancho
      const avail = H - anchorY - 24;
      scale = Math.max(0.45, Math.min(1, (avail * 0.8) / CARD_H, (W - 48) / CARD_W));
      rest = Math.max(36, Math.min(140, avail - CARD_H * scale));
      seg = rest / (NUM_POINTS - 1);
      anchor.x = W / 2;
      rail.style.left = anchor.x + "px";
      rail.style.top = anchor.y - 3 + "px";
      if (first || !points.length) {
        points.length = 0;
        for (let i = 0; i < NUM_POINTS; i++) {
          const x = anchor.x;
          const y = anchor.y + i * seg;
          points.push({ x, y, oldx: x, oldy: y });
        }
      }
    }
    layout(true);

    let dragging = false, flipped = false;
    // la entrada: la tarjeta cae recta (en el ordenador, desde fuera de la pantalla por detrás de la barra),
    // la cuerda se tensa de golpe y rebota fuerte; cada bote la tira hacia un lado, y luego la física
    // la mece hasta que se queda quieta
    // [altura del bote en px, duración en ms, giro a un lado en grados (el signo es el lado)]
    const DROP_MS = 620, BOUNCES = [[96, 420, 24], [36, 300, -15], [12, 200, 7]];
    let entering = false, freeUntil = 0, enterStart = 0, dropFrom = 0;
    const enterMs = DROP_MS + BOUNCES.reduce((a, b) => a + b[1], 0);
    const room = () => Math.max(0, Math.min(1, (W - CARD_W * scale) / 360));
    function lift(t) {   // a los t ms: cuánto está por encima de su sitio (px) y cuánto gira a un lado (rad)
      if (t < DROP_MS) { const k = t / DROP_MS; return { d: dropFrom * (1 - k * k), a: 0 }; }   // cae acelerando
      t -= DROP_MS;
      for (const [h, d, deg] of BOUNCES) {
        if (t < d) { const k = Math.sin(Math.PI * t / d); return { d: h * k, a: (deg * Math.PI / 180) * k * room() }; }
        t -= d;
      }
      return { d: 0, a: 0 };
    }
    let endX = 0, endY = 0;
    function hang(d, a = 0) {   // la cuerda recta del riel a la tarjeta, d px más corta y girada a rad (sin velocidad)
      const last = points.length - 1, L = rest - d;
      endX = anchor.x + Math.sin(a) * L; endY = anchor.y + Math.cos(a) * L;
      points.forEach((p, i) => {
        const k = L > 0 ? i / last : 0;
        p.x = p.oldx = anchor.x + (endX - anchor.x) * k;
        p.y = p.oldy = anchor.y + (endY - anchor.y) * k;
      });
      if (L <= 0) { endX = anchor.x; endY = anchor.y + L; }
    }
    function drop() {
      if (reduce) return;
      const fromTop = scene.getBoundingClientRect().top < 140;
      dropFrom = fromTop ? rest + CARD_H * scale + anchor.y + 120 : rest;
      entering = true; enterStart = 0;   // el reloj empieza en el primer fotograma visible
    }
    function endEntrance() {
      entering = false;
      hang(0);
      // el último bote la deja yendo hacia el otro lado: sigue meciéndose con esa inercia
      points.forEach((p, i) => { p.oldx = p.x + (5 * room() * i) / (points.length - 1); });
      freeUntil = performance.now() + FREE_MS;
    }
    drop();
    let downPos = { x: 0, y: 0 }, pointer = { x: 0, y: 0 }, lastPointer = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 }, grab = { x: 0, y: 0 };
    let flipTarget = 0, flipCurrent = 0;
    const tilt = { x: 0, y: 0 }, tiltTarget = { x: 0, y: 0 };
    let mouse = null;

    const scenePos = (e) => { const r = scene.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    // solo el extremo de la cuerda (donde cuelga la tarjeta) tiene suelo y techo; el resto solo paredes
    function clamp(p, end = true) {
      const m = (CARD_W * scale) / 2 + 4;
      p.x = Math.max(m, Math.min(W - m, p.x));
      p.y = Math.min(H - CARD_H * scale - 8, p.y);
      if (end && !entering) p.y = Math.max(anchor.y + 20, p.y);
      return p;
    }

    function step() {
      const last = points.length - 1;
      const f = dragging || performance.now() < freeUntil ? FRICTION : CALM;
      for (let i = 1; i <= last; i++) {
        if (dragging && i === last) continue;
        const p = points[i];
        const vx = (p.x - p.oldx) * f, vy = (p.y - p.oldy) * f;
        p.oldx = p.x; p.oldy = p.y;
        p.x += vx; p.y += vy + GRAVITY;
      }
      points[0].x = anchor.x; points[0].y = anchor.y;
      if (dragging) { points[last].x = pointer.x; points[last].y = pointer.y; }
      for (let k = 0; k < ITERATIONS; k++) {
        for (let i = 0; i < last; i++) {
          const a = points[i], b = points[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = (seg - dist) / dist;
          const ox = dx * diff * 0.5, oy = dy * diff * 0.5;
          if (i !== 0) { a.x -= ox; a.y -= oy; }
          if (!(dragging && i + 1 === last)) { b.x += ox; b.y += oy; }
        }
      }
      for (let i = 1; i <= last; i++) clamp(points[i], i === last);
    }

    function ribbon(path, style, width) {
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        const p = path[i];
        if (p.cx !== undefined) ctx.quadraticCurveTo(p.x, p.y, p.cx, p.cy); else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = style; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.stroke();
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const path = [{ x: points[0].x, y: points[0].y }];
      for (let i = 1; i < points.length - 1; i++) {
        path.push({ x: points[i].x, y: points[i].y, cx: (points[i].x + points[i + 1].x) / 2, cy: (points[i].y + points[i + 1].y) / 2 });
      }
      path.push({ x: points[points.length - 1].x, y: points[points.length - 1].y });
      const w = 16 * Math.max(0.7, scale);
      ctx.save(); ctx.translate(2, 4); ctx.globalAlpha = 0.3; ribbon(path, "#000", w); ctx.restore();
      ribbon(path, "#8fc45a", w);
      ribbon(path, "rgba(0,0,0,.25)", w + 0.5);
      ribbon(path, "#8fc45a", w - 2.5);
      ribbon(path, "rgba(255,255,255,.12)", 3);
      // la marca en la cinta (una «v» pequeña; cámbiala por tu símbolo)
      const mi = Math.floor(points.length * 0.3), m = points[mi], a = points[mi - 1], b = points[mi + 1];
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2);
      ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1.3; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(-4, 3.5); ctx.lineTo(0, -3.5); ctx.lineTo(4, 3.5); ctx.stroke();
      ctx.restore();
      // la pinza metálica
      ctx.save();
      ctx.translate(anchor.x, anchor.y - 2);
      const g = ctx.createLinearGradient(-11, -9, 11, 9);
      g.addColorStop(0, "#e7e9ec"); g.addColorStop(0.35, "#aeb2b8"); g.addColorStop(0.65, "#7c8087"); g.addColorStop(1, "#4d5157");
      ctx.fillStyle = g;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-11, -9, 22, 16, 4); else ctx.rect(-11, -9, 22, 16);
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#3a3d42"; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function placeEntering(a) {
      card.style.left = endX - CARD_W / 2 + "px";
      card.style.top = endY + "px";
      card.style.transform = `rotate(${-a}rad) scale(${scale})`;
    }
    function place() {
      const last = points[points.length - 1], prev = points[points.length - 2];
      const angle = Math.atan2(last.y - prev.y, last.x - prev.x) - Math.PI / 2;
      card.style.left = last.x - CARD_W / 2 + "px";
      card.style.top = last.y + "px";
      card.style.transform = `rotate(${angle}rad) scale(${scale})`;
    }

    function tiltAndSheen() {
      flipCurrent += (flipTarget - flipCurrent) * (reduce ? 1 : 0.16);
      if (!dragging && mouse && !reduce) {
        const r = card.getBoundingClientRect(), s = scene.getBoundingClientRect();
        const cx = r.left - s.left + r.width / 2, cy = r.top - s.top + r.height / 2;
        tiltTarget.y = Math.max(-1, Math.min(1, (mouse.x - cx) / (r.width / 2))) * MAX_TILT;
        tiltTarget.x = -Math.max(-1, Math.min(1, (mouse.y - cy) / (r.height / 2))) * MAX_TILT;
        card.style.setProperty("--mx", Math.max(0, Math.min(100, ((mouse.x - (r.left - s.left)) / r.width) * 100)) + "%");
        card.style.setProperty("--my", Math.max(0, Math.min(100, ((mouse.y - (r.top - s.top)) / r.height) * 100)) + "%");
        card.classList.add("is-hover");
      } else {
        tiltTarget.x = 0; tiltTarget.y = 0;
        card.classList.remove("is-hover");
      }
      tilt.x += (tiltTarget.x - tilt.x) * 0.12;
      tilt.y += (tiltTarget.y - tilt.y) * 0.12;
      flipper.style.transform = `rotateY(${flipCurrent + tilt.y}deg) rotateX(${tilt.x}deg)`;
      // solo la cara que mira al frente existe para el teclado, el lector de pantalla y los clics
      const backOn = flipCurrent > 90;
      if (backOn !== showingBack) {
        showingBack = backOn;
        front.hidden = backOn; back.hidden = !backOn;
      }
    }

    let raf = 0, visible = true;
    // quieta: sin arrastre, sin balanceo, sin giro a medias y sin el ratón encima -> deja de animar
    function still() {
      if (dragging || entering || mouse || performance.now() < freeUntil) return false;
      if (Math.abs(flipTarget - flipCurrent) > 0.1 || Math.abs(tilt.x) + Math.abs(tilt.y) > 0.05) return false;
      return points.every((p) => Math.abs(p.x - p.oldx) + Math.abs(p.y - p.oldy) < REST);
    }
    // al pararse queda recta del todo (los últimos grados de balanceo no se ven, pero torcida sí)
    function straighten() {
      points.forEach((p, i) => { p.x = p.oldx = anchor.x; p.y = p.oldy = anchor.y + i * seg; });
      draw(); place();
    }
    function frame() {
      if (entering) {
        if (!enterStart) enterStart = performance.now();
        const t = performance.now() - enterStart;
        if (t >= enterMs) endEntrance(); else { const l = lift(t); hang(l.d, l.a); draw(); placeEntering(l.a); tiltAndSheen(); raf = requestAnimationFrame(frame); return; }
      }
      step(); draw(); place(); tiltAndSheen();
      if (still()) { straighten(); raf = 0; return; }
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    }
    const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };

    function flip() {
      flipped = !flipped;
      flipTarget = flipped ? 180 : 0;
      card.setAttribute("aria-pressed", String(flipped));
      const last = points[points.length - 1];
      last.oldx = last.x; last.oldy = last.y;
      wake();
    }
    const done = () => hint && hint.classList.add("is-hidden");

    card.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a")) return;
      e.preventDefault();
      if (entering) endEntrance();
      dragging = true; done();
      try { card.setPointerCapture(e.pointerId); } catch { /* un puntero que ya no existe */ }
      // la tarjeta se coge por donde se toca: se guarda la distancia al extremo de la cuerda
      const pos = scenePos(e), end = points[points.length - 1];
      grab.x = pos.x - end.x; grab.y = pos.y - end.y;
      downPos = { ...pos };
      pointer = clamp({ x: end.x, y: end.y }); lastPointer = { ...pointer };
      velocity.x = 0; velocity.y = 0;
      wake();
    });
    window.addEventListener("pointermove", (e) => {
      const pos = scenePos(e);
      mouse = pos.x >= 0 && pos.y >= 0 && pos.x <= W && pos.y <= H ? pos : null;
      if (mouse) wake();
      if (!dragging) return;
      const c = clamp({ x: pos.x - grab.x, y: pos.y - grab.y });
      velocity.x = c.x - lastPointer.x; velocity.y = c.y - lastPointer.y;
      lastPointer = c; pointer = c;
    });
    const up = (e) => {
      if (!dragging) return;
      dragging = false;
      const pos = scenePos(e);
      const last = points[points.length - 1];
      if (Math.hypot(pos.x - downPos.x, pos.y - downPos.y) < TAP) { flip(); return; }
      // un tirón muy brusco no la lanza fuera del marco
      freeUntil = performance.now() + FREE_MS;
      const v = Math.hypot(velocity.x, velocity.y), k = v > 28 ? 28 / v : 1;
      last.oldx = last.x - velocity.x * k; last.oldy = last.y - velocity.y * k;
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); done(); flip(); }
    });
    // el marco cambia de alto con la carga de fuentes y al girar el móvil: recoloca la cuerda
    if ("ResizeObserver" in window) {
      let lastW = W, lastH = H;   // el primer aviso del observador no deshace la caída
      new ResizeObserver(() => {
        const r = scene.getBoundingClientRect();
        if (Math.abs(r.width - lastW) < 1 && Math.abs(r.height - lastH) < 1) return;
        lastW = r.width; lastH = r.height;
        layout(true); wake();
      }).observe(scene);
    } else {
      window.addEventListener("resize", () => { layout(true); wake(); });
    }
    document.addEventListener("visibilitychange", wake);
    // solo anima mientras el marco está en pantalla (se comprueba la posición, no un observador)
    const onScreen = () => { const r = scene.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const watch = () => { const v = onScreen(); if (v !== visible) { visible = v; wake(); } };
    window.addEventListener("scroll", watch, { passive: true }); setInterval(watch, 400);

    // primer fotograma: en su sitio, o fuera de la vista si va a caer
    if (entering) { hang(dropFrom); draw(); placeEntering(0); } else { step(); draw(); place(); }
    tiltAndSheen();
    wake();
  }

  const start = () => document.querySelectorAll("[data-lanyard]").forEach(mount);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
