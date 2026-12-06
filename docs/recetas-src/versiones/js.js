/* Historial de versiones con línea de días. La línea la dibuja el JS a partir de los <time datetime> de cada versión;
   al hacer scroll se activa la versión que cruza el 30 % superior de la pantalla, y cada punto de la línea baja hasta su versión. */
(() => {
  const root = document.querySelector('.vers');
  if (!root) return;
  const arts = [...root.querySelectorAll('.ver')];
  const axis = root.querySelector('[data-axis]');
  const rv = root.querySelector('[data-rv]'), rd = root.querySelector('[data-rd]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!arts.length) return;
  if (!still) root.classList.add('vers--anim');          // a partir de aquí las versiones esperan para aparecer

  // ── La línea de días: arriba la versión más nueva (0 %), abajo la más antigua (100 %) ──
  const dayMs = 86400000;
  const day = (a) => Date.parse(a.querySelector('time').dateTime + 'T00:00:00Z');
  const days = arts.map(day);
  const newest = Math.max(...days), oldest = Math.min(...days);
  const span = Math.max(1, Math.round((newest - oldest) / dayMs));
  const fmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const withVersion = new Set(days);
  const dots = [];
  if (axis) {
    const y = (t) => (((newest - t) / dayMs) / span * 100).toFixed(2) + '%';
    // marcas de cada día del rango (con etiqueta solo en los días que tienen versión; si el rango es enorme, solo esos)
    for (let t = newest; t >= oldest; t -= dayMs) {
      const major = withVersion.has(t);
      if (!major && span > 60) continue;
      const tick = document.createElement('span');
      tick.className = 'tick' + (major ? ' tick--r' : '');
      tick.style.setProperty('--y', y(t));
      tick.innerHTML = '<i>' + (major ? fmt.format(t).replace('.', '') : '') + '</i>';
      axis.append(tick);
    }
    // un punto por versión; si hay varias el mismo día, van una al lado de otra
    const porDia = new Map();
    arts.forEach((a, i) => {
      const x = porDia.get(days[i]) || 0;
      porDia.set(days[i], x + 1);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dot';
      b.style.setProperty('--y', y(days[i])); b.style.setProperty('--x', x);
      b.dataset.go = a.id; b.dataset.l = 'v' + a.dataset.v;
      b.setAttribute('aria-label', 'Ir a la versión ' + a.dataset.v + ', ' + a.querySelector('time').textContent);
      axis.append(b); dots.push(b);
    });
  }

  // ── La versión activa ──
  let cur = null;
  const set = (a) => {
    if (!a || a === cur) return;
    cur = a;
    arts.forEach((x) => x.classList.toggle('is-on', x === a));
    dots.forEach((d) => d.classList.toggle('is-on', d.dataset.go === a.id));
    if (rv) {
      rv.textContent = 'v' + a.dataset.v; rd.textContent = a.dataset.date;
      [rv, rd].forEach((e) => { e.classList.remove('flip'); void e.offsetWidth; e.classList.add('flip'); });
    }
  };
  // Con cada scroll: las versiones que ya entran en pantalla aparecen y la que cruza el 30 % superior es la activa
  const mirar = () => {
    const h = innerHeight;
    let activa = arts[0];
    for (const a of arts) {
      const r = a.getBoundingClientRect();
      if (r.top < h * 0.92) a.classList.add('is-in');
      if (r.top < h * 0.3) activa = a;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) activa = arts[arts.length - 1];   // al final de la página, la última
    set(activa);
  };
  addEventListener('scroll', mirar, { passive: true });
  addEventListener('resize', mirar);
  mirar();

  dots.forEach((d) => d.addEventListener('click', () => {
    const t = document.getElementById(d.dataset.go);
    t.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    set(t);
  }));
})();
