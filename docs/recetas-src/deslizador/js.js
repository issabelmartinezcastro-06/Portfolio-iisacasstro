/* Deslizador para escribirme. Arrastra el botón hasta el final y se abre el correo (Intro o Espacio también lo abren). */
(() => {
  const el = document.querySelector('[data-slide]');
  if (!el) return;
  const knob = el.querySelector('.slide__knob'), labels = el.querySelectorAll('.slide__label, .slide__fill span');
  let max = 0, drag = null, done = false;
  const set = (x) => el.style.setProperty('--x', x + 'px');
  const measure = () => { const w = el.clientWidth; max = w - knob.offsetWidth - 16; el.style.setProperty('--tw', w + 'px'); };
  const finish = () => {
    if (done) return; done = true; measure(); set(max); el.classList.add('is-done');
    labels.forEach((l) => { l.textContent = 'Abriendo tu correo…'; });
    setTimeout(() => { location.href = el.dataset.href; }, 500);
    setTimeout(() => { done = false; el.classList.remove('is-done'); set(0); labels.forEach((l) => { l.textContent = 'Desliza para escribirme'; }); }, 3500);
  };
  knob.addEventListener('pointerdown', (e) => {
    if (done) return; measure(); drag = e.clientX - (parseFloat(el.style.getPropertyValue('--x')) || 0);
    el.classList.add('is-drag'); knob.setPointerCapture(e.pointerId); e.preventDefault();
  });
  knob.addEventListener('pointermove', (e) => { if (drag === null) return; set(Math.max(0, Math.min(max, e.clientX - drag))); });
  const end = () => {
    if (drag === null) return; drag = null; el.classList.remove('is-drag');
    const x = parseFloat(el.style.getPropertyValue('--x')) || 0;
    if (x / max > 0.88) finish(); else set(0);
  };
  knob.addEventListener('pointerup', end); knob.addEventListener('pointercancel', end);
  knob.addEventListener('keydown', (e) => { if (['Enter', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); finish(); } });
  knob.addEventListener('click', (e) => { if (e.detail === 0) return; });
  addEventListener('resize', () => { measure(); if (!done) set(0); });
  measure();
})();
