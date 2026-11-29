// "El Juego de la Tetera" (antes "De tetera en tetera"; nombre nuevo del 29/11): el juego de la oca de La Serena
// (pedido de Marcos, 26/11/2026; versión 2 del mismo día).
// 29/11: las casillas de personajes (Vitico, El rancho, Checho, Caipi, ¡Casaló!) cuentan cada vez una situación distinta
// (lista "v" de cada casilla; el efecto de la casilla es siempre el mismo). Para sumar situaciones, agregar textos a "v".
// Más corto (30 casillas) y cada casilla hace algo. Tablero en zigzag, de abajo hacia arriba, como una escalera.
// Idea tomada del PEXA: juntar tréboles 🍀 (un recurso) que te salvan de las casillas malas.
// Cómo se juega: cada uno tira el dado y avanza. Al caer, aparece la tarjeta de la casilla con lo que pasa.
// Gana el primero que llega justo a la 30 (la pizza sale del horno); si se pasa, rebota.
// Las casillas ⭐ sacan una tarjeta de HISTORIAS: cosas que pasan de verdad en La Serena.
// >>> Para sumar historias nuevas, agregar una fila a HISTORIAS: [texto, efecto].
//     Efecto: número (avanza o retrocede), "turno" (pierde un turno), "tira" (tira de nuevo) o "trebol" (gana un trébol).
(function () {
  var U = JUEGOS.util;
  var HISTORIAS = [
    ["Pasó Vitico a saludar y se quedó a tocar un tema en el deck. Todos aplauden.", "tira"],
    ["Vitico pasó a saludar y te dedicó una canción.", 2],
    ["Alguien pidió 10 kg de rúcula para un martes de lluvia. ¡Casaló!", -3],
    ["Cargaste el pedido de muzzarella dos veces. ¡Casaló!", -2],
    ["Llegó el chacal de la cabaña, otra vez con una acompañante nueva. Te distraés mirando.", -2],
    ["El chacal de la cabaña dejó buena propina.", 2],
    ["Te mandaron al rancho a buscar servilletas y volviste con todo lo que faltaba.", 3],
    ["Fuiste al rancho a buscar la sal y no la encontrás por ningún lado.", "turno"],
    ["En el rancho encontraste un trébol de cuatro hojas entre las cajas.", "trebol"],
    ["Otra reseña de cinco estrellas que nombra a Nazarena.", 3],
    ["Horacio llegó con las papas.", 2],
    ["Joaco cantó envido desde la caja y ganó la mano.", "tira"],
    ["Gaby sacó una Mila La Serena perfecta.", 3],
    ["Se terminó la muzzarella en pleno servicio: compra de emergencia.", -2],
    ["Se cortó el gas y hubo que cerrar la noche.", "turno"],
    ["Feriado sorpresa por la visita del Papa: abrimos igual.", "tira"],
    ["Hoy se cocina con equipo reducido: se apagan platos en Fudo.", -1],
    ["Se llenó el deck un domingo de sol.", 2],
    ["Un turista se sacó una foto con la tetera gigante de la vereda.", 1],
    ["Halloween: caramelos para todos los chicos.", "trebol"],
    ["Martes de vermut: un Kit Vermutero para la mesa.", 1],
    ["Pasó Checho en bicicleta a usar el baño y dejó cambio. Buen augurio.", "trebol"],
    ["Checho te cuidó el auto toda la tarde.", 2],
    ["Caipi, la Jefa, se escapó al deck y saliste a buscarla.", "turno"],
    ["Caipi se robó una medialuna de una mesa. Caos total.", -2],
    ["Caipi inspeccionó la cocina y dio el visto bueno.", "tira"],
    // "Rompé con cuidado": lo que dice Marcos cada vez que se rompe algo (29/11).
    ["Se te resbaló una pila de platos. Desde la caja se escucha: «¡Rompé con cuidado!»", -2],
    ["Se cayó una copa en el deck y todo el salón grita a coro: «¡Rompé con cuidado!»", -1],
    ["Se rompió un vaso, nadie se cortó y alguien gritó «¡Rompé con cuidado!». Todos se ríen y a seguir.", 1],
    ["Cruzaste el salón con la bandeja llena de copas y no se rompió nada. Ni hizo falta el «¡Rompé con cuidado!».", 2]
  ];
  // Las 30 casillas. ef: "tetera" (salta a la próxima y tira), número (avanza o retrocede), {a: casilla} (va a esa casilla),
  // "tira", "turno", "trebol", "hist", "chacal". malo: 1 = un trébol te salva.
  var CAS = [null,
    { ic: "⚓", t: "Salida", d: "El muelle de la Victorica. ¡Arranca el viaje!" },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍀", t: "Trébol", d: "Encontraste un trébol en el cantero de la vereda.", ef: "trebol" },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🎸", t: "Vitico", d: "Pasó Vitico a saludar y armó una zapada en el deck.", ef: "tira", v: [
      "Pasó Vitico a saludar y armó una zapada en el deck.",
      "Vitico trajo la guitarra y el deck entero terminó cantando.",
      "Vitico pidió lo de siempre y te dedicó un tema.",
      "Vitico se sentó en la barra a contarte cómo nació su último tema.",
      "Vitico pasó por la vereda, saludó con la guitarra en la espalda y siguió viaje.",
      "Vitico se quedó afinando al lado de la tetera y la gente se fue juntando."] },
    { ic: "📦", t: "El rancho", d: "Te mandaron al rancho a buscar la yerba y no volvés más.", ef: "turno", malo: 1, v: [
      "Te mandaron al rancho a buscar la yerba y no volvés más.",
      "Fuiste al rancho por servilletas y te pusiste a ordenar los estantes.",
      "Entraste al rancho por una lata de tomate y aparece de todo menos el tomate.",
      "En el rancho se quemó la lamparita: buscás la harina a tientas.",
      "Fuiste al rancho a contar el stock y perdiste la cuenta. A empezar de nuevo.",
      "Se trabó la puerta del rancho con vos adentro. Hasta que alguien te escuche…"] },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "⛵", t: "Lancha", d: "Te subís a la lancha colectiva: de muelle a muelle y tiro porque me lleva la corriente.", ef: { a: 17, tira: 1 } },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🍕", t: "Pizza libre", d: "Miércoles de PIZZA LIBRE: comés rápido y seguís viaje.", ef: 2 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🚲", t: "Checho", d: "Pasó Checho con su bicicleta a dejar cambio. ¡Buen augurio!", ef: "trebol", v: [
      "Pasó Checho con su bicicleta a dejar cambio. ¡Buen augurio!",
      "Checho pasó a usar el baño y dejó monedas para la caja. ¡Buen augurio!",
      "No había cambio en la caja y justo cayó Checho en bici. Salvados.",
      "Checho te cuidó el auto toda la tarde y te deseó suerte.",
      "Checho saludó a todo el salón desde la vereda, tocando el timbre de la bici.",
      "Checho te avisó que se largaba a llover justo a tiempo para entrar los almohadones."] },
    { ic: "🌊", t: "Crecida", d: "El agua tapó la costanera y hay que dar la vuelta.", ef: { a: 10 }, malo: 1 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🐺", t: "El chacal", d: "El chacal de la cabaña te cambia de mesa: cambiás de lugar con el que va último (y si el último sos vos, con el que va primero).", ef: "chacal" },
    { ic: "⚓", t: "Muelle", d: "Llega la lancha justo cuando llegás vos.", ef: "tira" },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍀", t: "Trébol", d: "Te tocó el trébol de la suerte.", ef: "trebol" },
    { ic: "🔒", t: "Lunes cerrado", d: "Llegaste un lunes y está cerrado.", ef: "turno", malo: 1 },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🍺", t: "Happy hour", d: "Happy hour de 17 a 20: dos Imperial y a seguir.", ef: 3 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🌧️", t: "Sudestada", d: "Se largó la sudestada y te volaron las servilletas.", ef: { a: 14 }, malo: 1 },
    { ic: "🍀", t: "Trébol", d: "Un trébol más para la colección.", ef: "trebol" },
    { ic: "🐶", t: "Caipi", d: "Llegó Caipi, la Jefa del negocio, y desordenó todo.", ef: "caipi", v: [
      "Llegó Caipi, la Jefa del negocio, y desordenó todo.",
      "Caipi persiguió a una paloma por todo el deck y desparramó las sillas.",
      "Caipi se acostó en la puerta de la cocina y no deja pasar a nadie… salvo a vos.",
      "Caipi se robó una medialuna de una mesa. ¡Todos a buscarla!",
      "Caipi le ladró a la lancha colectiva y frenó a todo el mundo en el muelle.",
      "Caipi se subió a una silla a controlar el servicio. Todos se cuadran ante la Jefa."] },
    { ic: "🫖", t: "Tetera", d: "La última tetera, la gigante de la vereda.", ef: "tira" },
    { ic: "🤦", t: "¡Casaló!", d: "Pediste 40 kg de rúcula para un lunes cerrado. ¡Casaló!", ef: { a: 23 }, malo: 1, v: [
      "Pediste 40 kg de rúcula para un lunes cerrado. ¡Casaló!",
      "Prendiste el horno de barro a las 8 de la mañana para la pizza de la noche. ¡Casaló!",
      "Guardaste la muzzarella en el freezer una hora antes de la pizza libre. ¡Casaló!",
      "Pusiste el cartel de cerrado un sábado a la noche. ¡Casaló!",
      "Mandaste una mesa de 20 al deck con la sudestada encima. ¡Casaló!",
      "Le pusiste sal al café en vez de azúcar. ¡Casaló!"] },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍕", t: "¡Llegada!", d: "¡La pizza sale del horno!" }
  ];
  var META = 30, MAXT = 3;
  var TETERAS = [4, 9, 15, 21, 27];
  var FICHAS = [["🛖", "Cabaña", "#23402e"], ["🍕", "Pizza", "#a8502a"], ["🍺", "Birra", "#b8862b"], ["🥟", "Empanada", "#4a7a8c"]];
  // Zigzag de 6 columnas y 5 filas: la 1 abajo a la izquierda, la 30 arriba a la izquierda.
  function lugar(i) { var r = Math.floor((i - 1) / 6), k = (i - 1) % 6; return [r % 2 ? 5 - k : k, 4 - r]; }
  function tipo(i) {
    var q = CAS[i];
    if (i === 1) return "sa"; if (i === META) return "me";
    if (q.ef === "tetera" || i === 27) return "te"; if (q.ef === "hist") return "hi"; if (q.ef === "trebol") return "tr";
    return q.malo ? "ma" : "bu";
  }
  // Un dado dibujado, crema con puntos verdes (como los del PEXA).
  var PIPS = { 1: [[20, 20]], 2: [[11, 11], [29, 29]], 3: [[11, 11], [20, 20], [29, 29]], 4: [[11, 11], [29, 11], [11, 29], [29, 29]], 5: [[11, 11], [29, 11], [20, 20], [11, 29], [29, 29]], 6: [[11, 11], [29, 11], [11, 20], [29, 20], [11, 29], [29, 29]] };
  function dadoSVG(nn) {
    return '<svg viewBox="0 0 40 40" width="52" height="52" aria-label="Dado: ' + nn + '"><rect x="2" y="2" width="36" height="36" rx="8" fill="#fbf6ea" stroke="#1f3a2b" stroke-width="2.6"/>' +
      PIPS[nn].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.7" fill="#1f3a2b"/>'; }).join("") + '</svg>';
  }
  // Una situación distinta cada vez (sin repetir la última de esa casilla).
  function variante(q) {
    if (!q.v || !q.v.length) return q.d || "";
    var i; do { i = Math.floor(Math.random() * q.v.length); } while (q.v.length > 1 && i === q.u);
    q.u = i; return q.v[i];
  }
  function efTexto(ef) {
    if (ef === "tira") return "Tirás de nuevo."; if (ef === "turno") return "Perdés un turno."; if (ef === "trebol") return "Ganás un trébol 🍀.";
    if (typeof ef === "number") return ef > 0 ? "Avanzás " + ef + "." : "Retrocedés " + (-ef) + ".";
    if (ef && ef.a) return "Vas a la " + ef.a + (ef.tira ? " y tirás de nuevo." : ".");
    return "";
  }

  function oca(c) {
    var n = 2, bot = false, pos, espera, treb, turno, fin, ocupado = false;
    c.innerHTML = '<div class="jg oc"><h3>El Juego de la Tetera</h3><div class="bj">El juego de la oca de La Serena. Tirá el dado, avanzá y mirá qué te toca en cada casilla. Gana el primero que llega a la pizza 🍕 de la 30.</div>' +
      '<div class="modos"><button type="button" data-n="1">Contra la casa</button><button type="button" data-n="2" class="on">2</button><button type="button" data-n="3">3</button><button type="button" data-n="4">4</button></div>' +
      U.cartelHTML() + '<div class="jug"></div>' +
      '<div class="otb"><svg class="sd" viewBox="0 0 600 500" preserveAspectRatio="none"></svg><div class="tb"></div><svg class="fl" viewBox="0 0 600 500" preserveAspectRatio="none"></svg>' +
      '<button type="button" class="dm" aria-label="Tirar el dado"><span class="dmd">' + dadoSVG(5) + '</span><b>¡Tocá o revoleá el dado!</b></button><div class="ocv"></div></div>' +
      '<div class="msg"></div>' + U.finHTML() +
      '<details class="ayu" open><summary>Cómo se juega</summary><ul>' +
      '<li>Por turno, <b>tocá el dado</b> (o agarralo y revoleálo) y avanzás por el sendero. Al caer, aparece la tarjeta de la casilla. <b>Tocá cualquier casilla</b> para ver qué hace.</li>' +
      '<li>🌉 <b>Puentes</b>: las flechas doradas te llevan para adelante y las rojas para atrás; los puntitos se mueven hacia donde vas.</li>' +
      '<li>🫖 <b>Teteras</b>: "De tetera en tetera y tiro porque me toca": saltás a la próxima tetera y tirás otra vez.</li>' +
      '<li>🍀 <b>Tréboles</b>: te los guardás (hasta 3). Si caés en una casilla mala (roja), un trébol te salva.</li>' +
      '<li>⭐ <b>Historias de La Serena</b>: sacás una tarjeta con algo que pasó de verdad.</li>' +
      '<li>🍕 <b>Llegada</b>: hay que llegar justo a la 30; si te pasás, rebotás para atrás.</li></ul></details></div>';
    var tb = c.querySelector(".tb"), fl = c.querySelector(".fl"), ov = c.querySelector(".ocv"), jugEl = c.querySelector(".jug"),
        msg = c.querySelector(".msg"), f = c.querySelector(".fin"), sd = c.querySelector(".sd"), otb = c.querySelector(".otb"), dm = c.querySelector(".dm");

    function nombre(j) { return bot ? (j === 0 ? "Vos" : "La casa") : FICHAS[j][1]; }
    function dibujar() {
      var h = "";
      for (var i = 1; i <= META; i++) {
        var p = lugar(i), q = CAS[i];
        h += '<button type="button" class="ca ' + tipo(i) + '" data-i="' + i + '" style="grid-column:' + (p[0] + 1) + ';grid-row:' + (p[1] + 1) + '">' +
          '<b>' + i + '</b><i>' + q.ic + '</i><small>' + q.t + '</small><span class="fs"></span></button>';
      }
      tb.innerHTML = h;
      function cen(i) { var p = lugar(i); return [p[0] * 100 + 50, p[1] * 100 + 50]; }
      // El sendero: un camino de tierra que pasa por todas las casillas en orden, con flechitas que marcan para dónde se va.
      var cam = "M" + cen(1).join(" "), fle = "";
      for (var k = 2; k <= META; k++) {
        var A = cen(k - 1), B = cen(k); cam += " L" + B.join(" ");
        var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
        fle += '<path d="M-7 -9 L5 0 L-7 9" transform="translate(' + mx + ' ' + my + ') rotate(' + ang + ')"/>';
      }
      sd.innerHTML = '<path class="cam" d="' + cam + '"/><path class="camb" d="' + cam + '"/><g class="chev">' + fle + '</g>';
      // Puentes: saltos para adelante (dorado) y para atrás (rojo), con los puntitos corriendo hacia donde se va.
      var sal = [[4, 9], [9, 15], [15, 21], [21, 27], [8, 17]], vue = [[13, 10], [24, 14], [28, 23]], s = "";
      function flecha(a, b, cl) {
        var A = cen(a), B = cen(b), mx = (A[0] + B[0]) / 2 + (A[1] === B[1] ? 0 : 46), my = (A[1] + B[1]) / 2 - (A[1] === B[1] ? 50 : 0);
        var d = 'M' + (A[0] + 16) + ' ' + (A[1] - 22) + ' Q' + mx + ' ' + my + ' ' + (B[0] + 16) + ' ' + (B[1] + 20);
        return '<path class="bo ' + cl + '" d="' + d + '"/><path class="pu ' + cl + '" d="' + d + '" marker-end="url(#pf-' + cl + ')"/>';
      }
      sal.forEach(function (x) { s += flecha(x[0], x[1], "ad"); });
      vue.forEach(function (x) { s += flecha(x[0], x[1], "at"); });
      fl.innerHTML = '<defs><marker id="pf-ad" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e9b949" stroke="#5a3d10" stroke-width="1.2"/></marker>' +
        '<marker id="pf-at" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e0664d" stroke="#5a1d10" stroke-width="1.2"/></marker></defs>' + s;
      pintar();
    }
    function pintar() {
      tb.querySelectorAll(".fs").forEach(function (s) { s.innerHTML = ""; });
      for (var j = 0; j < n; j++) tb.querySelector('[data-i="' + pos[j] + '"] .fs').insertAdjacentHTML("beforeend",
        '<em style="background:' + FICHAS[j][2] + '"' + (j === turno && !fin ? ' class="ya"' : '') + '>' + FICHAS[j][0] + '</em>');
      jugEl.innerHTML = pos.map(function (p, j) {
        return '<span class="' + (j === turno && !fin ? "on" : "") + '" style="--c:' + FICHAS[j][2] + '"><em>' + FICHAS[j][0] + '</em>' + nombre(j) +
          ' <small>· casilla ' + p + '</small> <b>' + (treb[j] ? "🍀".repeat(treb[j]) : "") + '</b>' + (espera[j] ? ' <i>⏸</i>' : '') + '</span>';
      }).join("");
      var fi = '<span class="fi">' + FICHAS[turno][0] + '</span>';
      U.turnoCartel(c, fi + (bot ? (turno === 0 ? "Te toca a vos" : "Tira la casa…") : "Le toca a " + FICHAS[turno][1].toLowerCase()), fin ? "nada" : ["", "barro", "oro", "rio"][turno]);
      dm.classList.toggle("on", !fin && !ocupado && !(bot && turno === 1));
    }
    function nueva() {
      pos = []; espera = []; treb = []; turno = 0; fin = false; ocupado = false;
      for (var j = 0; j < n; j++) { pos.push(1); espera.push(0); treb.push(0); }
      msg.textContent = ""; ov.innerHTML = ""; ov.classList.remove("on"); f.classList.remove("on"); dibujar();
    }
    function mover(j, a, luego) {
      var paso = pos[j] < a ? 1 : -1;
      (function sig() {
        if (pos[j] === a) return luego();
        pos[j] += paso; pintar(); setTimeout(sig, 140);
      })();
    }
    function saltar(j, a, luego) { setTimeout(function () { pos[j] = a; pintar(); luego(); }, 250); }
    // El dado, como en el PEXA: se toca (cae girando sobre el tablero) o se agarra y se revolea (rebota en el tablero).
    function tirar() {
      if (fin || ocupado) return;
      ocupado = true; ov.classList.remove("on"); pintar();
      var d = 1 + Math.floor(Math.random() * 6), el = document.createElement("span");
      el.className = "tiro"; el.innerHTML = dadoSVG(1 + Math.floor(Math.random() * 6)); otb.appendChild(el);
      var k = 0, iv = setInterval(function () { el.innerHTML = dadoSVG(++k > 6 ? d : 1 + Math.floor(Math.random() * 6)); if (k > 6) clearInterval(iv); }, 85);
      setTimeout(function () { el.classList.add("cae"); resultado(d); }, 800);
      setTimeout(function () { el.remove(); }, 1700);
    }
    function revolear(e0) {
      if (fin || ocupado) return;
      var R = otb.getBoundingClientRect(), x0 = e0.clientX, y0 = e0.clientY, pts = [[x0, y0, performance.now()]], arr = false, el = null, D = null;
      function mueve(e) {
        if (!arr && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) {
          arr = true; ocupado = true; pintar();
          el = document.createElement("span"); el.className = "tiro vuela"; el.innerHTML = dadoSVG(5); otb.appendChild(el);
          D = { x: e.clientX - R.left, y: e.clientY - R.top, vx: 0, vy: 0, a: 0, va: 0 };
        }
        if (!arr) return;
        pts.push([e.clientX, e.clientY, performance.now()]); if (pts.length > 6) pts.shift();
        D.x = e.clientX - R.left; D.y = e.clientY - R.top; D.a += 6; pon(); e.preventDefault();
      }
      function pon() { el.style.transform = "translate(" + (D.x - 26).toFixed(1) + "px," + (D.y - 26).toFixed(1) + "px) rotate(" + D.a.toFixed(0) + "deg)"; }
      function suelta() {
        dm.removeEventListener("pointermove", mueve); dm.removeEventListener("pointerup", suelta); dm.removeEventListener("pointercancel", suelta);
        if (!arr) return tirar();
        var a = pts[0], b = pts[pts.length - 1], dt = Math.max(16, b[2] - a[2]), vx = (b[0] - a[0]) / dt * 1000, vy = (b[1] - a[1]) / dt * 1000;
        if (Math.hypot(vx, vy) < 500) { var cx = R.width / 2 - D.x, cy = R.height / 2 - D.y, nn = Math.hypot(cx, cy) || 1; vx = vx * 0.4 + cx / nn * 700; vy = vy * 0.4 + cy / nn * 700; }
        var sp = Math.hypot(vx, vy); if (sp > 2400) { vx *= 2400 / sp; vy *= 2400 / sp; }
        D.vx = vx; D.vy = vy; D.va = (Math.random() < 0.5 ? -1 : 1) * (500 + Math.random() * 500);
        var d = 1 + Math.floor(Math.random() * 6), t0 = performance.now(), ult = t0, cara = 0, m = 30;
        (function paso(now) {
          var s = Math.min(0.04, (now - ult) / 1000); ult = now;
          D.x += D.vx * s; D.y += D.vy * s; D.a += D.va * s;
          if (D.x < m) { D.x = m; D.vx = Math.abs(D.vx) * 0.62; D.va *= -0.8; } if (D.x > R.width - m) { D.x = R.width - m; D.vx = -Math.abs(D.vx) * 0.62; D.va *= -0.8; }
          if (D.y < m) { D.y = m; D.vy = Math.abs(D.vy) * 0.62; D.va *= -0.8; } if (D.y > R.height - m) { D.y = R.height - m; D.vy = -Math.abs(D.vy) * 0.62; D.va *= -0.8; }
          var fr = Math.pow(0.18, s); D.vx *= fr; D.vy *= fr; D.va *= Math.pow(0.12, s);
          var rapido = Math.hypot(D.vx, D.vy) > 45;
          if (now - cara > 90) { cara = now; el.innerHTML = dadoSVG(Math.hypot(D.vx, D.vy) > 220 ? 1 + Math.floor(Math.random() * 6) : d); }
          pon();
          if (rapido && now - t0 < 2600) return requestAnimationFrame(paso);
          D.a = Math.round(D.a / 90) * 90; el.style.transition = "transform .25s ease-out"; el.innerHTML = dadoSVG(d); pon(); el.classList.add("cae");
          resultado(d); setTimeout(function () { el.remove(); }, 1300);
        })(t0);
      }
      dm.addEventListener("pointermove", mueve); dm.addEventListener("pointerup", suelta); dm.addEventListener("pointercancel", suelta);
    }
    function resultado(d) {
      var j = turno, dest = pos[j] + d;
      msg.innerHTML = FICHAS[j][0] + " " + nombre(j) + " sacó un <b>" + d + "</b>.";
      setTimeout(function () {
        if (dest > META) {
          var reb = META - (dest - META);
          msg.innerHTML += " Se pasó y rebota a la " + reb + ".";
          mover(j, META, function () { setTimeout(function () { mover(j, reb, function () { caer(j); }); }, 250); });
        } else mover(j, dest, function () { caer(j); });
      }, 350);
    }
    // La tarjeta de la casilla: qué pasa y el botón para seguir.
    function tarjeta(j, q, titulo, texto, efecto, luego) {
      var esBot = bot && j === 1;
      ov.innerHTML = '<div class="tj ' + tipo(pos[j]) + '"><span>Casilla ' + pos[j] + ' · ' + FICHAS[j][0] + ' ' + nombre(j) + '</span><i>' + q.ic + '</i><h4>' + titulo + '</h4>' +
        (texto ? '<p>' + texto + '</p>' : '') + (efecto ? '<b>' + efecto + '</b>' : '') +
        (esBot ? '' : '<button type="button">Seguir</button>') + '</div>';
      ov.classList.add("on");
      var hecho = false;
      function ok() { if (hecho) return; hecho = true; ov.classList.remove("on"); luego(); }
      if (esBot) setTimeout(ok, 2200); else ov.querySelector("button").addEventListener("click", ok);
    }
    function caer(j) {
      var p = pos[j], q = CAS[p];
      if (p === META) {
        fin = true; ocupado = false; pintar();
        tarjeta(j, q, "¡" + (bot ? (j === 0 ? "Ganaste vos" : "Ganó la casa") : "Ganó " + FICHAS[j][1].toLowerCase()) + "!", q.d, "", function () {});
        msg.innerHTML += " 🍕 ¡La pizza sale del horno!"; f.classList.add("on"); if (!(bot && j === 1)) U.festejo();
        return;
      }
      var ef = q.ef, titulo = q.t, texto = variante(q);
      if (ef === "hist") {
        var h = HISTORIAS[Math.floor(Math.random() * HISTORIAS.length)];
        ef = h[1]; titulo = "Historias de La Serena"; texto = h[0];
      }
      if (ef === "tetera") {
        var prox = TETERAS[TETERAS.indexOf(p) + 1];
        ef = { a: prox, tira: 1 }; titulo = "Tetera"; texto = "De tetera en tetera y tiro porque me toca.";
      }
      var malo = q.malo || ef === "turno" || (typeof ef === "number" && ef < 0);
      if (malo && treb[j] > 0) {
        treb[j]--;
        return tarjeta(j, q, titulo, texto, "¡Usaste un trébol 🍀 y te salvaste!", function () { fin_(j, false); });
      }
      if (ef === "chacal") {
        var otros = pos.map(function (x, k) { return k; }).filter(function (k) { return k !== j; });
        var ult = otros.reduce(function (a, k) { return pos[k] < pos[a] ? k : a; }, otros[0]);
        var pri = otros.reduce(function (a, k) { return pos[k] > pos[a] ? k : a; }, otros[0]);
        var con = pos[j] <= pos[ult] ? pri : ult;
        return tarjeta(j, q, titulo, texto, "Cambiás de lugar con " + FICHAS[con][0] + " " + nombre(con).toLowerCase() + ".", function () {
          var t = pos[j]; pos[j] = pos[con]; pos[con] = t; pintar(); setTimeout(function () { fin_(j, false); }, 300);
        });
      }
      if (ef === "caipi") {
        return tarjeta(j, q, titulo, texto, "Todos los demás retroceden 2.", function () {
          for (var k = 0; k < n; k++) if (k !== j) pos[k] = Math.max(1, pos[k] - 2);
          pintar(); setTimeout(function () { fin_(j, false); }, 300);
        });
      }
      tarjeta(j, q, titulo, texto, efTexto(ef), function () {
        if (ef === "tira") return fin_(j, true);
        if (ef === "turno") { espera[j] = 1; return fin_(j, false); }
        if (ef === "trebol") { if (treb[j] < MAXT) treb[j]++; return fin_(j, false); }
        if (typeof ef === "number") return mover(j, Math.max(1, Math.min(META - 1, p + ef)), function () { fin_(j, false); });
        if (ef && ef.a) return saltar(j, ef.a, function () { fin_(j, !!ef.tira); });
        fin_(j, false);
      });
    }
    function fin_(j, otra) {
      ocupado = false;
      if (!otra) {
        for (var k = 0; k < n; k++) {
          turno = (turno + 1) % n;
          if (espera[turno] > 0) { espera[turno]--; msg.innerHTML = FICHAS[turno][0] + " " + nombre(turno) + " pierde este turno."; continue; }
          break;
        }
      }
      pintar();
      if (bot && turno === 1 && !fin) setTimeout(tirar, 900);
    }
    // Tocar una casilla muestra qué hace.
    tb.addEventListener("click", function (e) {
      var b = e.target.closest(".ca"); if (!b || ocupado || ov.classList.contains("on") && !fin) return;
      var i = +b.getAttribute("data-i"), q = CAS[i], ef = q.ef, d = q.d || "";
      if (ef === "hist") d = "Sacás una tarjeta con algo que pasó de verdad en La Serena.";
      if (ef === "tetera") d = "De tetera en tetera y tiro porque me toca: saltás a la " + TETERAS[TETERAS.indexOf(i) + 1] + " y tirás de nuevo.";
      var e2 = ef === "chacal" || ef === "hist" || ef === "tetera" ? "" : ef === "caipi" ? "Todos los demás retroceden 2." : efTexto(ef);
      msg.innerHTML = q.ic + " <b>Casilla " + i + " · " + q.t + "</b>: " + d + (e2 ? " " + e2 : "") + (q.malo ? " <i>(un trébol te salva)</i>" : "");
    });
    dm.addEventListener("pointerdown", function (e) { if (e.button > 0 || (bot && turno === 1)) return; try { dm.setPointerCapture(e.pointerId); } catch (x) {} revolear(e); });
    c.querySelectorAll(".modos button").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = +b.getAttribute("data-n"); bot = v === 1; n = bot ? 2 : v;
        c.querySelectorAll(".modos button").forEach(function (x) { x.classList.toggle("on", x === b); }); nueva();
      });
    });
    c.querySelector(".otra").addEventListener("click", nueva);
    nueva();
  }

  var css = document.createElement("style");
  css.textContent = [
    ".oc .modos { flex-wrap: wrap; }",
    ".oc .jug { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin-top: 10px; }",
    ".oc .jug span { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; padding: 4px 10px 4px 4px; border-radius: 999px; background: #fffaf0; box-shadow: inset 0 0 0 1.5px var(--linea); color: var(--tinta); }",
    ".oc .jug span.on { box-shadow: inset 0 0 0 2.5px var(--c); }",
    ".oc .jug em { font-style: normal; width: 24px; height: 24px; border-radius: 50%; background: var(--c); display: flex; align-items: center; justify-content: center; font-size: 13px; }",
    ".oc .jug small { font-weight: 400; color: var(--gris); }",
    ".oc .jug b { font-size: 11px; letter-spacing: -2px; }",
    ".oc .otb { position: relative; width: min(370px, 95vw); aspect-ratio: 6 / 5; margin: 10px auto 0; padding: 4px; border-radius: 12px; background: #3d6b45; box-sizing: border-box; box-shadow: inset 0 0 0 3px var(--verde); }",
    ".oc .sd { position: absolute; inset: 4px; width: calc(100% - 8px); height: calc(100% - 8px); z-index: 0; pointer-events: none; }",
    ".oc .sd .cam { fill: none; stroke: #d8b98a; stroke-width: 30; stroke-linejoin: round; stroke-linecap: round; }",
    ".oc .sd .camb { fill: none; stroke: #b8935e; stroke-width: 2; stroke-dasharray: 2 10; stroke-linecap: round; }",
    ".oc .sd .chev path { fill: none; stroke: #6b4a22; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }",
    ".oc .tb { position: absolute; inset: 4px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(5, minmax(0, 1fr)); gap: 9px; z-index: 1; }",
    ".oc .fl { position: absolute; inset: 4px; width: calc(100% - 8px); height: calc(100% - 8px); z-index: 2; pointer-events: none; }",
    ".oc .fl path { fill: none; stroke-linecap: round; }",
    ".oc .fl path.bo { stroke: #2a2520; stroke-width: 7; opacity: .45; }",
    ".oc .fl path.pu { stroke-width: 4; stroke-dasharray: 9 8; animation: puVa 1s linear infinite; }",
    ".oc .fl path.pu.ad { stroke: #e9b949; }",
    ".oc .fl path.pu.at { stroke: #e0664d; }",
    "@keyframes puVa { to { stroke-dashoffset: -18; } }",
    ".oc .dm { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 4; display: none; flex-direction: column; align-items: center; gap: 1px; padding: 5px 9px 4px; border: 2.5px solid var(--verde); border-radius: 14px; background: rgba(255,250,240,.9); box-shadow: 0 5px 0 var(--verde), 0 0 0 5px rgba(233,185,73,.5); cursor: grab; font: inherit; touch-action: none; animation: dmLat 1.3s ease-in-out infinite; }",
    ".oc .dm.on { display: flex; }",
    ".oc .dm .dmd svg { width: 38px; height: 38px; }",
    ".oc .dm b { font-size: 11px; color: var(--verde); white-space: nowrap; }",
    ".oc .dm .dmd svg { display: block; filter: drop-shadow(0 4px 3px rgba(0,0,0,.35)); animation: dmBaila .9s ease-in-out infinite; }",
    "@keyframes dmLat { 50% { box-shadow: 0 5px 0 var(--verde), 0 0 0 10px rgba(233,185,73,.2); } }",
    "@keyframes dmBaila { 50% { transform: translateY(-4px) rotate(-8deg); } }",
    ".oc .tiro { position: absolute; left: calc(50% - 26px); top: calc(50% - 26px); z-index: 6; pointer-events: none; filter: drop-shadow(0 8px 8px rgba(0,0,0,.45)); animation: tiroRueda .8s cubic-bezier(.2,.8,.3,1); }",
    ".oc .tiro.vuela { left: 0; top: 0; animation: none; }",
    ".oc .tiro.cae svg { animation: tiroMarca .5s ease-out; }",
    "@keyframes tiroRueda { 0% { transform: translateY(-90px) rotate(-420deg) scale(.5); } 70% { transform: translateY(6px) rotate(12deg) scale(1.1); } 100% { transform: none; } }",
    "@keyframes tiroMarca { 40% { transform: scale(1.35); filter: drop-shadow(0 0 8px #e9b949); } }",
    ".oc .ca { position: relative; font: inherit; border: none; padding: 0; cursor: pointer; background: #fffaf0; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-width: 0; overflow: hidden; color: var(--tinta); }",
    ".oc .ca b { position: absolute; top: 2px; left: 4px; font: 700 9.5px Bahnschrift, sans-serif; color: rgba(42,37,32,.55); }",
    ".oc .ca i { font-style: normal; font-size: 19px; line-height: 1; margin-top: 4px; }",
    ".oc .ca small { font-size: 8.5px; font-weight: 700; line-height: 1.05; margin-top: 3px; max-width: 100%; padding: 0 2px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ".oc .ca.te { background: #f3e1b3; }",
    ".oc .ca.hi { background: #fff1c9; }",
    ".oc .ca.tr { background: #cfe5c6; }",
    ".oc .ca.bu { background: #e6efe0; }",
    ".oc .ca.ma { background: #f3c9bb; }",
    ".oc .ca.sa { background: #fffaf0; }",
    ".oc .ca.me { background: var(--oro); }",
    ".oc .ca .fs { position: absolute; inset: 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1px; z-index: 3; }",
    ".oc .ca .fs em { font-style: normal; font-size: 13px; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 4px rgba(0,0,0,.5); border: 2px solid #fffaf0; }",
    ".oc .ca .fs:empty { display: none; }",
    ".oc .ca .fs em.ya { animation: late .8s ease-in-out infinite; }",
    ".oc .ocv { position: absolute; inset: 0; z-index: 5; display: none; align-items: center; justify-content: center; background: rgba(20,32,24,.55); border-radius: 12px; }",
    ".oc .ocv.on { display: flex; }",
    ".oc .tj { width: 78%; background: #fffaf0; border-radius: 14px; padding: 12px 14px 14px; text-align: center; box-shadow: 0 8px 24px rgba(0,0,0,.35); animation: pone .3s ease-out; border-top: 8px solid var(--verde); }",
    ".oc .tj.ma { border-top-color: #c0503a; } .oc .tj.te, .oc .tj.me { border-top-color: var(--oro); } .oc .tj.tr { border-top-color: #6aa55a; } .oc .tj.hi { border-top-color: #e9b949; }",
    ".oc .tj span { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--gris); font-weight: 700; }",
    ".oc .tj i { display: block; font-style: normal; font-size: 34px; line-height: 1.1; margin-top: 4px; }",
    ".oc .tj h4 { font-family: Georgia, serif; font-size: 19px; color: var(--verde); margin: 2px 0 0; }",
    ".oc .tj p { font-size: 14px; line-height: 1.35; margin: 6px 0 0; }",
    ".oc .tj b { display: block; margin-top: 8px; font-size: 15px; color: #8a5a12; }",
    ".oc .tj button { margin-top: 10px; font: inherit; font-weight: 700; font-size: 15px; border: none; border-radius: 10px; background: var(--verde); color: var(--papel); padding: 8px 22px; cursor: pointer; }",

    ".oc .msg { font-size: 15px; line-height: 1.4; min-height: 1.4em; }",
    ".oc .ayu { text-align: left; max-width: 360px; margin: 14px auto 0; font-size: 13.5px; color: var(--tinta); }",
    ".oc .ayu summary { cursor: pointer; font-weight: 600; color: var(--verde); }",
    ".oc .ayu li { margin: 5px 0 0 16px; line-height: 1.4; }"
  ].join("\n");
  document.head.appendChild(css);
  JUEGOS.extra.oca = oca;
})();
