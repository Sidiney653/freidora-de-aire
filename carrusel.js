for (const galeria of document.querySelectorAll('[data-carousel]')) {
  const pista = galeria.querySelector('.track');
  const slides = [...pista.children];
  const puntos = [...galeria.querySelectorAll('[data-item]')];
  const anterior = galeria.querySelector('.prev');
  const siguiente = galeria.querySelector('.next');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let actual = 0, frame = 0;
  const paso = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const maximo = () => Math.round((pista.scrollWidth - pista.clientWidth) / Math.max(1, paso()));
  function pintar() {
    const max = maximo();
    puntos.forEach((b,i) => {
      b.hidden = i > max;
      b.setAttribute('aria-pressed', String(i === actual));
    });
  }
  function ir(n) {
    const max = maximo();
    actual = (n + max + 1) % (max + 1);
    pista.scrollTo({left: actual * paso(), behavior: reduce.matches ? 'instant' : 'smooth'});
    pintar();
  }
  anterior.addEventListener('click', () => ir(actual - 1));
  siguiente.addEventListener('click', () => ir(actual + 1));
  puntos.forEach((b,i) => b.addEventListener('click', () => ir(i)));
  pista.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    ir(actual + (e.key === 'ArrowRight' ? 1 : -1));
  });
  pista.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      actual = Math.min(maximo(), Math.round(pista.scrollLeft / Math.max(1, paso())));
      pintar();
    });
  }, {passive:true});
  new ResizeObserver(pintar).observe(pista);
  pintar();
}
