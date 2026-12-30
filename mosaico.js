// Reparte las fotos en filas que llenan todo el ancho, también la última, sin recortarlas.
document.querySelectorAll('.galeria').forEach(galeria => {
  const fotos = [...galeria.querySelectorAll('a')];
  const r = fotos.map(a => parseFloat(a.style.getPropertyValue('--r')));
  const sola = fotos.map(a => a.classList.contains('sola'));
  const n = fotos.length;
  if (n < 2) { galeria.classList.add('unica'); return; }
  const fijas = parseInt(galeria.dataset.fila) || 0; // fotos por fila, si se han fijado
  // las filas fijas se cuentan a partir de la última foto que va sola
  const base = [0];
  for (let i = 1; i <= n; i++) base[i] = sola[i - 1] ? i : base[i - 1];
  let anterior = 0;

  const repartir = () => {
    const e = getComputedStyle(galeria);
    const ancho = galeria.clientWidth - parseFloat(e.paddingLeft) - parseFloat(e.paddingRight);
    if (ancho <= 0 || Math.abs(ancho - anterior) < 0.5) return;
    anterior = ancho;
    const hueco = parseFloat(e.columnGap) || 0;
    const borde = 2 * (parseFloat(getComputedStyle(fotos[0].firstElementChild).borderLeftWidth) || 0); // marco, si lo hay
    const ideal = ancho < 600 ? (n < 5 ? 130 : 105) : n < 7 ? 240 : 180;

    // Busca la división en filas cuyas alturas se acercan más a la ideal.
    const coste = [0], corte = [0];
    for (let j = 1; j <= n; j++) {
      coste[j] = Infinity;
      for (let i = j - 1, suma = 0; i >= 0; i--) {
        if (i < j - 1 && (sola[i] || sola[j - 1])) break;
        suma += r[i];
        if (fijas && j - i > fijas) break;
        if (fijas && !sola[i] && (j - i < fijas && j < n && !sola[j] || (i - base[i]) % fijas)) continue;
        const h = (ancho - hueco * (j - i - 1) - borde * (j - i)) / suma;
        const c = coste[i] + Math.log(h / ideal) ** 2;
        if (c < coste[j]) { coste[j] = c; corte[j] = i; }
        if (h < ideal / 4) break;
      }
    }
    // Anchos en proporción a la fila: si la ventana cambia, la fila sigue llena.
    for (let j = n; j > 0; j = corte[j]) {
      const i = corte[j];
      const suma = r.slice(i, j).reduce((x, y) => x + y, 0);
      for (let k = i; k < j; k++) {
        fotos[k].style.width = `calc((100% - ${hueco * (j - i - 1) + borde * (j - i)}px) * ${(r[k] / suma).toFixed(6)} + ${borde - 0.05}px)`;
      }
    }
    galeria.classList.add('montada');
  };
  repartir();
  new ResizeObserver(repartir).observe(galeria);
});