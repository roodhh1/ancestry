// Árbol familiar. Los datos van aquí; el dibujo se adapta al ancho de la pantalla.
// Sitio público: no agregar a familiares vivos.
(function () {
  var root = document.getElementById('arbol-familia');
  if (!root) return;

  // fam: jottar | gimate | mex · lib: nació en el Líbano · x,y: columna y renglón
  var P = {
    jose:      { n: 'José Jottar', a: 'm. antes de 1923', s: 'h', fam: 'jottar', lib: 1, t: 'De Zgharta. Papá de Dolores, Juan y Lázaro. En 1923 ya había muerto.' },
    maria:     { n: 'María Nassif', a: '', s: 'm', fam: 'jottar', lib: 1, t: 'Mamá de Dolores, Juan y Lázaro. Su apellido aparece en las actas como Nocif, Nacis y Nasis.' },
    procopio:  { n: 'Procopio Hernández', a: 'n. c. 1875', s: 'h', fam: 'mex', t: 'Papá de Crisóstomo, Estanislao y Mauro.' },
    guadalupe: { n: 'Guadalupe Godines', a: '', s: 'm', fam: 'mex', t: 'Mamá de Crisóstomo, Estanislao y Mauro.' },
    domingo:   { n: 'Domingo Lasses', a: 'm. c. 1917', s: 'h', fam: 'jottar', t: 'Papá de Amelia. Todavía no sabemos dónde nació. Quizá era de los Lasses de Tulancingo, a quienes la familia recuerda como primos.' },
    dolores:   { n: 'Dolores Jottar Nassif', a: 'n. c. 1892', s: 'm', fam: 'jottar', lib: 1, t: 'En el censo de 1930 era jefa de familia en Huayacocotla y hablaba árabe. Sus hermanos fueron Juan, que se casó en Huayacocotla en 1923, y Lázaro, que murió en la Ciudad de México en 1947.' },
    jacobo:    { n: 'Jacobo Gimate', a: 'c. 1867 – antes de 1923', s: 'h', fam: 'gimate', lib: 1, t: 'Del distrito de Trípoli, probablemente de Ardeh o de un pueblo vecino. Papá de José Jacobo.' },
    emilia:    { n: 'Emilia Raat', a: 'c. 1869 – antes de 1923', s: 'm', fam: 'gimate', lib: 1, t: 'Mamá de José Jacobo. En árabe su apellido era muy probablemente Raad.' },
    jdolores:  { n: 'J. Dolores Cervantes', a: '', s: 'h', fam: 'mex', t: 'Papá de Amparo Cervantes, según el árbol de Rodrigo en Ancestry.' },
    mariac:    { n: 'María Cervantes', a: '', s: 'm', fam: 'mex', t: 'Mamá de Amparo Cervantes, según el árbol de Rodrigo en Ancestry.' },
    juanc:     { n: 'Juan Crisóstomo Hernández Godines', a: 'n. 1904', s: 'h', fam: 'mex', t: 'Nació el 8 de enero de 1904 en Huayacocotla. Se casó con Amelia en 1927. Tuvo dos hermanos, Estanislao y Mauro.' },
    amelia:    { n: 'Amelia Lasses Jottar', a: 'c. 1913 – 1983', s: 'm', fam: 'jottar', t: 'Nació en Huayacocotla y murió en la Ciudad de México. Se casó con Crisóstomo Hernández y, ya viuda, con Darío Dozal.' },
    josej:     { n: 'José Jacobo Gimate', a: 'n. c. 1888', s: 'h', fam: 'gimate', lib: 1, t: 'Comerciante en San Bartolo Tutotepec. Se casó con Honoria Solís en 1917 y, ya viudo, con Amparo Cervantes en 1923.' },
    amparo:    { n: 'Amparo Cervantes', a: 'n. c. 1900', s: 'm', fam: 'mex', t: 'De San Bartolo Tutotepec. Segunda esposa de José Jacobo Gimate.' },
    melesio:   { n: 'Melesio Hernández Jotar', a: '1932 – 2005', s: 'h', fam: 'jottar', t: 'Nació en Huayacocotla y murió en Tulancingo. El «Jotar» le venía de su abuela Dolores.' },
    josefina:  { n: 'Josefina Gimate Cervantes', a: '1928 – 2011', s: 'm', fam: 'gimate', t: 'Nació en San Bartolo Tutotepec y murió en Tulancingo.' },
    ustedes:   { n: 'Los hijos de Melesio y Josefina', a: 'Aquí se juntan las dos familias', s: 'm', fam: 'jottar', t: 'Ustedes. En la prueba de ADN de la mamá de Rodrigo, cerca de la mitad del origen es libanés.' }
  };

  // Parejas: x = columna, y = renglón, hijo = a quién baja la línea, b = año de la boda
  var C = [
    { p: ['jose', 'maria'], y: 0, hijo: 'dolores', g: 'Tatarabuelos' },
    { p: ['procopio', 'guadalupe'], y: 1, x: 0, hijo: 'juanc', g: 'Bisabuelos' },
    { p: ['domingo', 'dolores'], y: 1, x: 1, hijo: 'amelia', g: 'Bisabuelos' },
    { p: ['jacobo', 'emilia'], y: 1, x: 2, hijo: 'josej', g: 'Bisabuelos' },
    { p: ['jdolores', 'mariac'], y: 1, x: 3, hijo: 'amparo', g: 'Bisabuelos' },
    { p: ['juanc', 'amelia'], y: 2, x: 0.5, hijo: 'melesio', g: 'Abuelos', b: '1927' },
    { p: ['josej', 'amparo'], y: 2, x: 2.5, hijo: 'josefina', g: 'Abuelos', b: '1923' },
    { p: ['melesio', 'josefina'], y: 3, x: 1.5, hijo: 'ustedes', g: 'Sus papás', b: 'c. 1953' }
  ];

  var elegido = null, modo = null, NS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt) n.textContent = txt;
    return n;
  }
  function tarjeta(id) {
    var d = P[id], b = el('button', 'pp ' + d.fam);
    b.type = 'button';
    b.dataset.id = id;
    b.setAttribute('aria-pressed', 'false');
    var hombros = 'M7 40c0-9 5.500-13.500 13-13.500S33 31 33 40z';
    var pelo = d.s === 'm' ? '<circle cx="28.500" cy="20" r="3.800"/>' : '';
    b.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="16" r="7.500"/>' + pelo + '<path d="' + hombros + '"/></svg>';
    b.appendChild(el('b', '', d.n));
    if (d.a) b.appendChild(el('small', '', d.a));
    if (d.lib) b.appendChild(el('span', 'lib', 'Líbano'));
    b.addEventListener('click', function (e) { e.stopPropagation(); elegir(id === elegido ? null : id); });
    return b;
  }
  // Toca una vez para abrir la ficha, otra para cerrarla.
  function elegir(id) {
    elegido = id;
    [].forEach.call(root.querySelectorAll('.pp'), function (b) {
      b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false');
    });
    var vieja = root.querySelector('.ficha');
    if (vieja) vieja.remove();
    if (!id) return;
    var d = P[id], f = el('div', 'ficha ' + d.fam);
    f.setAttribute('role', 'status');
    f.appendChild(el('h3', '', d.n));
    f.appendChild(el('p', '', d.t));
    var b = root.querySelector('.pp[data-id="' + id + '"]');
    b.after(f);
    if (modo === 'escritorio') {
      var x = b.offsetLeft + b.offsetWidth / 2 - 165;
      f.style.left = Math.max(0, Math.min(x, root.clientWidth - 330)) + 'px';
      f.style.top = (b.offsetTop + b.offsetHeight + 8) + 'px';
    }
  }

  function escritorio(W) {
    var gap = 18, H = 164, paso = 244, sep = Math.min(26, W * 0.027);
    var w = (W - gap * 4 - sep * 3) / 8, par = w * 2 + gap;
    var pos = {}, lienzo = el('div', 'arbol-lienzo'), svg = document.createElementNS(NS, 'svg');
    lienzo.appendChild(svg);
    function linea(d) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    }
    function pon(id, cx, y, ancho) {
      var b = tarjeta(id);
      b.style.left = (cx - ancho / 2) + 'px';
      b.style.top = y + 'px';
      b.style.width = ancho + 'px';
      b.style.height = H + 'px';
      pos[id] = { x: cx, y: y };
      lienzo.appendChild(b);
    }
    C.forEach(function (c) {
      c.cx = c.x === undefined ? par * 1.5 + sep - w / 2 : par / 2 + c.x * (par + sep);
      pon(c.p[0], c.cx - (w + gap) / 2, c.y * paso, w);
      pon(c.p[1], c.cx + (w + gap) / 2, c.y * paso, w);
    });
    pon('ustedes', C[7].cx, 4 * paso, w * 2 + gap);
    C.forEach(function (c) {
      var y0 = c.y * paso + H / 2, h = pos[c.hijo], quiebre = h.y - 24, dx = h.x - c.cx, r = 9, s = dx < 0 ? -1 : 1;
      linea('M' + (c.cx - gap / 2) + ' ' + y0 + 'H' + (c.cx + gap / 2));
      if (Math.abs(dx) < 2 * r) linea('M' + c.cx + ' ' + y0 + 'V' + h.y);
      else linea('M' + c.cx + ' ' + y0 + 'V' + (quiebre - r) + 'q0 ' + r + ' ' + s * r + ' ' + r + 'H' + (h.x - s * r) + 'q' + s * r + ' 0 ' + s * r + ' ' + r + 'V' + h.y);
      var g = el('span', 'gl', c.g);
      if (c.b) g.appendChild(el('small', '', 'boda ' + c.b));
      g.style.left = c.cx + 'px';
      g.style.top = (c.y * paso + H + 24) + 'px';
      lienzo.appendChild(g);
    });
    // un árbol de cada lado del mar, en los huecos de abajo
    [['cedro', 0], ['tenango', 1]].forEach(function (a) {
      var img = el('img', 'adorno');
      img.src = 'img/' + a[0] + '.webp';
      img.alt = '';
      var ancho = Math.min(260, W * 0.27);
      img.style.width = ancho + 'px';
      img.style.left = (a[1] ? W - ancho : 0) + 'px';
      img.style.bottom = '40px';
      lienzo.appendChild(img);
    });
    lienzo.style.height = (4 * paso + H + 40) + 'px';
    root.appendChild(lienzo);
  }

  // En el teléfono: de la familia hacia atrás, cada quien con sus papás debajo.
  function movil() {
    function rama(id) {
      var li = el('li');
      li.appendChild(tarjeta(id));
      C.forEach(function (c) {
        if (c.hijo !== id) return;
        var ul = el('ul');
        c.p.forEach(function (x) { ul.appendChild(rama(x)); });
        li.appendChild(ul);
      });
      return li;
    }
    var caja = el('div', 'arbol-movil'), ul = el('ul');
    ul.appendChild(rama('ustedes'));
    caja.appendChild(ul);
    root.appendChild(caja);
  }

  var ultimo = 0;
  function dibujar() {
    var W = root.clientWidth;
    if (!W || W === ultimo) return; // oculto, o sin cambio de ancho
    ultimo = W;
    root.textContent = '';
    modo = W < 820 ? 'movil' : 'escritorio';
    if (modo === 'movil') movil(); else escritorio(W);
    if (elegido) elegir(elegido);
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && elegido) elegir(null); });
  document.addEventListener('click', function (e) {
    if (elegido && modo === 'escritorio' && !e.target.closest('.ficha')) elegir(null);
  });
  new ResizeObserver(dibujar).observe(root);
  dibujar();
})();
