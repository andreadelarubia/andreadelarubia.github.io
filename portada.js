// Portada: los títulos de los proyectos están tenues en la fotografía y se iluminan cerca del puntero.
// En pantallas táctiles no hace falta: la hoja de estilo los deja siempre a la vista.
{
  const zona = document.querySelector('.inicio');
  const caja = document.querySelector('.ocultos');
  const titulos = [...caja.querySelectorAll('a')];
  const luz = (a, v) => a.style.setProperty('--o', v.toFixed(2));
  const apagar = () => titulos.forEach(a => luz(a, a === document.activeElement ? 1 : reposo));
  const reposo = 0.5; // siempre se intuyen, sin competir con la fotografía
  let presentacion = 0;

  zona.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    clearTimeout(presentacion);
    const alcance = Math.max(110, caja.clientWidth * 0.15);
    const d = titulos.map(a => {
      const r = a.getBoundingClientRect();
      return Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom));
    });
    const cerca = d.indexOf(Math.min(...d));
    titulos.forEach((a, i) => luz(a, i === cerca ? 1 : reposo + Math.max(0, 1 - d[i] / alcance) * 0.3));
  });
  zona.addEventListener('pointerleave', apagar);

  // Con el teclado, cada título se ilumina al recibir el foco.
  titulos.forEach(a => {
    a.addEventListener('focus', () => { clearTimeout(presentacion); apagar(); });
    a.addEventListener('blur', () => luz(a, reposo));
  });

  // Al entrar, los títulos asoman un momento para mostrar que están ahí.
  titulos.forEach(a => luz(a, 0.85));
  presentacion = setTimeout(apagar, 2600);
}