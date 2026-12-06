/* Terminal que teclea un comando y lo ejecuta, en bucle (unos 3 s por vuelta).
   La imagen final es el HTML tal como está escrito. Cada vuelta teclea el comando en el prompt nuevo y suelta las líneas
   [data-term-out] en orden, clonadas; las antiguas suben de 20 en 20 px y la vuelta acaba en la imagen final, sin saltos.
   Con «reducir movimiento» no hace nada: se queda esa imagen. Se detiene fuera de pantalla y con la pestaña oculta. */
(() => {
  const root = document.querySelector('[data-term]');
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const screen = root.querySelector('[data-term-screen]');
  const track = root.querySelector('[data-term-track]');
  const cmd = root.querySelector('[data-term-cmd]');
  const next = root.querySelector('[data-term-next]');
  const outs = [...root.querySelectorAll('[data-term-out]')];
  const typed = next && next.querySelector('.term__typed');
  if (!screen || !track || !cmd || !next || !typed || !outs.length) return;

  const text = cmd.textContent;
  const fresh = next.cloneNode(true);          // el prompt nuevo, vacío y con su cursor, para el final de cada vuelta
  fresh.removeAttribute('data-term-next');
  const steps = outs.filter((o) => o.hasAttribute('data-term-step')).length || 1;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const enPantalla = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

  // El medidor: la barra en --p (0..1) y el primer número del contador, con el resto del texto como está escrito
  const meter = (el, k) => {
    el.querySelector('.term__bar')?.style.setProperty('--p', String(k / steps));
    const c = el.querySelector('[data-term-count]');
    if (c) { if (c.dataset.termText == null) c.dataset.termText = c.textContent; c.textContent = c.dataset.termText.replace(/\d+/, String(k)); }
  };

  // Scroll de 20 en 20 px (cada línea es una fila) y las líneas que salen por arriba se desvanecen enteras
  const ROW = 20;
  const pad = () => parseFloat(getComputedStyle(track).paddingTop) || 0;
  let added = [];
  const scroll = () => {
    const over = Math.max(0, track.offsetHeight - screen.clientHeight);
    const dy = Math.max(0, Math.ceil((over - 2) / ROW)) * ROW;
    track.style.transform = dy ? `translateY(${-dy}px)` : '';
    const top = dy + pad();
    for (const ln of track.children) ln.classList.toggle('is-gone', ln.offsetTop < top - 1);
  };
  const add = (el) => {
    el.classList.add('is-new'); el.classList.remove('is-gone');
    el.removeAttribute('data-term-out'); el.setAttribute('aria-hidden', 'true');
    track.append(el); added.push(el); scroll();
  };
  // Una tarea llega «en marcha»: un spinner donde irá su tick
  const running = (el) => {
    const tick = el.querySelector('.term__tick');
    if (!tick) return () => {};
    const w = document.createElement('span');
    w.className = 'term__wait'; w.innerHTML = '<i class="term__spin"></i>';
    tick.replaceWith(w);
    return () => { tick.classList.add('is-new'); w.replaceWith(tick); };
  };
  // Vuelta a la imagen final: sin copias, sin scroll, prompt nuevo vacío; nada se anima al volver
  const reset = () => {
    added.forEach((el) => el.remove()); added = [];
    const gone = [...track.querySelectorAll('.is-gone')];
    gone.forEach((el) => { el.style.transition = 'none'; el.classList.remove('is-gone'); });
    track.style.transition = 'none'; track.style.transform = ''; screen.style.height = '';
    typed.textContent = ''; root.classList.remove('is-typing'); next.classList.remove('is-ran');
    void track.offsetHeight;
    track.style.transition = ''; gone.forEach((el) => { el.style.transition = ''; });
  };

  async function vuelta() {
    reset();
    screen.style.height = `${screen.offsetHeight}px`;
    await wait(160);
    root.classList.add('is-typing');
    const per = Math.max(50, Math.min(80, 800 / Math.max(1, text.length)));   // 50 a 80 ms por carácter
    for (let n = 1; n <= text.length; n++) { typed.textContent = text.slice(0, n); await wait(per); }
    root.classList.remove('is-typing');
    await wait(100);
    next.classList.add('is-ran');                       // Intro: el cursor del prompt desaparece
    let bar = null, k = 0;
    for (const o of outs) {
      const c = o.cloneNode(true);
      if (o.hasAttribute('data-term-meter')) { bar = c; meter(c, 0); }
      if (o.hasAttribute('data-term-step')) {
        const asentar = running(c);
        add(c);
        await wait(230);                                 // el scroll y un spinner el tiempo justo para leerse
        asentar();
        if (bar) meter(bar, ++k);
        await wait(30);
      } else {
        add(c);
        if (c.textContent.trim()) await wait(o.hasAttribute('data-term-done') ? 260 : 100);   // la fila en blanco llega con la siguiente
      }
    }
    add(fresh.cloneNode(true));
    await wait(400);
  }
  (async () => { for (;;) { while (document.hidden || !enPantalla(root)) await wait(250); await vuelta(); } })();
})();
