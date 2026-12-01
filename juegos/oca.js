// "El Juego de la Tetera": EL juego de La Serena (versión 3, 1/12/2026, pedido de Marcos).
// · Menú inicial: presentación, cantidad de jugadores (contra la casa, 2, 3 o 4), reglas y "¡A jugar!".
// · Tablero en espiral de 50 casillas, del muelle (afuera) al horno de barro (en el centro), con el sendero bien marcado
//   (camino de tierra, línea punteada y flechitas). Todo entra en la pantalla del celular, sin bajar.
// · Abajo: "Cómo se juega", el dado y "Menú".
// · Más protagonismo a los platos: 14 casillas con la foto del plato (sale de Fudo; si no hay foto, va el ícono).
// · Trivia y retos de la cabaña (❓): si acertás o cumplís el reto, ganás un trébol 🍀. Los tréboles (hasta 3) te salvan de
//   las casillas rojas. Las ⭐ sacan una historia de La Serena.
// >>> Para sumar historias: una fila en HISTORIAS [texto, efecto]. Para sumar preguntas: una fila en TRIVIA
//     [pregunta, [opciones], índice de la correcta]. Para sumar retos: una línea en RETOS.
//     Efectos: número (avanza o retrocede), "turno" (pierde un turno), "tira" (tira de nuevo) o "trebol" (gana un trébol).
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
    ["Llegó la cocina nueva de seis hornallas: ¡ahora sí se da abasto!", 3],
    ["Se pintó el deck con Cetol y quedó brillando. Todos quieren mesa afuera.", 2],
    ["Feriado sorpresa por la visita del Papa: abrimos igual.", "tira"],
    ["Hoy se cocina con equipo reducido: se apagan platos en Fudo.", -1],
    ["Se llenó el deck un domingo de sol.", 2],
    ["Un turista se sacó una foto con la tetera gigante de la vereda.", 1],
    ["Martes de vermut: un Kit Vermutero para la mesa.", 1],
    ["Pasó Checho en bicicleta a usar el baño y dejó cambio. Buen augurio.", "trebol"],
    ["Caipi, la Jefa, se escapó al deck y saliste a buscarla.", "turno"],
    ["Caipi se robó una medialuna de una mesa. Caos total.", -2],
    ["Lucky, el duende de la cabaña, te guiñó un ojo desde atrás del horno.", "trebol"],
    ["Se armó el arbolito con luces y la cabaña quedó de película.", 2],
    ["Se te resbaló una pila de platos. Desde la caja se escucha: «¡Rompé con cuidado!»", -2],
    ["Se cayó una copa en el deck y todo el salón grita a coro: «¡Rompé con cuidado!»", -1],
    ["Cruzaste el salón con la bandeja llena de copas y no se rompió nada.", 2]
  ];
  var TRIVIA = [
    ["¿Qué día es la PIZZA LIBRE en La Serena?", ["Martes", "Miércoles", "Jueves"], 1],
    ["¿De qué es el horno de las pizzas?", ["De barro", "Eléctrico", "De chapa"], 0],
    ["¿Cómo se les dice a los socios del Club La Serena?", ["Serenos", "Tigrenses", "Teteros"], 0],
    ["¿Qué hay gigante en la vereda de La Serena?", ["Una taza", "Una tetera", "Un mate"], 1],
    ["¿Qué día descansa La Serena (si no es feriado)?", ["Lunes", "Martes", "Domingo"], 0],
    ["¿En qué año abrió La Serena?", ["2021", "2023", "2025"], 1],
    ["¿A qué hora arranca el happy hour?", ["A las 16", "A las 17", "A las 19"], 1],
    ["¿Cómo se llama el duende de la cabaña?", ["Lucky", "Patrick", "Paddy"], 0],
    ["¿Qué se juega los jueves en La Serena?", ["Bingo", "Truco y juegos de mesa", "Karaoke"], 1],
    ["Si sos socio, ¿qué te dan un día de lluvia?", ["Un paraguas", "Un sello y un pastelito", "Nada"], 1],
    ["¿Cómo se brinda en irlandés?", ["¡Prost!", "¡Cheers!", "¡Sláinte!"], 2],
    ["¿Cómo se llama la Jack Russell que manda en La Serena?", ["Caipi", "Milo", "Lucky"], 0],
    ["¿Qué trae el Kit Vermutero?", ["Vermut, 2 sifones, hielo y cítricos", "Una copa de vino", "Un fernet"], 0],
    ["¿Cuál es la especialidad de la casa?", ["La Mila La Serena", "El sushi", "El locro"], 0],
    ["¿Dónde está La Serena?", ["En el Paseo Victorica, Tigre", "En Palermo", "En Nordelta"], 0],
    ["¿Qué pasa el 29 de cada mes?", ["Día del Ñoqui", "Día de la Pizza", "Día del Mate"], 0],
    ["¿Con qué pan son las hamburguesas?", ["Pan de papa", "Pan árabe", "Pan lactal"], 0],
    ["¿Qué hay los días de lluvia en la merienda?", ["Submarino + pastelito", "Helado", "Sopa"], 0]
  ];
  var RETOS = [
    "Brindis de la mesa: todos levantan el vaso y dicen «¡Sláinte!» 🍀",
    "Contale a la mesa cuál es tu plato favorito de La Serena (o cuál vas a pedir la próxima).",
    "Foto grupal con la mesa. Si la subís y etiquetás a @laserenadelrio, ¡mejor!",
    "Imitá a Caipi, la Jefa, inspeccionando la cocina. La mesa decide si vale.",
    "Decí tres platos de la carta en menos de cinco segundos.",
    "Cantá el estribillo de un tema de Vitico (o de cualquiera, total no está).",
    "Elegí quién de la mesa invita el próximo café. 😉",
    "Hacé el saludo de la tetera: una mano en la cintura y la otra de pico."
  ];
  // Las 50 casillas. ef: "tetera", número, {a: casilla}, "tira", "turno", "trebol", "hist", "chacal", "caipi", "reto".
  // malo: 1 = casilla roja (un trébol te salva). pl: nombre del plato en Fudo (va su foto en la casilla).
  var CAS = [null,
    { ic: "⚓", t: "Salida", d: "El muelle de la Victorica. ¡Arranca el viaje hacia el horno!" },
    { ic: "☕", t: "Promo café", pl: "PROMO CAFE", d: "Arrancás con café y medialunas de la promo. ¡Energía para el viaje!", ef: 1 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍀", t: "Trébol", d: "Encontraste un trébol en el cantero de la vereda.", ef: "trebol" },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🥟", t: "Empanada", pl: "EMPANADA CARNE CUCHILLO", d: "Empanada de carne a cuchillo, recién salida del horno de barro.", ef: "tira" },
    { ic: "🎸", t: "Vitico", ef: "tira", v: ["Pasó Vitico a saludar y armó una zapada en el deck.", "Vitico trajo la guitarra y el deck entero terminó cantando.", "Vitico pidió lo de siempre y te dedicó un tema."] },
    { ic: "📦", t: "El rancho", ef: "turno", malo: 1, v: ["Te mandaron al rancho a buscar la yerba y no volvés más.", "Fuiste al rancho por servilletas y te pusiste a ordenar los estantes.", "Se trabó la puerta del rancho con vos adentro."] },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "🍋", t: "Limonada", pl: "JARRA DE LIMONADA", d: "Jarra de limonada bien fría: la más pedida de la casa.", ef: 2 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "⛵", t: "Lancha", d: "Te subís a la lancha colectiva: de muelle a muelle, y tiro porque me lleva la corriente.", ef: { a: 19, tira: 1 } },
    { ic: "🍕", t: "Pizza", pl: "PIZZA MUZZARELLA", d: "Pizza al horno de barro, la de la casa. Los miércoles, PIZZA LIBRE.", ef: 2 },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🌊", t: "Crecida", d: "El agua tapó la costanera y hay que dar la vuelta.", ef: { a: 9 }, malo: 1 },
    { ic: "🥑", t: "Avocado toast", pl: "AVOCADO TOAST", d: "Desayuno de ciclistas: avocado toast y a pedalear.", ef: 1 },
    { ic: "🚲", t: "Checho", ef: "trebol", v: ["Pasó Checho en bici a dejar cambio. ¡Buen augurio!", "Checho te cuidó el auto toda la tarde y te deseó suerte.", "Checho te avisó que se largaba a llover justo a tiempo."] },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "⚓", t: "Muelle", d: "Llega la lancha justo cuando llegás vos.", ef: "tira" },
    { ic: "🥩", t: "Mila La Serena", pl: "MILA LA SERENA", d: "¡La Mila La Serena! La especialidad de la casa.", ef: 3 },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "🔒", t: "Lunes cerrado", d: "Llegaste un lunes y está cerrado.", ef: "turno", malo: 1 },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🍟", t: "Papas y birra", pl: "PAPAS FRITAS CON CHEDDAR Y BACON", d: "Papas con cheddar y bacon y dos latas: sábado de papas y birra.", ef: 2 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍺", t: "Happy hour", d: "Happy hour de 17 a 20: dos Imperial y a seguir.", ef: 3 },
    { ic: "🐺", t: "El chacal", d: "El chacal de la cabaña te cambia de mesa: cambiás de lugar con el que va último (y si el último sos vos, con el que va primero).", ef: "chacal" },
    { ic: "🌯", t: "Wrap", pl: "WRAP DE BONDIOLA", d: "Wrap de bondiola, de los platos estrella.", ef: 2 },
    { ic: "🍀", t: "Trébol", d: "Te tocó el trébol de la suerte.", ef: "trebol" },
    { ic: "🌧️", t: "Sudestada", d: "Se largó la sudestada y te volaron las servilletas.", ef: { a: 20 }, malo: 1 },
    { ic: "🍫", t: "Submarino", pl: "SUBMARINO", d: "Submarino calentito: afuera llueve y desde la cabaña se disfruta.", ef: "tira" },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "🐶", t: "Caipi", ef: "caipi", v: ["Llegó Caipi, la Jefa del negocio, y desordenó todo.", "Caipi persiguió a una paloma por todo el deck.", "Caipi se subió a una silla a controlar el servicio. Todos se cuadran."] },
    { ic: "🦑", t: "Rabas", pl: "RABAS", d: "Rabas para compartir en el deck, mirando el río.", ef: 2 },
    { ic: "🧀", t: "Provoleta", pl: "PROVOLETA LA SERENA", d: "Provoleta La Serena para abrir la mesa.", ef: 1 },
    { ic: "🤦", t: "¡Casaló!", ef: { a: 29 }, malo: 1, v: ["Pediste 40 kg de rúcula para un lunes cerrado. ¡Casaló!", "Prendiste el horno a las 8 de la mañana para la pizza de la noche. ¡Casaló!", "Le pusiste sal al café en vez de azúcar. ¡Casaló!"] },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍀", t: "Trébol", d: "Un trébol más para la colección.", ef: "trebol" },
    { ic: "🫖", t: "La tetera gigante", d: "La tetera gigante de la vereda: foto obligada y tirás de nuevo.", ef: "tira" },
    { ic: "🍝", t: "Ñoquis", pl: "ÑOQUIS", d: "Ñoquis caseros del 29, con el billete bajo el plato. ¡Suerte!", ef: "trebol" },
    { ic: "💥", t: "¡Rompé con cuidado!", d: "Se cayó una bandeja entera. Desde la caja: «¡Rompé con cuidado!»", ef: -3, malo: 1 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "🍮", t: "Flan", pl: "FLAN CON DULCE DE LECHE", d: "Flan con dulce de leche: el postre que no falla.", ef: 2 },
    { ic: "🔥", t: "Se apagó el horno", d: "Se apagó el horno de barro: hay que volver a encenderlo.", ef: { a: 40 }, malo: 1 },
    { ic: "☕", t: "Cafecito", pl: "CAFE DOBLE", d: "Un café doble para el último tramo.", ef: "tira" },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍕", t: "¡Llegada!", d: "¡La pizza sale del horno de barro!" }
  ];
  var META = 50, MAXT = 3;
  var TETERAS = [5, 14, 23, 32, 41];
  var FICHAS = [["🛖", "Cabaña", "#23402e"], ["🍕", "Pizza", "#a8502a"], ["🍔", "Hamburguesa", "#b8862b"], ["🥟", "Empanada", "#4a7a8c"]];
  var COLOR = { sa: "#fffaf0", te: "#f3d987", hi: "#fff1c9", tr: "#cfe5c6", bu: "#e6efe0", ma: "#f1b9a8", pl: "#fffaf0", re: "#d9e6f2", me: "#b8862b" };
  function tipo(i) {
    var q = CAS[i];
    if (i === 1) return "sa"; if (i === META) return "me";
    if (q.ef === "tetera" || i === 41) return "te"; if (q.ef === "hist") return "hi"; if (q.ef === "reto") return "re";
    if (q.pl) return "pl"; if (q.ef === "trebol") return "tr";
    return q.malo ? "ma" : "bu";
  }
  function fotoP(k) { try { return typeof foto === "function" ? foto(k) : null; } catch (e) { return null; } }

  // ---------- Geometría: espiral de afuera hacia adentro (viewBox 1000x1000), con la 50 en el centro ----------
  var PTS = (function () {
    var R0 = 440, R1 = 158, VUELTAS = 2.55, T = VUELTAS * 2 * Math.PI, a0 = Math.PI * 0.62, N = 6000, sam = [], L = [0];
    for (var k = 0; k <= N; k++) {
      var t = T * k / N, r = R0 - (R0 - R1) * t / T, a = a0 + t;
      sam.push([500 + r * Math.cos(a), 500 + r * Math.sin(a)]);
      if (k) L.push(L[k - 1] + Math.hypot(sam[k][0] - sam[k - 1][0], sam[k][1] - sam[k - 1][1]));
    }
    var pts = [null], paso = L[N] / (META - 2), j = 0;
    for (var i = 0; i < META - 1; i++) {
      var obj = i * paso; while (j < N && L[j + 1] < obj) j++;
      pts.push(sam[Math.min(j, N)]);
    }
    pts.push([500, 500]);
    pts.sam = sam;
    return pts;
  })();
  var RC = 44; // radio de cada casilla

  // Un dado dibujado, crema con puntos verdes.
  var PIPS = { 1: [[20, 20]], 2: [[11, 11], [29, 29]], 3: [[11, 11], [20, 20], [29, 29]], 4: [[11, 11], [29, 11], [11, 29], [29, 29]], 5: [[11, 11], [29, 11], [20, 20], [11, 29], [29, 29]], 6: [[11, 11], [29, 11], [11, 20], [29, 20], [11, 29], [29, 29]] };
  function dadoSVG(nn, w) {
    return '<svg viewBox="0 0 40 40" width="' + (w || 52) + '" height="' + (w || 52) + '" aria-label="Dado: ' + nn + '"><rect x="2" y="2" width="36" height="36" rx="8" fill="#fbf6ea" stroke="#1f3a2b" stroke-width="2.6"/>' +
      PIPS[nn].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.7" fill="#1f3a2b"/>'; }).join("") + '</svg>';
  }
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
  var REGLAS = '<ul class="rg2">' +
    '<li>Por turno, <b>tocá el dado</b> y avanzá por el sendero en espiral, del muelle ⚓ al horno de barro 🔥 del centro.</li>' +
    '<li>🍽️ <b>Platos de la carta</b>: las casillas con foto son platos de La Serena y casi siempre te empujan para adelante.</li>' +
    '<li>🫖 <b>Teteras</b>: "de tetera en tetera y tiro porque me toca": saltás a la próxima y tirás otra vez.</li>' +
    '<li>❓ <b>Trivia o reto de la cabaña</b>: si acertás o cumplís el reto, ganás un trébol.</li>' +
    '<li>🍀 <b>Tréboles</b> (hasta 3): te salvan de las casillas rojas.</li>' +
    '<li>⭐ <b>Historias de La Serena</b>: cosas que pasaron de verdad en la cabaña.</li>' +
    '<li>🍕 <b>Llegada</b>: hay que caer justo en el 50; si te pasás, rebotás.</li>' +
    '<li>Tocá cualquier casilla para ver qué hace.</li></ul>';

  function oca(c) {
    var n = 2, bot = false, pos, espera, treb, turno, fin, ocupado = false, enCurso = false;
    c.innerHTML = '<div class="jg oc3">' +
      '<div class="pm"><h3>El Juego de la Tetera</h3>' +
        '<div class="bj">El juego de La Serena: un viaje en espiral por la cabaña junto al río, del muelle hasta el horno de barro. ' +
        '50 casillas con nuestros platos, las historias de la casa, trivias y tréboles de la suerte. <b>Gana el primero que saca la pizza del horno.</b></div>' +
        '<div class="lbl">¿Cuántos juegan?</div>' +
        '<div class="modos nj"></div><div class="vsc"></div>' +
        '<details class="ayu"><summary>Cómo se juega</summary>' + REGLAS + '</details>' +
        '<button type="button" class="ya">¡A jugar! 🎲</button><button type="button" class="seg">Seguir la partida</button></div>' +
      '<div class="pj">' +
        '<div class="tbw2" hidden>' + U.cartelHTML() + '</div>' +
        '<div class="jug"></div>' +
        '<div class="tabw"><div class="tab"><svg class="tsv" viewBox="0 0 1000 1000"></svg><div class="ocv"></div></div></div>' +
        '<div class="msg"></div>' +
        '<div class="bar"><button type="button" class="b-ayu">❔<span>Cómo se juega</span></button>' +
          '<button type="button" class="dm" aria-label="Tirar el dado"><span class="dmd">' + dadoSVG(5, 46) + '</span></button>' +
          '<button type="button" class="b-men">↩<span>Menú</span></button></div>' +
      '</div></div>';
    var jg = c.querySelector(".oc3"), pm = c.querySelector(".pm"), pj = c.querySelector(".pj"), sv = c.querySelector(".tsv"),
        tab = c.querySelector(".tab"), tabw = c.querySelector(".tabw"), ov = c.querySelector(".ocv"), jugEl = c.querySelector(".jug"),
        msg = c.querySelector(".msg"), dm = c.querySelector(".dm");

    function nombre(j) { return bot ? (j === 0 ? "Vos" : "La casa") : FICHAS[j][1]; }
    // Botones de cantidad de jugadores, con los tótems adentro (1 = contra la casa).
    function fichasMenu() {
      c.querySelector(".nj").innerHTML = [1, 2, 3, 4].map(function (k) {
        var on = (bot ? 1 : n) === k, tot = FICHAS.slice(0, k === 1 ? 1 : k).map(function (f) { return '<em style="background:' + f[2] + '">' + f[0] + '</em>'; }).join("");
        return '<button type="button" data-n="' + k + '"' + (on ? ' class="on"' : '') + '><b>' + k + '</b><span>' + tot + '</span></button>';
      }).join("");
      c.querySelector(".vsc").textContent = bot ? "Jugás vos con la cabaña contra la casa." : FICHAS.slice(0, n).map(function (f) { return f[1]; }).join(", ").replace(/, ([^,]*)$/, " y $1");
      c.querySelectorAll(".nj button").forEach(function (b) {
        b.addEventListener("click", function () { var v = +b.getAttribute("data-n"); bot = v === 1; n = bot ? 2 : v; enCurso = false; fichasMenu(); mostrar("menu"); });
      });
    }
    // ---------- dibujo del tablero ----------
    function dibujar() {
      var P = PTS, s = '<defs><clipPath id="oc-cl" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath>' +
        '<radialGradient id="oc-pasto" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#4f7d55"/><stop offset="1" stop-color="#2f5a3b"/></radialGradient>' +
        '<radialGradient id="oc-fuego" cx="50%" cy="70%" r="50%"><stop offset="0" stop-color="#ffd56b"/><stop offset=".6" stop-color="#e8743a"/><stop offset="1" stop-color="#a8502a"/></radialGradient></defs>' +
        '<rect width="1000" height="1000" rx="46" fill="url(#oc-pasto)"/>';
      // el río alrededor
      s += '<rect x="10" y="10" width="980" height="980" rx="40" fill="none" stroke="#4a7a8c" stroke-width="14" opacity=".55"/>';
      // el sendero: tierra con borde, línea punteada al medio y flechitas entre casillas
      var d = "M" + P.sam[0].map(function (v) { return v.toFixed(1); }).join(" ");
      for (var k = 6; k < P.sam.length; k += 6) d += " L" + P.sam[k][0].toFixed(1) + " " + P.sam[k][1].toFixed(1);
      d += " L500 500";
      s += '<path d="' + d + '" fill="none" stroke="#9c7746" stroke-width="104" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#dcc093" stroke-width="92" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path class="cami" d="' + d + '" fill="none" stroke="#b8935e" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/>';
      var fle = "";
      for (var i = 2; i <= META; i++) {
        var A = P[i - 1], B = P[i], ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
        fle += '<path d="M-9 -11 L5 0 L-9 11" transform="translate(' + ((A[0] + B[0]) / 2).toFixed(1) + ' ' + ((A[1] + B[1]) / 2).toFixed(1) + ') rotate(' + ang.toFixed(0) + ')"/>';
      }
      s += '<g class="chev" fill="none" stroke="#6b4a22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' + fle + '</g>';
      // casillas
      for (var i2 = 1; i2 < META; i2++) {
        var q = CAS[i2], p = P[i2], tp = tipo(i2), f = q.pl && fotoP(q.pl);
        s += '<g class="ca ' + tp + '" data-i="' + i2 + '" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')">' +
          (tp === "te" ? '<circle class="brillo" r="' + (RC + 9) + '" fill="none" stroke="#f3d27a" stroke-width="6"/>' : '') +
          '<circle r="' + RC + '" fill="' + COLOR[tp] + '" stroke="' + (tp === "ma" ? "#c0503a" : tp === "pl" ? "#b8862b" : "#fffaf0") + '" stroke-width="5"/>' +
          (f ? '<image href="' + f + '" x="' + (-RC + 4) + '" y="' + (-RC + 4) + '" width="' + (2 * RC - 8) + '" height="' + (2 * RC - 8) + '" clip-path="url(#oc-cl)" preserveAspectRatio="xMidYMid slice"/>'
             : '<text y="3" font-size="44" text-anchor="middle" dominant-baseline="central">' + q.ic + '</text>') +
          '<circle cx="-31" cy="-31" r="16" fill="' + (tp === "ma" ? "#c0503a" : "#1f3a2b") + '" stroke="#fffaf0" stroke-width="3"/><text x="-31" y="-30" font-size="17" font-weight="700" fill="#fffaf0" text-anchor="middle" dominant-baseline="central" font-family="Bahnschrift, Segoe UI, sans-serif">' + i2 + '</text>' +
          (f ? '<circle cx="31" cy="31" r="16" fill="#fffaf0" stroke="#b8862b" stroke-width="2.5"/><text x="31" y="33" font-size="19" text-anchor="middle" dominant-baseline="central">' + q.ic + '</text>' : '') +
          '</g>';
      }
      // la llegada: el horno de barro con la pizza
      s += '<g class="ca me" data-i="50" transform="translate(500 500)"><circle r="96" fill="#f6e6c4" stroke="#b8862b" stroke-width="7"/>' +
        '<path d="M-62 30 Q-62 -50 0 -54 Q62 -50 62 30 Z" fill="#b5653a"/><path d="M-62 30 H62" stroke="#7d3b20" stroke-width="8" stroke-linecap="round"/>' +
        '<path class="boca" d="M-28 30 Q-28 -10 0 -12 Q28 -10 28 30 Z" fill="url(#oc-fuego)"/><text y="6" font-size="30" text-anchor="middle" dominant-baseline="central">🍕</text>' +
        '<text y="62" font-size="21" font-weight="700" fill="#7d3b20" text-anchor="middle" font-family="Georgia, serif" letter-spacing="2">LLEGADA</text>' +
        '<circle cx="-70" cy="-62" r="18" fill="#1f3a2b" stroke="#fffaf0" stroke-width="3"/><text x="-70" y="-61" font-size="18" font-weight="700" fill="#fffaf0" text-anchor="middle" dominant-baseline="central" font-family="Bahnschrift, Segoe UI, sans-serif">50</text></g>';
      s += '<g class="fichas"></g>';
      sv.innerHTML = s;
      var g = sv.querySelector(".fichas"), h = "";
      for (var j = 0; j < n; j++) h += '<g class="tk" data-j="' + j + '"><circle r="27" fill="' + FICHAS[j][2] + '" stroke="#fffaf0" stroke-width="5"/><text y="2" font-size="28" text-anchor="middle" dominant-baseline="central">' + FICHAS[j][0] + '</text></g>';
      g.innerHTML = h;
    }
    function pintar() {
      // fichas: si comparten casilla, se acomodan alrededor
      var grupos = {};
      for (var j = 0; j < n; j++) (grupos[pos[j]] = grupos[pos[j]] || []).push(j);
      var off = [[0, 0], [-22, -18], [22, -18], [-22, 22], [22, 22]];
      Object.keys(grupos).forEach(function (k) {
        var js = grupos[k], p = PTS[+k];
        js.forEach(function (j, idx) {
          var o = js.length > 1 ? off[idx + 1] : off[0], el = sv.querySelector('.tk[data-j="' + j + '"]');
          el.style.transform = "translate(" + (p[0] + o[0]).toFixed(1) + "px," + (p[1] + o[1]).toFixed(1) + "px)";
          el.classList.toggle("ya", j === turno && !fin);
        });
      });
      // la ficha de quien juega queda arriba
      jugEl.innerHTML = pos.map(function (p, j) {
        return '<span class="' + (j === turno && !fin ? "on" : "") + '" style="--c:' + FICHAS[j][2] + '"><em>' + FICHAS[j][0] + '</em><b>' + p + '</b>' +
          '<i>' + (treb[j] ? "🍀".repeat(treb[j]) : "") + (espera[j] ? "⏸" : "") + '</i></span>';
      }).join("");
      var fi = '<span class="fi">' + FICHAS[turno][0] + '</span>';
      U.turnoCartel(c, fi + (bot ? (turno === 0 ? "Te toca a vos" : "Tira la casa…") : "Le toca a " + FICHAS[turno][1].toLowerCase()), fin ? "nada" : ["", "barro", "oro", "rio"][turno]);
      dm.classList.toggle("on", !fin && !ocupado && !(bot && turno === 1));
      dm.disabled = fin || ocupado || (bot && turno === 1);
    }
    function medir() {
      var w = tabw.clientWidth, h = tabw.clientHeight, s = Math.max(200, Math.min(w, h));
      tab.style.width = tab.style.height = s + "px";
    }
    function mostrar(cual) {
      pm.style.display = cual === "menu" ? "" : "none"; pj.style.display = cual === "menu" ? "none" : "flex";
      jg.classList.toggle("jugando", cual !== "menu");
      c.querySelector(".seg").style.display = cual === "menu" && enCurso && !fin ? "" : "none";
      var hoja = c.closest(".hoja"); if (hoja) hoja.scrollTop = 0;
      if (cual !== "menu") { medir(); pintar(); }
      else ["tc-v", "tc-oro", "tc-barro", "tc-rio"].forEach(function (k) { jg.classList.remove(k); });
    }
    function nueva() {
      pos = []; espera = []; treb = []; turno = 0; fin = false; ocupado = false; enCurso = true;
      for (var j = 0; j < n; j++) { pos.push(1); espera.push(0); treb.push(0); }
      msg.textContent = "Tocá el dado para arrancar. Tocá cualquier casilla para ver qué hace.";
      ov.innerHTML = ""; ov.classList.remove("on"); dibujar(); mostrar("juego");
    }
    function mover(j, a, luego) {
      var paso = pos[j] < a ? 1 : -1;
      (function sig() {
        if (pos[j] === a) return setTimeout(luego, 120);
        pos[j] += paso; pintar(); setTimeout(sig, 150);
      })();
    }
    function saltar(j, a, luego) { setTimeout(function () { pos[j] = a; pintar(); setTimeout(luego, 450); }, 200); }
    // ---------- dado ----------
    function tirar() {
      if (fin || ocupado || ov.classList.contains("on")) return;
      ocupado = true; pintar();
      var d = 1 + Math.floor(Math.random() * 6), el = document.createElement("span");
      el.className = "tiro"; el.innerHTML = dadoSVG(1 + Math.floor(Math.random() * 6), 70); tab.appendChild(el);
      var k = 0, iv = setInterval(function () { el.innerHTML = dadoSVG(++k > 7 ? d : 1 + Math.floor(Math.random() * 6), 70); if (k > 7) clearInterval(iv); }, 80);
      setTimeout(function () { el.classList.add("cae"); resultado(d); }, 820);
      setTimeout(function () { el.remove(); }, 1500);
    }
    function resultado(d) {
      var j = turno, dest = pos[j] + d;
      msg.innerHTML = FICHAS[j][0] + " " + nombre(j) + " sacó un <b>" + d + "</b>.";
      setTimeout(function () {
        if (dest > META) {
          var reb = META - (dest - META);
          msg.innerHTML += " Se pasó y rebota a la " + reb + ".";
          mover(j, META, function () { mover(j, reb, function () { caer(j); }); });
        } else mover(j, dest, function () { caer(j); });
      }, 300);
    }
    // ---------- tarjetas ----------
    function cabecera(j, q) {
      var f = q.pl && fotoP(q.pl);
      return '<span class="cs">Casilla ' + pos[j] + ' · ' + FICHAS[j][0] + ' ' + nombre(j) + '</span>' +
        (f ? '<img class="ft" alt="" src="' + f + '">' : '<i>' + q.ic + '</i>');
    }
    function tarjeta(j, q, titulo, texto, efecto, luego, extra) {
      var esBot = bot && j === 1;
      ov.innerHTML = '<div class="tj ' + tipo(pos[j]) + '">' + cabecera(j, q) + '<h4>' + titulo + '</h4>' +
        (texto ? '<p>' + texto + '</p>' : '') + (q.pl && !extra ? '<small class="carta">🍽️ Está en la carta de La Serena</small>' : '') + (efecto ? '<b>' + efecto + '</b>' : '') +
        (extra || "") + (esBot || extra ? '' : '<button type="button" class="ok">Seguir</button>') + '</div>';
      ov.classList.add("on");
      var hecho = false;
      function ok() { if (hecho) return; hecho = true; ov.classList.remove("on"); luego(); }
      if (esBot && !extra) setTimeout(ok, 2200); else if (!extra) ov.querySelector(".ok").addEventListener("click", ok);
      return ok;
    }
    function caer(j) {
      var p = pos[j], q = CAS[p];
      if (p === META) {
        fin = true; ocupado = false; enCurso = false; pintar();
        var gano = bot ? (j === 0 ? "¡Ganaste vos!" : "¡Ganó la casa!") : "¡Ganó " + FICHAS[j][1].toLowerCase() + "!";
        ov.innerHTML = '<div class="tj me"><span class="cs">Casilla 50 · ' + FICHAS[j][0] + ' ' + nombre(j) + '</span><i>🍕</i><h4>' + gano + '</h4><p>¡La pizza sale del horno de barro! Para festejar como corresponde: una pizza de verdad, que acá sale del horno a cada rato. 😉</p>' +
          '<div class="bt2"><button type="button" class="ok rv">Revancha</button><button type="button" class="ok2 mn">Menú</button></div>' +
          '<small class="res2">¿La están pasando bien en la cabaña? <a href="https://g.page/r/CQ9DtrWkzZs1EAE/review" target="_blank" rel="noopener">Contalo en Google</a> ⭐</small></div>';
        ov.classList.add("on");
        ov.querySelector(".rv").addEventListener("click", nueva);
        ov.querySelector(".mn").addEventListener("click", function () { ov.classList.remove("on"); mostrar("menu"); });
        msg.innerHTML = "🍕 ¡La pizza sale del horno!";
        if (!(bot && j === 1)) U.festejo();
        return;
      }
      var ef = q.ef, titulo = q.t, texto = variante(q);
      if (ef === "hist") { var h = HISTORIAS[Math.floor(Math.random() * HISTORIAS.length)]; ef = h[1]; titulo = "Historias de La Serena"; texto = h[0]; }
      if (ef === "tetera") { var prox = TETERAS[TETERAS.indexOf(p) + 1]; ef = { a: prox, tira: 1 }; titulo = "Tetera"; texto = "De tetera en tetera y tiro porque me toca."; }
      if (ef === "reto") return Math.random() < 0.68 ? trivia(j, q) : reto(j, q);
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
          var t = pos[j]; pos[j] = pos[con]; pos[con] = t; pintar(); setTimeout(function () { fin_(j, false); }, 400);
        });
      }
      if (ef === "caipi") {
        return tarjeta(j, q, titulo, texto, "Todos los demás retroceden 2.", function () {
          for (var k = 0; k < n; k++) if (k !== j) pos[k] = Math.max(1, pos[k] - 2);
          pintar(); setTimeout(function () { fin_(j, false); }, 400);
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
    function premio(j) { if (treb[j] < MAXT) { treb[j]++; return "Ganás un trébol 🍀."; } return "Ya tenés 3 tréboles: avanzás 2."; }
    function trivia(j, q) {
      var t = TRIVIA[Math.floor(Math.random() * TRIVIA.length)], esBot = bot && j === 1;
      var ops = t[1].map(function (o, i) { return '<button type="button" class="op" data-k="' + i + '">' + o + '</button>'; }).join("");
      tarjeta(j, q, "Trivia de la cabaña", t[0], "", function () {}, '<div class="ops">' + ops + '</div>');
      function responder(k) {
        ov.querySelectorAll(".op").forEach(function (b) { b.disabled = true; var kk = +b.getAttribute("data-k"); b.classList.toggle("bien", kk === t[2]); b.classList.toggle("mal", kk === k && k !== t[2]); });
        var bien = k === t[2], tx = bien ? "¡Correcto! " + premio(j) : "¡No! Era: " + t[1][t[2]] + ".";
        var tj = ov.querySelector(".tj"); tj.insertAdjacentHTML("beforeend", '<b>' + tx + '</b>' + (esBot ? '' : '<button type="button" class="ok">Seguir</button>'));
        var hecho = false;
        function ok() {
          if (hecho) return; hecho = true; ov.classList.remove("on");
          if (bien && tx.indexOf("avanzás 2") > -1) return mover(j, Math.min(META - 1, pos[j] + 2), function () { fin_(j, false); });
          fin_(j, false);
        }
        if (esBot) setTimeout(ok, 2000); else tj.querySelector(".ok").addEventListener("click", ok);
      }
      if (esBot) setTimeout(function () { responder(Math.random() < 0.55 ? t[2] : Math.floor(Math.random() * 3)); }, 1400);
      else ov.querySelectorAll(".op").forEach(function (b) { b.addEventListener("click", function () { responder(+b.getAttribute("data-k")); }); });
    }
    function reto(j, q) {
      var r = RETOS[Math.floor(Math.random() * RETOS.length)], esBot = bot && j === 1;
      if (esBot) return tarjeta(j, q, "Reto de la cabaña", "La casa no puede brindar… ¡pero brinda igual! ¡Sláinte! 🍀", premio(j), function () { fin_(j, false); });
      tarjeta(j, q, "Reto de la cabaña", r, "", function () {}, '<div class="bt2"><button type="button" class="ok si">¡Hecho! 🍀</button><button type="button" class="ok2 no">Paso</button></div>');
      ov.querySelector(".si").addEventListener("click", function () {
        var tx = premio(j); ov.classList.remove("on"); msg.innerHTML = FICHAS[j][0] + " " + nombre(j) + " cumplió el reto. " + tx;
        if (tx.indexOf("avanzás 2") > -1) return mover(j, Math.min(META - 1, pos[j] + 2), function () { fin_(j, false); });
        fin_(j, false);
      });
      ov.querySelector(".no").addEventListener("click", function () { ov.classList.remove("on"); msg.innerHTML = FICHAS[j][0] + " " + nombre(j) + " pasó el reto."; fin_(j, false); });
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
    // ---------- eventos ----------
    sv.addEventListener("click", function (e) {
      var g = e.target.closest(".ca"); if (!g || ocupado || ov.classList.contains("on")) return;
      var i = +g.getAttribute("data-i"), q = CAS[i], ef = q.ef, d = q.d || (q.v ? q.v[0] : "");
      if (ef === "hist") d = "Sacás una historia de algo que pasó de verdad en La Serena.";
      if (ef === "reto") d = "Te toca una trivia o un reto de la cabaña: si acertás o lo cumplís, ganás un trébol.";
      if (ef === "tetera") d = "De tetera en tetera y tiro porque me toca: saltás a la " + TETERAS[TETERAS.indexOf(i) + 1] + " y tirás de nuevo.";
      var e2 = ef === "chacal" || ef === "hist" || ef === "tetera" || ef === "reto" ? "" : ef === "caipi" ? "Todos los demás retroceden 2." : efTexto(ef);
      msg.innerHTML = q.ic + " <b>" + i + " · " + q.t + "</b>: " + d + (e2 ? " " + e2 : "") + (q.malo ? " <i>(un trébol te salva)</i>" : "");
    });
    dm.addEventListener("click", function () { if (!(bot && turno === 1)) tirar(); });
    c.querySelector(".b-ayu").addEventListener("click", function () {
      if (ov.classList.contains("on")) return;
      ov.innerHTML = '<div class="tj"><i>🫖</i><h4>Cómo se juega</h4>' + REGLAS + '<button type="button" class="ok">Volver al juego</button></div>';
      ov.classList.add("on"); ov.querySelector(".ok").addEventListener("click", function () { ov.classList.remove("on"); });
    });
    c.querySelector(".b-men").addEventListener("click", function () { if (!ocupado || fin) mostrar("menu"); });
    c.querySelector(".ya").addEventListener("click", nueva);
    c.querySelector(".seg").addEventListener("click", function () { mostrar("juego"); });
    window.addEventListener("resize", function () { if (pj.style.display === "flex") medir(); });
    fichasMenu(); mostrar("menu");
  }

  var css = document.createElement("style");
  css.textContent = [
    ".oc3 .lbl { margin-top: 14px; font-size: 13px; font-weight: 700; color: var(--verde); letter-spacing: .06em; text-transform: uppercase; }",
    ".oc3 .modos { flex-wrap: wrap; margin-top: 8px; }",
    ".oc3 .fch { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin-top: 12px; }",
    ".oc3 .fch span { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 4px 10px 4px 4px; border-radius: 999px; background: #fffaf0; box-shadow: inset 0 0 0 2px var(--c); }",
    ".oc3 .fch em { font-style: normal; width: 26px; height: 26px; border-radius: 50%; background: var(--c); display: flex; align-items: center; justify-content: center; }",
    ".oc3 .ya { display: block; margin: 16px auto 0; font: inherit; font-size: 20px; font-weight: 800; color: var(--papel); background: linear-gradient(180deg, #2f5a40, var(--verde)); border: none; border-radius: 16px; padding: 13px 34px; box-shadow: 0 5px 0 #13251a, 0 8px 18px rgba(31,58,43,.35); cursor: pointer; animation: dmLat3 1.6s ease-in-out infinite; }",
    ".oc3 .seg { display: block; margin: 12px auto 0; font: inherit; font-size: 14px; font-weight: 700; color: var(--verde); background: none; border: 1.5px solid var(--verde); border-radius: 999px; padding: 7px 16px; cursor: pointer; }",
    "@keyframes dmLat3 { 50% { transform: translateY(-2px); box-shadow: 0 7px 0 #13251a, 0 12px 22px rgba(31,58,43,.35); } }",
    ".oc3 .ayu { text-align: left; max-width: 380px; margin: 14px auto 0; font-size: 13.5px; }",
    ".oc3 .ayu summary { cursor: pointer; font-weight: 700; color: var(--verde); text-align: center; }",
    ".oc3 .rg2 { list-style: none; padding: 0; margin: 8px 0 0; text-align: left; }",
    ".oc3 .rg2 li { margin: 6px 0 0; line-height: 1.38; font-size: 13.5px; padding: 0; border: 0; }",
    ".oc3 .rg2 li::before { display: none; }",
    /* pantalla de juego: todo en el alto de la pantalla */
    ".oc3.jugando { padding: 8px 8px 0; }",
    ".oc3 .pj { display: none; flex-direction: column; height: calc(100vh - 80px); height: calc(100dvh - 80px); min-height: 420px; }",
    ".oc3 .jug { display: flex; gap: 5px; justify-content: flex-start; padding-right: 46px; flex-wrap: wrap; min-height: 34px; align-items: center; }",
    ".oc3 .jug span { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 700; padding: 3px 8px 3px 3px; border-radius: 999px; background: #fffaf0; box-shadow: inset 0 0 0 1.5px var(--linea); }",
    ".oc3 .jug span.on { box-shadow: inset 0 0 0 3px var(--c); transform: scale(1.06); }",
    ".oc3 .jug em { font-style: normal; width: 24px; height: 24px; border-radius: 50%; background: var(--c); display: flex; align-items: center; justify-content: center; font-size: 13px; }",
    ".oc3 .jug i { font-style: normal; font-size: 10px; letter-spacing: -2px; }",
    ".oc3 .tabw { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; margin-top: 4px; }",
    ".oc3 .tab { position: relative; }",
    ".oc3 .tsv { width: 100%; height: 100%; display: block; }",
    ".oc3 .tsv .ca { cursor: pointer; }",
    ".oc3 .tsv .ca.te .brillo { animation: oc3Br 1.8s ease-in-out infinite; }",
    "@keyframes oc3Br { 50% { opacity: .25; } }",
    ".oc3 .tsv .cami { animation: oc3Cam 1.2s linear infinite; }",
    "@keyframes oc3Cam { to { stroke-dashoffset: -17; } }",
    ".oc3 .tsv .boca { animation: oc3Fu 1.4s ease-in-out infinite; }",
    "@keyframes oc3Fu { 50% { opacity: .75; } }",
    ".oc3 .tsv .tk { transition: transform .14s linear; filter: drop-shadow(0 3px 3px rgba(0,0,0,.45)); }",
    ".oc3 .tsv .tk.ya circle { animation: oc3Tk .8s ease-in-out infinite; }",
    "@keyframes oc3Tk { 50% { stroke: #f3d27a; stroke-width: 8; } }",
    ".oc3 .msg { font-size: 13.5px; line-height: 1.3; min-height: 2.6em; margin-top: 4px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }",
    ".oc3 .bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; padding: 4px 0 6px; }",
    ".oc3 .bar .b-ayu, .oc3 .bar .b-men { font: inherit; font-size: 13px; font-weight: 700; color: var(--verde); background: #fffaf0; border: 1.5px solid var(--verde); border-radius: 12px; padding: 8px 6px; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }",
    ".oc3 .dm { border: 3px solid var(--verde); border-radius: 18px; background: #fffaf0; padding: 6px; cursor: pointer; box-shadow: 0 5px 0 var(--verde); opacity: .45; }",
    ".oc3 .dm.on { opacity: 1; animation: dmLat3 1.2s ease-in-out infinite; box-shadow: 0 5px 0 var(--verde), 0 0 0 6px rgba(233,185,73,.55); }",
    ".oc3 .dm svg { display: block; }",
    ".oc3 .tiro { position: absolute; left: calc(50% - 35px); top: calc(50% - 35px); z-index: 6; pointer-events: none; filter: drop-shadow(0 8px 8px rgba(0,0,0,.45)); animation: tiroRueda .82s cubic-bezier(.2,.8,.3,1); }",
    ".oc3 .tiro.cae svg { animation: tiroMarca .5s ease-out; }",
    "@keyframes tiroRueda { 0% { transform: translateY(160px) rotate(-460deg) scale(.4); } 70% { transform: translateY(-6px) rotate(14deg) scale(1.12); } 100% { transform: none; } }",
    "@keyframes tiroMarca { 40% { transform: scale(1.35); filter: drop-shadow(0 0 10px #e9b949); } }",
    /* tarjetas sobre el tablero */
    ".oc3 .ocv { position: absolute; inset: 0; z-index: 7; display: none; align-items: center; justify-content: center; background: rgba(20,32,24,.5); border-radius: 22px; }",
    ".oc3 .ocv.on { display: flex; }",
    ".oc3 .tj { width: 86%; max-height: 96%; overflow-y: auto; background: #fffaf0; border-radius: 16px; padding: 12px 14px 14px; text-align: center; box-shadow: 0 10px 28px rgba(0,0,0,.4); animation: pone .3s ease-out; border-top: 8px solid var(--verde); }",
    ".oc3 .tj.ma { border-top-color: #c0503a; } .oc3 .tj.te, .oc3 .tj.me, .oc3 .tj.pl { border-top-color: var(--oro); } .oc3 .tj.tr { border-top-color: #6aa55a; } .oc3 .tj.hi { border-top-color: #e9b949; } .oc3 .tj.re { border-top-color: #4a7a8c; }",
    ".oc3 .tj .cs { display: block; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--gris); font-weight: 700; }",
    ".oc3 .tj > i { display: block; font-style: normal; font-size: 34px; line-height: 1.1; margin-top: 4px; }",
    ".oc3 .tj img.ft { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; display: block; margin: 6px auto 0; box-shadow: 0 0 0 4px var(--oro); }",
    ".oc3 .tj h4 { font-family: Georgia, serif; font-size: 19px; color: var(--verde); margin: 4px 0 0; }",
    ".oc3 .tj p { font-size: 14px; line-height: 1.35; margin: 6px 0 0; }",
    ".oc3 .tj .carta { display: block; margin-top: 6px; font-size: 12px; color: var(--oro); font-weight: 700; }",
    ".oc3 .tj b { display: block; margin-top: 8px; font-size: 15px; color: #8a5a12; }",
    ".oc3 .tj button.ok, .oc3 .tj button.ok2 { margin-top: 10px; font: inherit; font-weight: 700; font-size: 15px; border: none; border-radius: 10px; background: var(--verde); color: var(--papel); padding: 8px 22px; cursor: pointer; }",
    ".oc3 .tj button.ok2 { background: transparent; color: var(--verde); box-shadow: inset 0 0 0 1.5px var(--verde); }",
    ".oc3 .tj .bt2 { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }",
    ".oc3 .tj .ops { display: grid; gap: 6px; margin-top: 10px; }",
    ".oc3 .tj .op { font: inherit; font-size: 14.5px; font-weight: 600; padding: 9px 10px; border-radius: 10px; border: 1.5px solid var(--linea); background: #fff; color: var(--tinta); cursor: pointer; }",
    ".oc3 .tj .op.bien { background: #cfe5c6; border-color: #5d9a4f; }",
    ".oc3 .tj .op.mal { background: #f3c9bb; border-color: #c0503a; }",
    ".oc3 .tj .res2 { display: block; margin-top: 10px; font-size: 12.5px; color: var(--gris); }",
    ".oc3 .tj .rg2 li { font-size: 13px; }",
    ".oc3 .tj .rg2 li b { display: inline; margin: 0; font-size: inherit; color: var(--verde); }",
    ".oc3 .nj { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; max-width: 340px; margin-left: auto; margin-right: auto; }",
    ".oc3 .nj button { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 2px 7px; border-radius: 14px; min-width: 0; }",
    ".oc3 .nj button b { font-size: 22px; line-height: 1; }",
    ".oc3 .nj button span { display: flex; gap: 2px; }",
    ".oc3 .nj button em { font-style: normal; width: 17px; height: 17px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; box-shadow: 0 0 0 1.5px #fffaf0; }",
    ".oc3 .vsc { margin-top: 8px; font-size: 13px; color: var(--gris); }"
  ].join("\n");
  document.head.appendChild(css);
  JUEGOS.extra.oca = oca;
})();
