/* Cabecera partida por un péndulo (adaptación del «Pendulum Wipe Hero» de 21st.dev).
   Un cordón con retraso (péndulo doble) reparte la cabecera en dos caras: la normal a la izquierda y su copia en negativo a la derecha.
   Se agarra y se lanza, se mueve con las flechas, se pausa con el botón y se queda quieto con «reducir movimiento». */
(() => {
  const raiz = document.querySelector('[data-pendulo]');
  if (!raiz) return;
  const base = raiz.querySelector('.pendulo__base');
  const sombra = raiz.querySelector('.pendulo__sombra');
  const [lineaSombra, linea, brillo] = raiz.querySelectorAll('.pendulo__cordon line');
  const cajaCarta = raiz.querySelector('.pendulo__carta');
  const carta = raiz.querySelector('.pendulo__obj');
  const pausa = raiz.querySelector('.pendulo__pausa');

  // Constantes del péndulo (puedes tocarlas: g = gravedad, c1/c2 = rozamiento, retrasoMax = cuánto se queda atrás la carta)
  const F = { g: 4.6, l1: 1, l2: 0.08, m1: 1.5, m2: 1, c1: 0.2, c2: 3, mano: 70, retrasoMax: 1.05, tope: 900, dt: 1 / 240 };
  // Medidas del dibujo de la carta (viewBox del SVG): el remache queda en (0,0)
  const CAJA = { x: -128, y: -34, w: 256, h: 194 };
  const PROPORCION = CAJA.h / CAJA.w;
  const REMACHE = -CAJA.y / CAJA.h;

  // La cara en negativo: una copia de la cabecera, solo visual (sin ids, sin foco, oculta a lectores de pantalla)
  const neg = document.createElement('div');
  neg.className = 'pendulo__neg';
  neg.setAttribute('aria-hidden', 'true');
  neg.style.clipPath = 'polygon(0 0,0 0,0 0)';
  const copia = base.cloneNode(true);
  copia.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  copia.querySelectorAll('[data-pendulo-titulo]').forEach((n) => n.removeAttribute('data-pendulo-titulo'));
  copia.querySelectorAll('a, button, input, select, textarea').forEach((n) => n.setAttribute('tabindex', '-1'));
  neg.append(copia);
  raiz.append(neg);

  // Estado: s = ángulos y velocidades del cordón (a1, w1) y de la carta (a2, w2)
  const E = { s: { a1: -0.5, w1: 0, a2: -0.5, w2: 0 }, w: 0, h: 0, titulo: null, arrastre: null, ultimoGesto: -1e9, t0: 0, reducido: false, raton: null, pausado: false };

  // ── Física ──
  function aceleracionLibre(s, empuje) {
    const { g, l1, l2, m1, m2, c1, c2 } = F;
    const d = s.a1 - s.a2;
    const den = 2 * m1 + m2 - m2 * Math.cos(2 * d);
    const acc1 = (-g * (2 * m1 + m2) * Math.sin(s.a1) - m2 * g * Math.sin(s.a1 - 2 * s.a2) - 2 * Math.sin(d) * m2 * (s.w2 * s.w2 * l2 + s.w1 * s.w1 * l1 * Math.cos(d))) / (l1 * den);
    const acc2 = (2 * Math.sin(d) * (s.w1 * s.w1 * l1 * (m1 + m2) + g * (m1 + m2) * Math.cos(s.a1) + s.w2 * s.w2 * l2 * m2 * Math.cos(d))) / (l2 * den);
    return [acc1 - c1 * s.w1 + empuje, acc2 - c2 * (s.w2 - s.w1)];
  }
  // Aceleración de la carta cuando el cordón lo lleva la mano
  function aceleracionCarta(s, acc1) {
    const { g, l1, l2, c2 } = F;
    const ax = l1 * (acc1 * Math.cos(s.a1) - s.w1 * s.w1 * Math.sin(s.a1));
    const ay = l1 * (acc1 * Math.sin(s.a1) + s.w1 * s.w1 * Math.cos(s.a1));
    return -((g + ay) * Math.sin(s.a2) + ax * Math.cos(s.a2)) / l2 - c2 * (s.w2 - s.w1);
  }
  function paso(s, empuje, objetivo) {
    const h = F.dt;
    let acc1, acc2;
    if (objetivo === null) {
      [acc1, acc2] = aceleracionLibre(s, empuje);
    } else {
      acc1 = F.mano * (objetivo - s.a1) - 2 * Math.sqrt(F.mano) * s.w1;
      acc2 = aceleracionCarta(s, acc1);
    }
    // La carta no puede quedarse demasiado atrás del cordón
    const lag = s.a2 - s.a1;
    const exceso = Math.abs(lag) - F.retrasoMax;
    if (exceso > 0) acc2 -= Math.sign(lag) * (F.tope * exceso + 14 * Math.abs(s.w2 - s.w1));
    s.w1 += acc1 * h;
    s.w2 += acc2 * h;
    const limite = 1.25;
    if (s.a1 > limite && s.w1 > 0) s.w1 *= 0.9;
    if (s.a1 < -limite && s.w1 < 0) s.w1 *= 0.9;
    s.a1 += s.w1 * h;
    s.a2 += s.w2 * h;
  }
  const amplitud = (s) => {
    const k = F.g / (F.l1 + F.l2);
    const e = (s.w1 * s.w1) / (2 * k) + (1 - Math.cos(s.a1));
    return Math.acos(Math.max(-1, 1 - e));
  };
  // Empuja en el sentido del movimiento hasta llegar a la amplitud deseada
  const bombeo = (s, deseada) => Math.max(-0.7, Math.min(0.9, 9 * (deseada - amplitud(s)))) * (s.w1 / (Math.abs(s.w1) + 0.25));

  // ── Geometría ──
  const anguloDesde = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);
  // Polígono del rectángulo w×h que queda a la derecha de la línea del cordón
  function aLaDerecha(p, a, w, h) {
    const c = Math.cos(a), s = Math.sin(a);
    const lado = (q) => (q[0] - p[0]) * c - (q[1] - p[1]) * s;
    const esquinas = [[0, 0], [w, 0], [w, h], [0, h]];
    const puntos = [];
    for (let i = 0; i < 4; i++) {
      const A = esquinas[i], B = esquinas[(i + 1) % 4];
      const la = lado(A), lb = lado(B);
      if (la >= 0) puntos.push(A);
      if (la >= 0 !== lb >= 0) { const t = la / (la - lb); puntos.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
    }
    return puntos;
  }
  // Ángulos que abarca una caja vista desde el punto de cuelgue
  function abarca(p, x0, y0, x1, y1) {
    const a = [anguloDesde(p, [x0, y0]), anguloDesde(p, [x1, y0]), anguloDesde(p, [x1, y1]), anguloDesde(p, [x0, y1])];
    return [Math.min(...a), Math.max(...a)];
  }
  // Al entrar, el cordón baja y rebota como un muelle hasta su largo
  function caidaInicial(t) {
    const u = Math.max(0, t - 0.15);
    if (u <= 0) return 0.55;
    return 0.55 + 0.45 * Math.min(1.04, 1 - Math.exp(-5.2 * u) * Math.cos(7.5 * u));
  }
  // Largo del cordón, punto de cuelgue (por encima de la cabecera) y tamaño de la carta
  function geometria(w, h, reducido) {
    const largo = Math.max(0.72 * h, Math.min(1.9 * h, 1.25 * w));
    const margen = Math.max(16, Math.min(48, w * 0.034));
    const px = reducido ? w - margen * 0.5 : w / 2; // quieta: cuelga en el borde derecho
    const py = Math.min(0.66 * h - largo, -(w / 2) / Math.tan(0.72));
    return { L: 0.66 * h - py, p: [px, py], tam: Math.max(56, Math.min(104, h * 0.16, w * 0.17)) };
  }

  // ── Medidas: tamaño de la cabecera y caja del título (el balanceo automático lo recorre entero) ──
  const medir = () => {
    const r = raiz.getBoundingClientRect();
    const t = base.querySelector('[data-pendulo-titulo]')?.getBoundingClientRect();
    E.w = r.width; E.h = r.height;
    E.titulo = t ? [t.left - r.left, t.top - r.top, t.right - r.left, t.bottom - r.top] : [r.width * 0.1, r.height * 0.3, r.width * 0.9, r.height * 0.6];
  };
  medir();
  new ResizeObserver(medir).observe(raiz);
  document.fonts?.ready.then(medir);

  // ── Preferencias y visibilidad ──
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  E.reducido = mq.matches;
  mq.addEventListener('change', () => { E.reducido = mq.matches; });
  if (E.reducido) { E.s.a1 = 0; E.s.a2 = 0; }
  // ¿Está la cabecera a la vista? Se mira su posición en cada fotograma (barato y fiable, también dentro de un iframe)
  const enPantalla = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

  // ── Bucle de animación ──
  let antes = performance.now(), acumulado = 0;
  E.t0 = antes;
  const fotograma = (ahora) => {
    requestAnimationFrame(fotograma);
    const dt = Math.min(0.05, (ahora - antes) / 1000);
    antes = ahora;
    const { w, h, titulo } = E;
    if (!w || !h || !titulo || document.hidden || !enPantalla(raiz)) return;
    const { L, p, tam } = geometria(w, h, E.reducido);
    const s = E.s;
    const t = (ahora - E.t0) / 1000;

    // Balanceo automático: si nadie lo toca, se bombea hasta barrer todo el título
    const rango = abarca(p, ...titulo);
    const deseada = Math.max(-rango[0], rango[1]) + 0.06;
    const quieto = ahora - E.ultimoGesto > 3200 && !E.arrastre;
    const empuje = !E.reducido && !E.pausado && !E.arrastre && quieto && t > 1.6 ? bombeo(s, Math.min(1.05, deseada + 0.03)) : 0;

    acumulado += dt;
    let n = 0;
    while (acumulado >= F.dt && n < 40) {
      paso(s, empuje, E.arrastre ? E.arrastre.objetivo : null);
      if (E.pausado && !E.arrastre) s.w1 *= 0.994; // en pausa se frena hasta quedarse quieto
      acumulado -= F.dt;
      n++;
    }
    if (n >= 40) acumulado = 0;

    const a = s.a1;
    const largo = L * (E.reducido ? 1 : caidaInicial(t));
    const fx = p[0] + largo * Math.sin(a);
    const fy = p[1] + largo * Math.cos(a);

    // Recorte de la cara en negativo: lo que queda a la derecha del cordón
    const poli = aLaDerecha(p, a, w, h);
    neg.style.clipPath = poli.length ? 'polygon(' + poli.map((q) => q[0].toFixed(2) + 'px ' + q[1].toFixed(2) + 'px').join(',') + ')' : 'polygon(0 0,0 0,0 0)';
    // Sombra que el corte proyecta sobre la cara normal
    sombra.style.height = (L + h * 2).toFixed(0) + 'px';
    sombra.style.transform = `translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px) rotate(${(-a).toFixed(5)}rad) translateX(-100%)`;
    // El cordón: línea principal, sombra y brillo
    [[linea, 0, 0], [lineaSombra, 7, 11], [brillo, -0.7 * Math.cos(a), 0.7 * Math.sin(a)]].forEach(([l, dx, dy]) => {
      l.setAttribute('x1', (p[0] + dx).toFixed(2)); l.setAttribute('y1', (p[1] + dy).toFixed(2));
      l.setAttribute('x2', (fx + dx).toFixed(2)); l.setAttribute('y2', (fy + dy).toFixed(2));
    });
    // La carta cuelga del final del cordón por su remache
    const ancho = tam * 1.3;
    cajaCarta.style.width = ancho + 'px';
    cajaCarta.style.height = ancho * PROPORCION + 'px';
    cajaCarta.style.transform = `translate(${(fx - ancho / 2).toFixed(2)}px,${(fy - ancho * PROPORCION * REMACHE).toFixed(2)}px)`;
    cajaCarta.style.visibility = 'visible';
    carta.style.transformOrigin = `50% ${(REMACHE * 100).toFixed(1)}%`;
    carta.style.transform = `rotate(${(-s.a2).toFixed(5)}rad)`;
  };
  requestAnimationFrame(fotograma);

  // ── Interacción ──
  const local = (e) => { const r = raiz.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const impulso = (dir, fuerza) => { E.s.w1 += dir * fuerza; E.ultimoGesto = performance.now(); };
  const sentido = () => (E.s.w1 !== 0 ? Math.sign(E.s.w1) : -Math.sign(E.s.a1 || 1));

  carta.addEventListener('pointerdown', (e) => {
    if (!E.w) return;
    carta.setPointerCapture(e.pointerId);
    const { p } = geometria(E.w, E.h, E.reducido);
    const q = local(e), ang = anguloDesde(p, q);
    E.arrastre = { id: e.pointerId, objetivo: ang, historia: [[performance.now(), ang]], movido: 0, x0: q[0], y0: q[1] };
    E.ultimoGesto = performance.now();
  });
  carta.addEventListener('pointermove', (e) => {
    const A = E.arrastre;
    if (!A || A.id !== e.pointerId) return;
    const { p } = geometria(E.w, E.h, E.reducido);
    const q = local(e);
    const ang = Math.max(-1.2, Math.min(1.2, anguloDesde(p, q)));
    A.objetivo = ang;
    A.movido = Math.max(A.movido, Math.hypot(q[0] - A.x0, q[1] - A.y0));
    const ahora = performance.now();
    A.historia.push([ahora, ang]);
    while (A.historia.length > 2 && ahora - A.historia[0][0] > 90) A.historia.shift();
    E.ultimoGesto = ahora;
  });
  const soltar = (e) => {
    const A = E.arrastre;
    if (!A || A.id !== e.pointerId) return;
    E.arrastre = null;
    E.ultimoGesto = performance.now();
    if (A.movido < 6) { impulso(sentido(), 0.75); return; } // un toque sin arrastrar: empujón
    const [t0, a0] = A.historia[0], [t1, a1] = A.historia[A.historia.length - 1];
    const dt = (t1 - t0) / 1000;
    if (dt > 0.008) E.s.w1 = Math.max(-3.2, Math.min(3.2, (a1 - a0) / dt)); // sale con la velocidad del gesto
  };
  carta.addEventListener('pointerup', soltar);
  carta.addEventListener('pointercancel', soltar);

  // Al pasar el ratón por el cordón, lo arrastra un poco
  raiz.addEventListener('pointermove', (e) => {
    if (E.arrastre || e.pointerType !== 'mouse' || !E.w) return;
    const { L, p } = geometria(E.w, E.h, E.reducido);
    const q = local(e), antes = E.raton, ahora = performance.now();
    E.raton = [q[0], q[1], ahora];
    if (!antes || ahora - antes[2] > 80) return;
    const c = Math.cos(E.s.a1), s = Math.sin(E.s.a1);
    const alLargo = (q[0] - p[0]) * s + (q[1] - p[1]) * c;
    const deLado = (q[0] - p[0]) * c - (q[1] - p[1]) * s;
    if (alLargo < 0 || alLargo > L * 1.08 || Math.abs(deLado) > 26) return;
    const mov = (q[0] - antes[0]) * c - (q[1] - antes[1]) * s;
    E.s.w1 += Math.max(-0.12, Math.min(0.12, (mov / L) * 1.6));
    E.ultimoGesto = ahora;
  });

  // Teclado: flechas para balancear, Intro o Espacio para dar un empujón
  carta.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); impulso(e.key === 'ArrowLeft' ? -1 : 1, 0.6); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); impulso(sentido(), 0.75); }
  });

  // Pausar o reanudar el balanceo automático
  pausa.addEventListener('click', () => {
    E.pausado = !E.pausado;
    E.ultimoGesto = performance.now();
    pausa.setAttribute('aria-pressed', String(E.pausado));
    pausa.setAttribute('aria-label', E.pausado ? 'Reanudar el balanceo de la carta' : 'Pausar el balanceo de la carta');
  });
})();
