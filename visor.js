// Visor de imágenes a pantalla completa. Sin él, los enlaces abren la imagen directamente.
{
  const fotos = [...document.querySelectorAll('.galeria a, .composicion a, .ventanas a'), ...document.querySelectorAll('.lateral')];
  if (fotos.length && window.HTMLDialogElement) {
    const d = document.createElement('dialog');
    d.setAttribute('aria-label', 'Visor de imágenes');
    d.innerHTML = '<div class="barra"><p id="num"></p><button id="cerrar">Cerrar</button></div><img alt=""><div class="barra"><button id="ant">Anterior</button><p id="pie"></p><button id="sig">Siguiente</button></div>';
    document.body.append(d);
    const q = s => d.querySelector(s), img = q('img');
    let i = 0, x0 = null;
    const ver = n => {
      i = (n + fotos.length) % fotos.length;
      const a = fotos[i];
      img.src = a.href;
      img.alt = a.querySelector('img').alt;
      q('#num').textContent = `${i + 1} / ${fotos.length}`;
      q('#pie').textContent = a.dataset.pie;
      new Image().src = fotos[(i + 1) % fotos.length].href;
    };
    fotos.forEach((a, n) => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); ver(n); d.showModal();
    }));
    q('#cerrar').onclick = () => d.close();
    q('#ant').onclick = () => ver(i - 1);
    q('#sig').onclick = () => ver(i + 1);
    d.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') ver(i - 1);
      if (e.key === 'ArrowRight') ver(i + 1);
    });
    d.addEventListener('close', () => fotos[i].focus());
    img.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    img.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) ver(i + (dx < 0 ? 1 : -1));
    });
  }
}
