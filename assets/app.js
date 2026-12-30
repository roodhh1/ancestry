// Menú superior y saltos a cada sección.
(function () {
  var raiz = document.documentElement;
  var barra = document.querySelector('.barra');
  if (!barra) return;
  raiz.classList.add('js');

  // ---- menú del teléfono
  var boton = barra.querySelector('.menu-btn');
  function menu(abrir) {
    barra.classList.toggle('abierta', abrir);
    raiz.classList.toggle('menu-abierto', abrir);
    boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    boton.setAttribute('aria-label', abrir ? 'Cerrar el menú' : 'Abrir el menú');
  }
  boton.addEventListener('click', function () { menu(!barra.classList.contains('abierta')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && barra.classList.contains('abierta')) { menu(false); boton.focus(); }
  });
  matchMedia('(min-width:980px)').addEventListener('change', function () { menu(false); });

  // ---- saltos: el destino exacto lo define scroll-margin-top en el CSS
  var calma = matchMedia('(prefers-reduced-motion:reduce)');
  function destino(hash) {
    try { return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch (e) { return null; }
  }
  function ir(el, suave) { el.scrollIntoView({ block: 'start', behavior: suave && !calma.matches ? 'smooth' : 'instant' }); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.pathname !== location.pathname || a.host !== location.host || !a.hash) return;
    var el = destino(a.hash);
    if (!el) return;
    e.preventDefault();
    menu(false);
    if (location.hash !== a.hash) history.pushState(null, '', a.hash);
    ir(el, true);
    // el foco sigue al salto, para teclado y lectores de pantalla
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  });

  // Al llegar desde otra página, volver a alinear cuando ya cargó todo,
  // salvo que la persona ya se haya movido.
  var llego = destino(location.hash), movio = false;
  var nav = performance.getEntriesByType('navigation')[0];
  if (llego && (!nav || nav.type === 'navigate')) {
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) {
      addEventListener(t, function () { movio = true; }, { once: true, passive: true });
    });
    var alinear = function () { if (!movio) ir(llego, false); };
    alinear();
    if (document.fonts) document.fonts.ready.then(alinear);
    addEventListener('load', alinear);
  }

  // ---- marcar en el menú la sección que se está leyendo
  var enlaces = [].slice.call(barra.querySelectorAll('li a[href^="#"]'));
  var secciones = enlaces.map(function (a) { return destino(a.hash); });
  var pendiente = false;
  function marcar() {
    pendiente = false;
    var linea = innerHeight * 0.35, actual = -1;
    secciones.forEach(function (s, i) { if (s.getBoundingClientRect().top <= linea) actual = i; });
    if (innerHeight + scrollY >= raiz.scrollHeight - 4) actual = secciones.length - 1;
    enlaces.forEach(function (a, i) {
      if (i === actual) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); } }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  marcar();
})();
