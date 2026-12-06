/* Lista con vista previa (peek). Una lista de filas [data-peek-to="clave"] y, al lado, vistas previas [data-peek-for="clave"]:
   se ve la de la fila bajo el ratón, con el foco o tras un toque. El cambio es instantáneo (nada se desvanece). */
(() => {
  document.querySelectorAll('[data-peek]').forEach((root) => {
    const rows = [...root.querySelectorAll('[data-peek-to]')];
    const pics = [...root.querySelectorAll('[data-peek-for]')];
    if (!rows.length || !pics.length) return;
    let cur = null;

    const show = (row) => {
      const pic = pics.find((p) => p.dataset.peekFor === row.dataset.peekTo);
      if (!pic || row === cur) return;
      cur = row;
      // La fila activa se marca solo cuando la vista previa está al lado (desde 720 px); apilada, la lista queda lisa
      const wide = matchMedia('(min-width: 720px)').matches;
      rows.forEach((r) => r.classList.toggle('is-on', wide && r === row));
      pics.forEach((p) => { p.hidden = p !== pic; });
    };

    // Precarga: todas las imágenes se piden ya, para que un cambio nunca enseñe un hueco vacío
    root.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });

    show(rows.find((r) => pics.some((p) => !p.hidden && p.dataset.peekFor === r.dataset.peekTo)) || rows[0]);
    rows.forEach((r) => {
      r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(r); });
      r.addEventListener('focusin', () => show(r));
      r.addEventListener('click', (e) => { if (!e.target.closest('a, button, input, select, textarea')) show(r); });
    });
  });
})();
