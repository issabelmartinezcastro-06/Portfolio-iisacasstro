/* Ventana de código: las líneas entran una a una al llegar a ella (solo una vez). Sin JS, el código se ve entero. */
(() => {
  const el = document.querySelector('[data-code]');
  if (!el) return;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) el.classList.add('code--anim');   // a partir de aquí las líneas esperan
  el.querySelectorAll('.l').forEach((l, i) => l.style.setProperty('--i', i));                     // retraso de 120 ms por línea
  // Entran cuando un tercio de la ventana ya se ve (se mira al cargar, al hacer scroll y cada medio segundo por si acaso)
  const llegar = () => {
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight - r.height * 0.35) { el.classList.add('is-in'); removeEventListener('scroll', llegar); clearInterval(id); }
  };
  addEventListener('scroll', llegar, { passive: true });
  const id = setInterval(llegar, 500);
  llegar();
})();
