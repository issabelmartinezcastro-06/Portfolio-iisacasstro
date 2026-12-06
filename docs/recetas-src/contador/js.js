/* Cuenta atrás semanal (o a una fecha única). Calcula el siguiente día y hora en la zona horaria de la clase,
   sin librerías de fechas y respetando los cambios de hora de verano, y cuenta hacia atrás cada segundo.
   La fecha se enseña en la zona de quien visita. Prueba otras zonas con ?tz=America/Santiago en la dirección. */
(() => {
  const el = document.querySelector('[data-countdown]');
  if (!el) return;
  const nums = {
    d: el.querySelector('[data-unit="d"]'), h: el.querySelector('[data-unit="h"]'),
    m: el.querySelector('[data-unit="m"]'), s: el.querySelector('[data-unit="s"]'),
  };
  const fecha = el.querySelector('[data-fecha]');
  const horario = {
    timeZone: el.dataset.tz, weekday: +el.dataset.weekday, hour: +el.dataset.hour, minute: +el.dataset.minute,
  };

  // Zona horaria de quien visita (o la de ?tz=… si es válida)
  let zonaVisita;
  const pedida = new URLSearchParams(location.search).get('tz');
  if (pedida) {
    try { new Intl.DateTimeFormat('es', { timeZone: pedida }); zonaVisita = pedida; } catch { zonaVisita = undefined; }
  }

  // ── Fechas en una zona horaria concreta ──
  function partes(date, timeZone) {
    const p = new Intl.DateTimeFormat('en-US', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'short',
    }).formatToParts(date);
    const get = (t) => p.find((x) => x.type === t).value;
    return {
      year: +get('year'), month: +get('month'), day: +get('day'),
      hour: +get('hour'), minute: +get('minute'), second: +get('second'),
      weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
    };
  }
  // Diferencia entre la hora de pared de esa zona y UTC, en ms
  function desfase(date, timeZone) {
    const p = partes(date, timeZone);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - date.getTime();
  }
  // Convierte una hora «de pared» en esa zona a un instante UTC (dos pasadas: así el cambio de hora no la descuadra)
  function deZonaAFecha(year, month, day, hour, minute, timeZone) {
    const intento = Date.UTC(year, month - 1, day, hour, minute);
    let r = intento - desfase(new Date(intento), timeZone);
    r = intento - desfase(new Date(r), timeZone);
    return new Date(r);
  }
  // La próxima vez que llega ese día de la semana a esa hora
  function proxima(ahora, { timeZone, weekday, hour, minute }) {
    const hoy = partes(ahora, timeZone);
    for (let suma = 0; suma <= 8; suma++) {
      const dia = new Date(Date.UTC(hoy.year, hoy.month - 1, hoy.day + suma));
      if (dia.getUTCDay() !== weekday) continue;
      const candidata = deZonaAFecha(dia.getUTCFullYear(), dia.getUTCMonth() + 1, dia.getUTCDate(), hour, minute, timeZone);
      if (candidata.getTime() > ahora.getTime()) return candidata;
    }
    return null;
  }

  const dos = (n) => String(n).padStart(2, '0');
  let ultimoObjetivo = null;

  function tick() {
    const ahora = new Date();
    // Evento único (data-at) o el horario semanal
    const objetivo = el.dataset.at ? new Date(el.dataset.at) : proxima(ahora, horario);
    const diff = objetivo ? Math.max(0, objetivo.getTime() - ahora.getTime()) : 0;
    nums.d.textContent = dos(Math.floor(diff / 86400000));
    nums.h.textContent = dos(Math.floor(diff / 3600000) % 24);
    nums.m.textContent = dos(Math.floor(diff / 60000) % 60);
    nums.s.textContent = dos(Math.floor(diff / 1000) % 60);
    // La fecha solo se reescribe cuando cambia la clase de destino
    if (objetivo && (!ultimoObjetivo || objetivo.getTime() !== ultimoObjetivo.getTime())) {
      ultimoObjetivo = objetivo;
      fecha.textContent = new Intl.DateTimeFormat('es', {
        weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
        timeZoneName: 'short', timeZone: zonaVisita,
      }).format(objetivo);
    }
  }
  tick();
  setInterval(tick, 1000);
})();
