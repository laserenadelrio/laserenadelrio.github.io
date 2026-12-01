// "El Juego de la Tetera": EL juego de La Serena (versión 4, 1/12/2026, pedido de Marcos).
// · Menú inicial: presentación, cuántos juegan (1 = contra la casa; los tótems van dentro de cada botón), reglas y "¡A jugar!".
// · Tablero en CARACOL RECTANGULAR (grilla de 6 × 9 = 54 casillas) para aprovechar la pantalla del celular:
//   arranca en el muelle (abajo a la izquierda), da vueltas hacia adentro y termina en el horno de barro, en el centro.
//   El sendero está marcado con camino de tierra, línea punteada y flechitas. Entra entero en la pantalla, sin bajar.
// · Los saltos son congruentes con el tablero: las teteras avanzan por el sendero hasta la próxima tetera, y los PUENTES
//   (dorados para adelante, rojos para atrás) cruzan solo entre casillas pegadas de dos vueltas vecinas.
// · El dado se toca o se agarra y se revolea, como en el PEXA (rebota dentro del tablero).
// · 14 casillas son platos de la carta con su foto de Fudo; ❓ trivia de La Serena o reto de la mesa (ganan trébol 🍀).
// >>> Para sumar historias: una fila en HISTORIAS [texto, efecto]. Preguntas: TRIVIA [pregunta, [opciones], índice correcto].
//     Retos: una línea en RETOS. Efectos: número, "turno", "tira" o "trebol".
(function () {
  var U = JUEGOS.util;
  // 2/12 (Marcos: se avanzaba mucho más de lo que se retrocedía): mitad buenas y mitad malas, y casi ninguna da trébol.
  var HISTORIAS = [
    ["Pasó Vitico a saludar y se quedó a tocar un tema en el deck. Todos aplauden.", "tira"],
    ["Vitico pasó a saludar y te dedicó una canción.", 2],
    ["Alguien pidió 10 kg de rúcula para un martes de lluvia. ¡Casaló!", -3],
    ["Cargaste el pedido de muzzarella dos veces. ¡Casaló!", -2],
    ["Llegó el chacal de la cabaña, otra vez con una acompañante nueva. Te distraés mirando.", -2],
    ["El chacal de la cabaña dejó buena propina.", 2],
    ["Te mandaron al rancho a buscar servilletas y volviste con todo lo que faltaba.", 2],
    ["Fuiste al rancho a buscar la sal y no la encontrás por ningún lado.", "turno"],
    ["Otra reseña de cinco estrellas que nombra a Nazarena.", 3],
    ["Horacio llegó con las papas.", 1],
    ["Joaco cantó envido desde la caja y ganó la mano.", "tira"],
    ["Gaby sacó una Mila La Serena perfecta.", 2],
    ["Se terminó la muzzarella en pleno servicio: compra de emergencia.", -2],
    ["Se cortó el gas y hubo que cerrar la noche.", "turno"],
    ["Llegó la cocina nueva de seis hornallas: ¡ahora sí se da abasto!", 2],
    ["Se pintó el deck con Cetol y no se puede pisar hasta mañana.", -2],
    ["Feriado sorpresa por la visita del Papa: abrimos igual.", "tira"],
    ["Hoy se cocina con equipo reducido: se apagan platos en Fudo.", -2],
    ["Se llenó el deck un domingo de sol.", 2],
    ["Un turista se sacó una foto con la tetera gigante de la vereda… y vos saliste cortado.", -1],
    ["Pasó Checho en bicicleta a usar el baño y dejó cambio. Buen augurio.", "trebol"],
    ["Caipi, la Jefa, se escapó al deck y saliste a buscarla.", "turno"],
    ["Caipi se robó una medialuna de una mesa. Caos total.", -2],
    ["Se te resbaló una pila de platos. Desde la caja se escucha: «¡Rompé con cuidado!»", -3],
    ["Se cayó una copa en el deck y todo el salón grita a coro: «¡Rompé con cuidado!»", -2],
    ["Cruzaste el salón con la bandeja llena de copas y no se rompió nada.", 2],
    ["Sudestada: el agua llegó a la calle y hay que levantar los almohadones del deck.", -3],
    ["Se quemó una pizza en el horno de barro. A empezar de nuevo.", -2],
    ["Una mesa de doce pidió la cuenta separada. Uno por uno.", "turno"],
    ["Te tocó lavar la pila de copas del sábado.", -2]
  ];
  // Casillas de suerte (🃏): puede tocar algo bueno o algo malo.
  var SUERTE = [
    ["Te cruzaste a Joaco con la bandeja y te convidó una empanada.", 2],
    ["Te sentaron en la mejor mesa del deck, mirando el río.", 3],
    ["Te ganaste el último pastelito de membrillo.", 2],
    ["Te tocó el brindis ¡Sláinte! de la casa.", "tira"],
    ["Encontraste un trébol de cuatro hojas entre las macetas.", "trebol"],
    ["Viene la sudestada y corrés a guardar los almohadones.", -2],
    ["Se cortó la luz y la carta QR no carga.", "turno"],
    ["Un mosquito del Delta te persigue por todo el deck.", -2],
    ["La tetera gigante se llenó de turistas para la foto: hacés fila.", -2],
    ["Llegaste a las 20:01: se terminó el happy hour.", -3],
    ["Se volcó la jarra de limonada sobre la mesa.", -1],
    ["Domingo a las 21 y sin reserva: esperás mesa.", "turno"]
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
  // ---------- Tablero: caracol rectangular de 6 × 9 ----------
  var CO = 6, FI = 9, META = CO * FI; // 54
  var GRID = (function () { // orden del sendero: [columna, fila] de cada casilla (1 = abajo a la izquierda)
    var o = [null], t = 0, b = FI - 1, l = 0, r = CO - 1, x, y;
    while (t <= b && l <= r) {
      for (x = l; x <= r; x++) o.push([x, b]); b--;
      for (y = b; y >= t; y--) o.push([r, y]); r--;
      if (t <= b) { for (x = r; x >= l; x--) o.push([x, t]); t++; }
      if (l <= r) { for (y = t; y <= b; y++) o.push([l, y]); l++; }
    }
    return o;
  })();
  var CEL = 100, LADO = 76; // en el viewBox: cada celda mide 100 y cada casilla 76 (el sendero, 82, se ve alrededor)
  // 2/12 (Marcos): el sendero no tan recto: cada casilla se corre y se gira un poquito (siempre igual, no al azar en cada carga)
  // y el camino entre casillas hace una curvita, como un sendero de tierra de verdad.
  function ru(i) { var s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); }
  function cen(i) {
    var dx = i === META ? 0 : (ru(i) - .5) * 9, dy = i === META ? 0 : (ru(i + 77) - .5) * 9;
    return [GRID[i][0] * CEL + CEL / 2 + dx, GRID[i][1] * CEL + CEL / 2 + dy];
  }
  function giro(i) { return i === META ? 0 : ((ru(i + 191) - .5) * 7).toFixed(1); }
  function curva(i) { // punto de control de la curvita entre la casilla i-1 y la i
    var A = cen(i - 1), B = cen(i), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), w = (ru(i + 333) - .5) * 16;
    return [(A[0] + B[0]) / 2 - dy / l * w, (A[1] + B[1]) / 2 + dx / l * w];
  }
  // Las 54 casillas. ef: "tetera" (avanza por el sendero hasta la próxima tetera y tira), número, {a: casilla, pu: 1} (puente:
  // cruza a la casilla pegada de la vuelta de al lado), "tira", "turno", "trebol", "hist", "chacal", "caipi", "reto".
  // malo: 1 = casilla roja (un trébol te salva). pl: plato de Fudo (va su foto).
  var CAS = [null,
    { ic: "⚓", t: "Salida", d: "El muelle de la Victorica. ¡Arranca el viaje hacia el horno!" },                                   // 1
    { ic: "☕", t: "Promo café", pl: "PROMO CAFE", d: "Arrancás con café y medialunas de la promo. ¡Energía para el viaje!", ef: 1 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🪙", t: "Moneda al río", d: "Tirás una moneda al río y pedís un deseo: si sale cara avanzás 3, si sale cruz retrocedés 3.", ef: "moneda" },
    { ic: "🫖", t: "Tetera", ef: "tetera" },                                                                                       // 5
    { ic: "🥟", t: "Empanada", pl: "EMPANADA CARNE CUCHILLO", d: "Empanada de carne a cuchillo, recién salida del horno de barro.", ef: "tira" },
    { ic: "🎸", t: "Vitico", ef: "tira", v: ["Pasó Vitico a saludar y armó una zapada en el deck.", "Vitico trajo la guitarra y el deck entero terminó cantando.", "Vitico pidió lo de siempre y te dedicó un tema."] },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "📦", t: "El rancho", ef: "turno", malo: 1, v: ["Te mandaron al rancho a buscar la yerba y no volvés más.", "Fuiste al rancho por servilletas y te pusiste a ordenar los estantes.", "Se trabó la puerta del rancho con vos adentro."] },
    { ic: "🍋", t: "Limonada", pl: "JARRA DE LIMONADA", d: "Jarra de limonada bien fría: la más pedida de la casa.", ef: 2 },       // 10
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍕", t: "Pizza", pl: "PIZZA MUZZARELLA", d: "Pizza al horno de barro, la de la casa. Los miércoles, PIZZA LIBRE.", ef: 2 },
    { ic: "🚲", t: "Checho", ef: "trebol", v: ["Pasó Checho en bici a dejar cambio. ¡Buen augurio!", "Checho te cuidó el auto toda la tarde y te deseó suerte.", "Checho te avisó que se largaba a llover justo a tiempo."] },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🥑", t: "Avocado toast", pl: "AVOCADO TOAST", d: "Desayuno de ciclistas: avocado toast y a pedalear.", ef: 1 },         // 15
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🔒", t: "Lunes cerrado", d: "Llegaste un lunes y está cerrado.", ef: "turno", malo: 1 },
    { ic: "🥩", t: "Mila La Serena", pl: "MILA LA SERENA", d: "¡La Mila La Serena! La especialidad de la casa.", ef: 3 },
    { ic: "🃏", t: "Suerte de la cabaña", d: "Sacás una carta de la suerte: puede tocarte algo bueno… o algo malo.", ef: "suerte" },                                                 // 20
    { ic: "⛵", t: "Lancha colectiva", d: "Te subís a la lancha colectiva: cruzás de muelle a muelle, y tiro porque me lleva la corriente.", ef: { a: 40, pu: 1, tira: 1 } },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "🍟", t: "Papas y birra", pl: "PAPAS FRITAS CON CHEDDAR Y BACON", d: "Papas con cheddar y bacon y dos latas: sábado de papas y birra.", ef: 2 },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },                                                                                  // 25
    { ic: "🍺", t: "Happy hour", d: "Happy hour de 17 a 20: dos Imperial y a seguir.", ef: 2 },
    { ic: "🐺", t: "El chacal", d: "El chacal de la cabaña te cambia de mesa: cambiás de lugar con el que va último (y si el último sos vos, con el que va primero).", ef: "chacal" },
    { ic: "🌯", t: "Wrap", pl: "WRAP DE BONDIOLA", d: "Wrap de bondiola, de los platos estrella.", ef: 2 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "🍫", t: "Submarino", pl: "SUBMARINO", d: "Submarino calentito: afuera llueve y desde la cabaña se disfruta.", ef: 1 },   // 30
    { ic: "🌉", t: "Puente del Paseo", d: "Cruzás el puentecito del Paseo Victorica y te ahorrás la vuelta.", ef: { a: 46, pu: 1 } },
    { ic: "🫖", t: "Tetera", ef: "tetera" },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "🐶", t: "Caipi", ef: "caipi", v: ["Llegó Caipi, la Jefa del negocio, y desordenó todo.", "Caipi persiguió a una paloma por todo el deck.", "Caipi se subió a una silla a controlar el servicio. Todos se cuadran."] },
    { ic: "🦑", t: "Rabas", pl: "RABAS", d: "Rabas para compartir en el deck, mirando el río.", ef: 2 },                              // 35
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "📵", t: "Sin reserva", d: "Domingo a las 21 y sin reserva: esperás mesa en la vereda.", ef: "turno", malo: 1 },
    { ic: "🧀", t: "Provoleta", pl: "PROVOLETA LA SERENA", d: "Provoleta La Serena para abrir la mesa.", ef: 1 },
    { ic: "⚓", t: "Muelle", d: "La lancha colectiva se fue sin vos: volvés caminando por la costanera.", ef: -2, malo: 1 },
    { ic: "❓", t: "Trivia o reto", ef: "reto" },                                                                                  // 40
    { ic: "🫖", t: "La tetera gigante", d: "La tetera gigante de la vereda: foto obligada y tirás de nuevo.", ef: "tira" },
    { ic: "🍝", t: "Ñoquis", pl: "ÑOQUIS", d: "Ñoquis caseros del 29, con el billete bajo el plato. ¡Suerte!", ef: "trebol" },
    { ic: "🃏", t: "Suerte de la cabaña", d: "Sacás una carta de la suerte: puede tocarte algo bueno… o algo malo.", ef: "suerte" },
    { ic: "🌊", t: "Crecida", d: "El agua tapó la costanera: volvés a la vuelta de afuera.", ef: { a: 25, pu: 1 }, malo: 1 },
    { ic: "🍮", t: "Flan", pl: "FLAN CON DULCE DE LECHE", d: "Flan con dulce de leche: el postre que no falla.", ef: 2 },             // 45
    { ic: "❓", t: "Trivia o reto", ef: "reto" },
    { ic: "🌧️", t: "Sudestada", d: "Se largó la sudestada y te volaron las servilletas: volvés a la vuelta de afuera.", ef: { a: 32, pu: 1 }, malo: 1 },
    { ic: "☕", t: "Cafecito", pl: "CAFE DOBLE", d: "Un café doble para el último tramo.", ef: 1 },
    { ic: "⭐", t: "Historia", ef: "hist" },
    { ic: "💥", t: "¡Rompé con cuidado!", d: "Se cayó una bandeja entera. Desde la caja: «¡Rompé con cuidado!»", ef: -3, malo: 1 },  // 50
    { ic: "🍀", t: "Trébol", d: "Lucky te dejó un trébol al lado del horno.", ef: "trebol" },
    { ic: "🤦", t: "¡Casaló!", ef: { a: 41, pu: 1 }, malo: 1, v: ["Pediste 40 kg de rúcula para un lunes cerrado. ¡Casaló!", "Prendiste el horno a las 8 de la mañana para la pizza de la noche. ¡Casaló!", "Le pusiste sal al café en vez de azúcar. ¡Casaló!"] },
    { ic: "🔥", t: "Se apagó el horno", d: "Se apagó el horno de barro justo antes de sacar la pizza.", ef: { a: 48, pu: 1 }, malo: 1 },
    { ic: "🍕", t: "¡Llegada!", d: "¡La pizza sale del horno de barro!" }                                                            // 54
  ];
  var LINK_JUEGO = "https://laserenadelrio.github.io/#juego-oca";
  var TEXTO_COMPARTIR = "¡Gané El Juego de la Tetera de La Serena! 🫖🍕\n¿Te animás a ganarme? Jugalo gratis desde la carta, acá:\n" + LINK_JUEGO + "\n\nY si querés la revancha en persona, te espero en la cabaña junto al río 🍀";
  var MAXT = 2, TETERAS = [5, 14, 23, 32, 41];
  var FICHAS = [["🛖", "Cabaña", "#23402e"], ["🍕", "Pizza", "#a8502a"], ["🍔", "Hamburguesa", "#b8862b"], ["🥟", "Empanada", "#4a7a8c"]];
  var COLOR = { sa: "#fffaf0", te: "#f3d987", hi: "#fff1c9", tr: "#cfe5c6", bu: "#e6efe0", ma: "#f1b9a8", pl: "#fffaf0", re: "#d9e6f2", pu: "#f6e3b4", me: "#b8862b", tm: "#f7cfc4", cl: "#cfe3f0", su: "#e4d6ef" };
  // ---------- Temporadas del año (casilla 29) y clima real de Tigre (casillas 26 y 39) · 2/12/2026 ----------
  // La casilla 29 cambia según la temporada. Si hoy llueve en Tigre (dato real de temporada.js), la 39 pasa a "Llueve en Tigre";
  // si es día de sol y calorcito, la 26 pasa a "Sol en Tigre".
  var BASE = { 26: CAS[26], 29: CAS[29], 39: CAS[39] };
  // 2/12 (Marcos): las temporadas son un continuo, una detrás de otra y sin baches. Las fechas están en temporada.js
  // (window.TEMPORADA, la misma para toda la carta); acá va la casilla de cada una. Todas pueden salir bien o mal.
  var TEMP_CAS = {
    navidad: ["Navidad y fiestas", { ic: "🎅", t: "Papá Noel", ef: "noel" }],
    verano: ["Verano", { ic: "🏖️", t: "Verano en el deck", ef: "azar", bien: ["Sol, río y limonada: el deck explota de gente y vos tenés mesa.", 3], mal: ["Cuarenta grados a la sombra: te quedás tirado abajo del ventilador.", "turno"] }],
    patricio: ["San Patricio", { ic: "☘️", t: "San Patricio", ef: "azar", bien: ["¡Sláinte! Brindis irlandés con toda la mesa: el trébol es tuyo.", "trebol"], mal: ["Te tomaste un café irlandés de más y perdiste el rumbo.", -2] }],
    otono: ["Otoño y Malbec", { ic: "🍷", t: "Otoño y Malbec", ef: "azar", bien: ["Semana del Malbec: una copa al lado del horno y a seguir.", 2], mal: ["Se volcó la copa de Malbec en la camisa blanca.", -2] }],
    invierno: ["Invierno", { ic: "🧣", t: "Invierno junto al horno", ef: "azar", bien: ["Afuera hace frío; vos te calentás al lado del horno de barro y tirás de nuevo.", "tira"], mal: ["Helada en el Delta: no hay quien salga de abajo de la frazada.", "turno"] }],
    primavera: ["Primavera", { ic: "🌸", t: "Llegó la primavera", ef: "azar", bien: ["Llegó la primavera y el deck se llena de flores.", 2], mal: ["Alergia de primavera: estornudás sobre la pizza.", -2] }],
    octubre: ["Oktoberfest y Halloween", { ic: "🎃", t: "¿Truco o trato?", ef: "truco" }],
    deck: ["Deck y despedidas", { ic: "🥂", t: "Despedida de fin de año", ef: "azar", bien: ["Brindis de la despedida de fin de año: ¡Sláinte!", 2], mal: ["La despedida de la oficina de al lado ocupó todo el deck.", -2] }]
  };
  function temporada() {
    var t = window.TEMPORADA, k = t && t.clave;
    if (!k) { var d = new Date(), h = (d.getMonth() + 1) * 100 + d.getDate(); k = h >= 1201 || h < 107 ? "navidad" : h < 301 ? "verano" : h < 321 ? "patricio" : h < 621 ? "otono" : h < 901 ? "invierno" : h < 1001 ? "primavera" : h < 1101 ? "octubre" : "deck"; }
    var c = TEMP_CAS[k]; return c ? [0, 0, c[0], c[1]] : null;
  }
  function climaHoy() { var c = window.CLIMA; return c && c.modo ? c : null; }
  function prepararTablero() {
    CAS[26] = BASE[26]; CAS[29] = BASE[29]; CAS[39] = BASE[39];
    var t = temporada(); if (t) CAS[29] = Object.assign({ tem: t[2] }, t[3]);
    var cl = climaHoy();
    if (cl && cl.modo === "lluvia") CAS[39] = { ic: "☔", t: "Llueve en Tigre", d: "Hoy llueve de verdad en Tigre: te refugiás en la cabaña con un submarino calentito. Afuera llueve y desde la cabaña se disfruta.", ef: 3, clima: 1 };
    if (cl && cl.modo === "sol") CAS[26] = { ic: "☀️", t: "Sol en Tigre", d: "Hoy hay sol de verdad en Tigre: happy hour en el deck, mirando el río.", ef: 5, clima: 1 };
  }
  function tipo(i) {
    var q = CAS[i];
    if (i === 1) return "sa"; if (i === META) return "me";
    if (q.tem) return "tm"; if (q.clima) return "cl";
    if (q.ef === "tetera" || i === 41) return "te"; if (q.ef === "hist") return "hi"; if (q.ef === "reto") return "re";
    if (q.pl) return "pl"; if (q.ef === "trebol") return "tr"; if (q.ef === "suerte" || q.ef === "moneda") return "su";
    if (q.malo) return "ma"; if (q.ef && q.ef.pu) return "pu";
    return "bu";
  }
  function fotoP(k) { try { return typeof foto === "function" ? foto(k) : null; } catch (e) { return null; } }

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
    if (ef && ef.a) return (ef.pu ? "Cruzás el puente a la " : "Vas a la ") + ef.a + (ef.tira ? " y tirás de nuevo." : ".");
    return "";
  }
  var REGLAS = '<ul class="rg2">' +
    '<li>Por turno, <b>tocá el dado</b> (o agarralo y revoleálo) y avanzá por el sendero en caracol, del muelle ⚓ al horno de barro 🔥 del centro.</li>' +
    '<li>🍽️ <b>Platos de la carta</b>: las casillas con foto son platos de La Serena y casi siempre te empujan para adelante.</li>' +
    '<li>🫖 <b>Teteras</b>: de tetera en tetera y tiro porque me toca: corrés por el sendero hasta la próxima y tirás otra vez.</li>' +
    '<li>🌉 <b>Puentes</b>: cruzan a la vuelta de al lado. Los dorados te adelantan; los rojos te devuelven para afuera.</li>' +
    '<li>❓ <b>Trivia o reto de la cabaña</b>: si acertás, avanzás 2; si le errás, retrocedés 2. Si pasás el reto, perdés un turno.</li>' +
    '<li>🍀 <b>Tréboles</b> (hasta 2, y son pocos): te salvan de las casillas rojas y de las malas noticias.</li>' +
    '<li>⭐ <b>Historias de La Serena</b>: cosas que pasaron de verdad en la cabaña. Algunas ayudan y otras no tanto.</li>' +
    '<li>🃏 <b>Suerte</b> y 🪙 <b>moneda al río</b>: puede tocarte algo bueno… o algo malo.</li>' +
    '<li>🎩 <b>Lucky</b>: el duende anda escondido en alguna casilla. El que lo encuentra gana un trébol y tira de nuevo.</li>' +
    '<li>🗓️ <b>Temporada y clima</b>: una casilla cambia según la época del año, y si hoy llueve o hay sol en Tigre, el tablero también cambia.</li>' +
    '<li>🍕 <b>Llegada</b>: hay que caer justo en el ' + META + '; si te pasás, rebotás.</li>' +
    '<li>Tocá cualquier casilla para ver qué hace.</li></ul>';

  function oca(c) {
    var n = 2, bot = false, pos, espera, treb, turno, fin, ocupado = false, enCurso = false, tir = [], lucky = 0, luckyDe = -1;
    // Lucky, el duende de la cabaña: se dibuja con duende-svg.js (se baja una sola vez).
    if (!window.DUENDE) { var sd = document.createElement("script"); sd.src = "juegos/duende-svg.js?v=3"; sd.onload = function () { if (lucky) dibujarLucky(); }; document.head.appendChild(sd); }
    c.innerHTML = '<div class="jg oc3">' +
      '<div class="pm"><h3>El Juego de la Tetera</h3>' +
        '<div class="bj">El juego de La Serena: un viaje en caracol por la cabaña junto al río, del muelle hasta el horno de barro. ' +
        META + ' casillas con nuestros platos, las historias de la casa, trivias y tréboles de la suerte. <b>Gana el primero que saca la pizza del horno.</b></div>' +
        '<div class="lbl">¿Cuántos juegan?</div>' +
        '<div class="modos nj"></div><div class="vsc"></div><div class="clm"></div>' +
        '<details class="ayu"><summary>Cómo se juega</summary>' + REGLAS + '</details>' +
        '<button type="button" class="ya">¡A jugar! 🎲</button><button type="button" class="seg">Seguir la partida</button></div>' +
      '<div class="pj">' +
        '<div class="tbw2" hidden>' + U.cartelHTML() + '</div>' +
        '<div class="jug"></div>' +
        '<div class="tabw"><div class="tab"><svg class="tsv" viewBox="0 0 ' + (CO * CEL) + ' ' + (FI * CEL) + '"></svg><div class="ocv"></div></div></div>' +
        '<div class="msg"></div>' +
        '<div class="bar"><button type="button" class="b-ayu">❔<span>Cómo se juega</span></button>' +
          '<button type="button" class="dm" aria-label="Tirar el dado (tocalo o revoleálo)"><span class="dmd">' + dadoSVG(5, 46) + '</span></button>' +
          '<button type="button" class="b-men">↩<span>Menú</span></button></div>' +
      '</div></div>';
    var jg = c.querySelector(".oc3"), pm = c.querySelector(".pm"), pj = c.querySelector(".pj"), sv = c.querySelector(".tsv"),
        tab = c.querySelector(".tab"), tabw = c.querySelector(".tabw"), ov = c.querySelector(".ocv"), jugEl = c.querySelector(".jug"),
        msg = c.querySelector(".msg"), dm = c.querySelector(".dm");

    function nombre(j) { return bot ? (j === 0 ? "Vos" : "La casa") : FICHAS[j][1]; }
    // Botones de cantidad de jugadores, con los tótems adentro (1 = contra la casa).
    function fichasMenu() {
      c.querySelector(".nj").innerHTML = [1, 2, 3, 4].map(function (k) {
        var on = (bot ? 1 : n) === k, tot = FICHAS.slice(0, k).map(function (f) { return '<em style="background:' + f[2] + '">' + f[0] + '</em>'; }).join("");
        return '<button type="button" data-n="' + k + '"' + (on ? ' class="on"' : '') + '><b>' + k + '</b><span>' + tot + '</span></button>';
      }).join("");
      c.querySelector(".vsc").textContent = bot ? "Jugás vos con la cabaña contra la casa." : FICHAS.slice(0, n).map(function (f) { return f[1]; }).join(", ").replace(/, ([^,]*)$/, " y $1");
      c.querySelectorAll(".nj button").forEach(function (b) {
        b.addEventListener("click", function () { var v = +b.getAttribute("data-n"); bot = v === 1; n = bot ? 2 : v; enCurso = false; fichasMenu(); mostrar("menu"); });
      });
      // Qué tiene de especial el tablero hoy: la temporada, el clima real de Tigre y Lucky.
      var t = temporada(), cl = climaHoy(), lin = [];
      if (t) lin.push(t[3].ic + " <b>Temporada de " + t[2] + "</b>: hay una casilla especial.");
      if (cl && cl.modo === "lluvia") lin.push("☔ <b>Hoy llueve en Tigre</b> y el tablero lo sabe.");
      if (cl && cl.modo === "sol") lin.push("☀️ <b>Hoy hay sol en Tigre</b> y el tablero lo sabe.");
      lin.push("🎩 Dicen que Lucky anda escondido en el tablero…");
      c.querySelector(".clm").innerHTML = lin.map(function (x) { return "<div>" + x + "</div>"; }).join("");
    }
    function dibujarLucky() {
      var v = sv.querySelector(".lucky"); if (v) v.remove();
      if (!lucky || !window.DUENDE || !sv.querySelector(".fichas")) return;
      var p = cen(lucky), h2 = LADO / 2;
      sv.querySelector(".fichas").insertAdjacentHTML("beforebegin", '<g class="lucky" transform="translate(' + (p[0] - 6) + ' ' + (p[1] - h2 - 22) + ')"><g class="lk"><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 5;0 -2;0 0" keyTimes="0;.6;.72;.84;1" dur="3.2s" repeatCount="indefinite"/>' +
        DUENDE.svg({ parte: "asoma", attrs: ' x="0" y="0" width="58" height="36"' }) + '</g></g>');
    }
    // ---------- dibujo del tablero ----------
    function dibujar() {
      var W = CO * CEL, H = FI * CEL, s = '<defs><clipPath id="oc-cl" clipPathUnits="objectBoundingBox"><rect width="1" height="1" rx=".2"/></clipPath>' +
        '<radialGradient id="oc-pasto" cx="50%" cy="50%" r="65%"><stop offset="0" stop-color="#4f7d55"/><stop offset="1" stop-color="#2f5a3b"/></radialGradient>' +
        '<radialGradient id="oc-fuego" cx="50%" cy="70%" r="50%"><stop offset="0" stop-color="#ffd56b"/><stop offset=".6" stop-color="#e8743a"/><stop offset="1" stop-color="#a8502a"/></radialGradient>' +
        '<marker id="oc-fa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e9b949" stroke="#5a3d10" stroke-width="1.2"/></marker>' +
        '<marker id="oc-fr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e0664d" stroke="#5a1d10" stroke-width="1.2"/></marker></defs>' +
        '<rect width="' + W + '" height="' + H + '" rx="26" fill="url(#oc-pasto)"/>';
      // el sendero en caracol: tierra con borde, línea punteada que avanza y flechitas entre casillas
      var d = "M" + cen(1).join(" ");
      for (var k = 2; k <= META; k++) d += " Q" + curva(k).map(function (v) { return v.toFixed(1); }).join(" ") + " " + cen(k).map(function (v) { return v.toFixed(1); }).join(" ");
      // 2/12 (Marcos): el contorno del sendero bien marcado: un borde oscuro a cada lado del camino, que entre vuelta y vuelta
      // forma una "pared" (con un hilo de pasto al medio), así se lee clarito el caracol.
      s += '<path d="' + d + '" fill="none" stroke="#3d2a12" stroke-width="96" stroke-linecap="square" stroke-linejoin="miter"/>' +
        '<path d="' + d + '" fill="none" stroke="#e8d2a6" stroke-width="82" stroke-linecap="square" stroke-linejoin="miter"/>' +
        '<path d="' + d + '" fill="none" stroke="#c9a873" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>';
      var fle = "";
      for (var i = 2; i <= META; i++) {
        var A = cen(i - 1), B = cen(i), C = curva(i), ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
        var mx = (A[0] + B[0]) / 4 + C[0] / 2, my = (A[1] + B[1]) / 4 + C[1] / 2; // el medio de la curvita
        fle += '<path d="M-5 -8 L5 0 L-5 8" transform="translate(' + mx.toFixed(1) + ' ' + my.toFixed(1) + ') rotate(' + ang.toFixed(0) + ')"/>';
      }
      // detrás de la llegada: un sol de rayos dorados que gira despacito (se dibuja antes que las casillas)
      var mL = cen(META), rayos = "";
      for (var r = 0; r < 16; r++) rayos += '<path d="M0 0 L' + (-9).toFixed(0) + ' -86 L9 -86 Z" transform="rotate(' + (r * 22.5) + ')"/>';
      s += '<g transform="translate(' + mL[0] + ' ' + mL[1] + ')"><circle r="74" fill="#f3d27a" opacity=".35"><animate attributeName="r" values="66;78;66" dur="2.4s" repeatCount="indefinite"/></circle>' +
        '<g fill="#ffe9a8" opacity=".55">' + rayos + '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="24s" repeatCount="indefinite"/></g></g>';
      // casillas
      for (var i2 = 1; i2 < META; i2++) {
        var q = CAS[i2], p = cen(i2), tp = tipo(i2), f = q.pl && fotoP(q.pl), h2 = LADO / 2;
        s += '<g class="ca ' + tp + '" data-i="' + i2 + '" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + giro(i2) + ')">' +
          (tp === "te" ? '<rect class="brillo" x="' + (-h2 - 5) + '" y="' + (-h2 - 5) + '" width="' + (LADO + 10) + '" height="' + (LADO + 10) + '" rx="20" fill="none" stroke="#f3d27a" stroke-width="5"/>' : '') +
          '<rect x="' + (-h2) + '" y="' + (-h2) + '" width="' + LADO + '" height="' + LADO + '" rx="16" fill="' + COLOR[tp] + '" stroke="' + (tp === "ma" ? "#c0503a" : tp === "pl" || tp === "pu" ? "#b8862b" : "#fffaf0") + '" stroke-width="4"/>' +
          (f ? '<image href="' + f + '" x="' + (-h2 + 4) + '" y="' + (-h2 + 4) + '" width="' + (LADO - 8) + '" height="' + (LADO - 8) + '" clip-path="url(#oc-cl)" preserveAspectRatio="xMidYMid slice"/>'
             : '<text y="4" font-size="40" text-anchor="middle" dominant-baseline="central">' + q.ic + '</text>') +
          '<rect x="' + (-h2 - 3) + '" y="' + (-h2 - 3) + '" width="30" height="24" rx="8" fill="' + (tp === "ma" ? "#c0503a" : "#1f3a2b") + '" stroke="#fffaf0" stroke-width="2.5"/>' +
          '<text x="' + (-h2 + 12) + '" y="' + (-h2 + 9.5) + '" font-size="16" font-weight="700" fill="#fffaf0" text-anchor="middle" dominant-baseline="central" font-family="Bahnschrift, Segoe UI, sans-serif">' + i2 + '</text>' +
          (f ? '<circle cx="' + (h2 - 12) + '" cy="' + (h2 - 12) + '" r="15" fill="#fffaf0" stroke="#b8862b" stroke-width="2.5"/><text x="' + (h2 - 12) + '" y="' + (h2 - 10) + '" font-size="17" text-anchor="middle" dominant-baseline="central">' + q.ic + '</text>' : '') +
          '</g>';
      }
      s += '<g class="chev" fill="none" stroke="#5a3a14" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' + fle + '</g>';
      // la llegada: el horno de barro con la pizza
      // 2/12 (Marcos): la llegada más llamativa y apenas más grande: horno de barro con fuego que titila, humito,
      // la pizza que asoma, chispitas y la cinta dorada de LLEGADA.
      var m = cen(META);
      s += '<g class="ca me" data-i="' + META + '" transform="translate(' + m[0] + ' ' + m[1] + ')">' +
        '<rect x="-56" y="-56" width="112" height="112" rx="22" fill="#fbecc8" stroke="#b8862b" stroke-width="6"/>' +
        '<rect x="-49" y="-49" width="98" height="98" rx="17" fill="none" stroke="#e9b949" stroke-width="2" stroke-dasharray="4 5"/>' +
        '<g fill="none" stroke="#efe6d2" stroke-width="3.5" stroke-linecap="round" opacity=".9"><path d="M-6 -40 q-6 -6 0 -12 q6 -6 0 -12"><animate attributeName="opacity" values="0;.9;0" dur="2.2s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 4;0 -4" dur="2.2s" repeatCount="indefinite"/></path>' +
        '<path d="M8 -42 q-6 -6 0 -12 q6 -6 0 -12"><animate attributeName="opacity" values="0;.9;0" dur="2.2s" begin="1.1s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 4;0 -4" dur="2.2s" begin="1.1s" repeatCount="indefinite"/></path></g>' +
        '<path d="M-42 20 Q-42 -36 0 -38 Q42 -36 42 20 Z" fill="#b5653a" stroke="#7d3b20" stroke-width="3"/>' +
        '<path d="M-30 -14 q8 -14 22 -18 M14 -30 q10 4 16 14" stroke="#cf8558" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M-45 20 H45" stroke="#7d3b20" stroke-width="6" stroke-linecap="round"/>' +
        '<path class="boca" d="M-19 20 Q-19 -8 0 -9 Q19 -8 19 20 Z" fill="url(#oc-fuego)"><animate attributeName="opacity" values="1;.7;1;.85;1" dur="1.3s" repeatCount="indefinite"/></path>' +
        '<text y="6" font-size="24" text-anchor="middle" dominant-baseline="central">🍕<animateTransform attributeName="transform" type="translate" values="0 2;0 -3;0 2" dur="1.6s" repeatCount="indefinite"/></text>' +
        '<g fill="#ffe08a"><circle cx="-34" cy="-40" r="3"><animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="36" cy="-34" r="2.6"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin=".6s" repeatCount="indefinite"/></circle><circle cx="40" cy="4" r="2.2"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="1.2s" repeatCount="indefinite"/></circle></g>' +
        '<path d="M-52 30 H52 L46 39 L52 48 H-52 L-46 39 Z" fill="#b8862b" stroke="#7d5a14" stroke-width="2"/>' +
        '<text y="40" font-size="15" font-weight="700" fill="#fffaf0" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" letter-spacing="2">LLEGADA</text></g>';
      // puentes: cruzan entre casillas pegadas de dos vueltas (dorados para adelante, rojos para atrás)
      var pts = "";
      for (var i3 = 1; i3 < META; i3++) {
        var ef = CAS[i3].ef; if (!ef || !ef.pu) continue;
        var a = cen(i3), b = cen(ef.a), adel = ef.a > i3, dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.hypot(dx, dy), nx = -dy / ln, ny = dx / ln;
        var x1 = a[0] + dx * 0.18, y1 = a[1] + dy * 0.18, x2 = a[0] + dx * 0.8, y2 = a[1] + dy * 0.8, cx = (x1 + x2) / 2 + nx * 30, cy = (y1 + y2) / 2 + ny * 30;
        var dd = "M" + x1 + " " + y1 + " Q" + cx + " " + cy + " " + x2 + " " + y2;
        pts += '<path d="' + dd + '" stroke="#2a2520" stroke-width="13" opacity=".45" fill="none" stroke-linecap="round"/>' +
          '<path class="pu ' + (adel ? "ad" : "at") + '" d="' + dd + '" stroke-width="8" fill="none" stroke-linecap="round" marker-end="url(#' + (adel ? "oc-fa" : "oc-fr") + ')"/>';
      }
      s += '<g class="puentes">' + pts + '</g><g class="fichas"></g>';
      sv.innerHTML = s;
      var g = sv.querySelector(".fichas"), h = "";
      // 2/12 (Marcos): tótems más grandes y fáciles de encontrar: sombra, borde blanco grueso con contorno oscuro y, el que
      // juega, un halo dorado que late (con animación SVG nativa, que en el iPhone no hace saltar la ficha).
      for (var j = 0; j < n; j++) h += '<g class="tk" data-j="' + j + '">' +
        '<circle class="halo" r="34" fill="none" stroke="#ffd54a" stroke-width="7" visibility="hidden"><animate attributeName="r" values="32;50" dur="1.1s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" repeatCount="indefinite"/></circle>' +
        '<ellipse cx="2" cy="27" rx="25" ry="8" fill="rgba(0,0,0,.38)"/>' +
        '<circle r="32" fill="#1d1a14"/><circle r="29" fill="#fffaf0"/><circle r="24" fill="' + FICHAS[j][2] + '"/>' +
        '<text y="2" font-size="30" text-anchor="middle" dominant-baseline="central">' + FICHAS[j][0] + '</text></g>';
      g.innerHTML = h;
      tkPos = {};
      dibujarLucky();
    }
    // Las fichas se mueven con el atributo transform del SVG y una animación en JS (antes era una transición CSS, y en el
    // iPhone la ficha arrancaba siempre desde la esquina del tablero y se quedaba "bailando").
    var tkPos = {}, tkAnim = {}, vuelo = {};
    function ponTk(el, x, y, s) { el.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + s + ")"); }
    function moverTk(j, x, y, s) {
      var el = sv.querySelector('.tk[data-j="' + j + '"]'); if (!el) return;
      var a = tkPos[j];
      cancelAnimationFrame(tkAnim[j]);
      if (!a || (Math.abs(a[0] - x) < .5 && Math.abs(a[1] - y) < .5)) { tkPos[j] = [x, y]; ponTk(el, x, y, s); return; }
      var dur = vuelo[j] ? 620 : 150, t0 = performance.now(), x0 = a[0], y0 = a[1], alto = vuelo[j] ? Math.min(140, Math.hypot(x - x0, y - y0) * 0.6) : 0;
      vuelo[j] = false;
      (function paso(now) {
        var t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var cx = x0 + (x - x0) * e, cy = y0 + (y - y0) * e - alto * 4 * t * (1 - t);
        tkPos[j] = [cx, cy]; ponTk(el, cx, cy, alto ? s * (1 + .35 * 4 * t * (1 - t)) : s);
        if (t < 1) tkAnim[j] = requestAnimationFrame(paso);
      })(t0);
    }
    function pintar() {
      var grupos = {};
      for (var j = 0; j < n; j++) (grupos[pos[j]] = grupos[pos[j]] || []).push(j);
      var off = [[0, 0], [-20, -18], [20, -18], [-20, 20], [20, 20]];
      Object.keys(grupos).forEach(function (k) {
        var js = grupos[k], p = cen(+k);
        js.forEach(function (j, idx) {
          var o = js.length > 1 ? off[idx + 1] : off[0], el = sv.querySelector('.tk[data-j="' + j + '"]'), ya = j === turno && !fin;
          if (!el) return;
          el.querySelector(".halo").setAttribute("visibility", ya ? "visible" : "hidden");
          moverTk(j, p[0] + o[0], p[1] + o[1] - (js.length > 1 ? 0 : 6), ya ? (js.length > 1 ? .95 : 1.12) : (js.length > 1 ? .78 : .92));
        });
      });
      // la ficha que juega, siempre arriba de las demás
      var tg = sv.querySelector('.tk[data-j="' + turno + '"]'); if (tg && tg.nextSibling) tg.parentNode.appendChild(tg);
      jugEl.innerHTML = pos.map(function (p, j) {
        return '<span class="' + (j === turno && !fin ? "on" : "") + '" style="--c:' + FICHAS[j][2] + '"><em>' + FICHAS[j][0] + '</em><b>' + p + '</b>' +
          '<i>' + (treb[j] ? "🍀".repeat(treb[j]) : "") + (espera[j] ? "⏸" : "") + '</i></span>';
      }).join("");
      var fi = '<span class="fi">' + FICHAS[turno][0] + '</span>';
      U.turnoCartel(c, fi + (bot ? (turno === 0 ? "Te toca a vos" : "Tira la casa…") : "Le toca a " + FICHAS[turno][1].toLowerCase()), fin ? "nada" : ["", "barro", "oro", "rio"][turno]);
      dm.classList.toggle("on", !fin && !ocupado && !(bot && turno === 1));
    }
    function medir() {
      var w = tabw.clientWidth, h = tabw.clientHeight, ancho = Math.max(180, Math.min(w, h * CO / FI));
      tab.style.width = ancho + "px"; tab.style.height = (ancho * FI / CO) + "px";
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
      pos = []; espera = []; treb = []; tir = []; turno = 0; fin = false; ocupado = false; enCurso = true; luckyDe = -1;
      for (var j = 0; j < n; j++) { pos.push(1); espera.push(0); treb.push(0); tir.push(0); }
      prepararTablero();
      // Lucky se esconde en una casilla común distinta cada partida (ni teteras, ni puentes, ni platos).
      var dest = {}; for (var k = 1; k < META; k++) if (CAS[k].ef && CAS[k].ef.a) dest[CAS[k].ef.a] = 1;
      var cand = []; for (var k2 = 4; k2 < META - 2; k2++) { var tp = tipo(k2); if ((tp === "hi" || tp === "bu" || tp === "tr") && !dest[k2]) cand.push(k2); }
      lucky = cand[Math.floor(Math.random() * cand.length)];
      msg.textContent = "Tocá el dado (o revoleálo) para arrancar. Tocá cualquier casilla para ver qué hace.";
      ov.innerHTML = ""; ov.classList.remove("on"); dibujar(); mostrar("juego");
    }
    function mover(j, a, luego, rapido) {
      var paso = pos[j] < a ? 1 : -1;
      (function sig() {
        if (pos[j] === a) return setTimeout(luego, 120);
        pos[j] += paso; pintar(); setTimeout(sig, rapido ? 85 : 150);
      })();
    }
    // Cruzar un puente: la ficha vuela directo a la casilla pegada de la otra vuelta.
    function saltar(j, a, luego) {
      setTimeout(function () { vuelo[j] = true; pos[j] = a; pintar(); setTimeout(luego, 680); }, 150);
    }
    // ---------- dado: se toca (cae girando) o se agarra y se revolea (rebota dentro del tablero), como en el PEXA ----------
    function libre() { return !fin && !ocupado && !ov.classList.contains("on") && !(bot && turno === 1); }
    function tirar(auto) {
      if (fin || ocupado || ov.classList.contains("on") || (!auto && bot && turno === 1)) return;
      ocupado = true; pintar();
      var d = 1 + Math.floor(Math.random() * 6), el = document.createElement("span");
      el.className = "tiro"; el.innerHTML = dadoSVG(1 + Math.floor(Math.random() * 6), 64); tab.appendChild(el);
      var k = 0, iv = setInterval(function () { el.innerHTML = dadoSVG(++k > 7 ? d : 1 + Math.floor(Math.random() * 6), 64); if (k > 7) clearInterval(iv); }, 80);
      setTimeout(function () { el.classList.add("cae"); resultado(d); }, 820);
      setTimeout(function () { el.remove(); }, 1500);
    }
    function revolear(e0) {
      if (!libre()) return;
      var x0 = e0.clientX, y0 = e0.clientY, pts = [[x0, y0, performance.now()]], arr = false, el = null, D = null, R = null;
      function mueve(e) {
        if (!arr && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) {
          arr = true; ocupado = true; pintar(); R = tab.getBoundingClientRect();
          el = document.createElement("span"); el.className = "tiro vuela"; el.innerHTML = dadoSVG(5, 64); tab.appendChild(el);
          D = { x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0 };
        }
        if (!arr) return;
        pts.push([e.clientX, e.clientY, performance.now()]); if (pts.length > 6) pts.shift();
        D.x = Math.max(32, Math.min(R.width - 32, e.clientX - R.left)); D.y = Math.max(32, Math.min(R.height - 32, e.clientY - R.top)); D.a += 6; pon(); e.preventDefault();
      }
      function pon() { el.style.transform = "translate(" + (D.x - 32).toFixed(1) + "px," + (D.y - 32).toFixed(1) + "px) rotate(" + D.a.toFixed(0) + "deg)"; }
      function suelta() {
        dm.removeEventListener("pointermove", mueve); dm.removeEventListener("pointerup", suelta); dm.removeEventListener("pointercancel", suelta);
        if (!arr) return tirar();
        var a = pts[0], b = pts[pts.length - 1], dt = Math.max(16, b[2] - a[2]), vx = (b[0] - a[0]) / dt * 1000, vy = (b[1] - a[1]) / dt * 1000;
        if (Math.hypot(vx, vy) < 500) { var cx = R.width / 2 - D.x, cy = R.height / 2 - D.y, nn = Math.hypot(cx, cy) || 1; vx = vx * 0.4 + cx / nn * 800; vy = vy * 0.4 + cy / nn * 800; }
        var sp = Math.hypot(vx, vy); if (sp > 2600) { vx *= 2600 / sp; vy *= 2600 / sp; }
        D.vx = vx; D.vy = vy; D.va = (Math.random() < 0.5 ? -1 : 1) * (500 + Math.random() * 500);
        var d = 1 + Math.floor(Math.random() * 6), t0 = performance.now(), ult = t0, cara = 0, mg = 32;
        (function paso(now) {
          var s = Math.min(0.04, (now - ult) / 1000); ult = now;
          D.x += D.vx * s; D.y += D.vy * s; D.a += D.va * s;
          if (D.x < mg) { D.x = mg; D.vx = Math.abs(D.vx) * 0.62; D.va *= -0.8; } if (D.x > R.width - mg) { D.x = R.width - mg; D.vx = -Math.abs(D.vx) * 0.62; D.va *= -0.8; }
          if (D.y < mg) { D.y = mg; D.vy = Math.abs(D.vy) * 0.62; D.va *= -0.8; } if (D.y > R.height - mg) { D.y = R.height - mg; D.vy = -Math.abs(D.vy) * 0.62; D.va *= -0.8; }
          var fr = Math.pow(0.18, s); D.vx *= fr; D.vy *= fr; D.va *= Math.pow(0.12, s);
          var rapido = Math.hypot(D.vx, D.vy) > 45;
          if (now - cara > 90) { cara = now; el.innerHTML = dadoSVG(Math.hypot(D.vx, D.vy) > 220 ? 1 + Math.floor(Math.random() * 6) : d, 64); }
          pon();
          if (rapido && now - t0 < 2600) return requestAnimationFrame(paso);
          D.a = Math.round(D.a / 90) * 90; el.style.transition = "transform .25s ease-out"; el.innerHTML = dadoSVG(d, 64); pon(); el.classList.add("cae");
          resultado(d); setTimeout(function () { el.remove(); }, 1300);
        })(t0);
      }
      dm.addEventListener("pointermove", mueve); dm.addEventListener("pointerup", suelta); dm.addEventListener("pointercancel", suelta);
    }
    function resultado(d) {
      var j = turno, dest = pos[j] + d; tir[j]++;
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
    }
    function caer(j) {
      var p = pos[j], q = CAS[p];
      if (p === META) {
        fin = true; ocupado = false; enCurso = false; pintar();
        var gano = bot ? (j === 0 ? "¡Ganaste vos!" : "¡Ganó la casa!") : "¡Ganó " + FICHAS[j][1].toLowerCase() + "!";
        ov.innerHTML = '<div class="tj me"><span class="cs">Casilla ' + META + ' · ' + FICHAS[j][0] + ' ' + nombre(j) + '</span><i>🍕</i><h4>' + gano + '</h4><p>¡La pizza sale del horno de barro! Para festejar como corresponde: una pizza de verdad, que acá sale del horno a cada rato. 😉</p>' +
          (bot && j === 1 ? '' : '<button type="button" class="ok sh">📸 Compartir mi victoria</button><small class="shx">Una imagen lista para tu historia de Instagram. ¡Etiquetanos!</small>') +
          '<div class="bt2"><button type="button" class="ok2 rv">Revancha</button><button type="button" class="ok2 mn">Menú</button></div>' +
          '<small class="res2">¿La están pasando bien en la cabaña? <a href="https://g.page/r/CQ9DtrWkzZs1EAE/review" target="_blank" rel="noopener">Contalo en Google</a> ⭐</small></div>';
        ov.classList.add("on");
        ov.querySelector(".rv").addEventListener("click", nueva);
        var shb = ov.querySelector(".sh"); if (shb) shb.addEventListener("click", function () { compartir(j); });
        ov.querySelector(".mn").addEventListener("click", function () { ov.classList.remove("on"); mostrar("menu"); });
        msg.innerHTML = "🍕 ¡La pizza sale del horno!";
        if (!(bot && j === 1)) U.festejo();
        // si jugás contra la casa y ganás, queda en el historial (solo si te anotaste como jugador)
        if (bot && j === 0 && window.HISTORIAL) HISTORIAL.gano("oca", tir[j] + " tiradas", "La casa");
        return;
      }
      // Lucky: el que cae en su casilla lo encuentra y se lleva dos tréboles (y Lucky desaparece del tablero).
      if (p === lucky) {
        lucky = 0; luckyDe = j; dibujarLucky();
        var antes = treb[j]; treb[j] = Math.min(MAXT, treb[j] + 1);
        ov.innerHTML = '<div class="tj tr"><span class="cs">Casilla ' + p + ' · ' + FICHAS[j][0] + ' ' + nombre(j) + '</span>' +
          (window.DUENDE ? '<div class="lkg">' + DUENDE.svg({ cara: "guino", boca: "trebol" }) + '</div>' : '<i>🎩</i>') +
          '<h4>¡Encontraste a Lucky!</h4><p>El duende de la cabaña estaba escondido acá. Te guiña un ojo y te deja su suerte.</p><b>' +
          (treb[j] - antes ? "Ganás un trébol 🍀 y tirás de nuevo." : "Ya tenías " + MAXT + " tréboles: tirás de nuevo.") + '</b>' +
          (bot && j === 1 ? '' : '<button type="button" class="ok">¡Gracias, Lucky!</button>') + '</div>';
        ov.classList.add("on");
        var listo = false, sigue = function () { if (listo) return; listo = true; ov.classList.remove("on"); fin_(j, true); };
        if (bot && j === 1) setTimeout(sigue, 2400); else ov.querySelector(".ok").addEventListener("click", sigue);
        return;
      }
      var ef = q.ef, titulo = q.t, texto = variante(q), corre = false;
      // Casillas de temporada con sorpresa: Papá Noel (Navidad) y ¿truco o trato? (Halloween).
      if (ef === "noel") {
        if (Math.random() < 0.55) { ef = "trebol"; texto = "Papá Noel pasó por la cabaña y te dejó un trébol bajo el arbolito."; }
        else if (treb[j] > 0) { ef = "pierdeT"; texto = "Papá Noel se tentó y se comió tu porción de pizza: te saca un trébol."; }
        else { ef = -2; texto = "Papá Noel se comió tu porción de pizza y tenés que volver a hacer la fila."; }
      }
      if (ef === "truco") {
        if (Math.random() < 0.5) { ef = "trebol"; texto = "¡Trato! Te dan un caramelo y un trébol."; }
        else { ef = -2; texto = "¡Truco! Un fantasma en el deck te hace volver corriendo."; }
      }
      if (ef === "azar") { var az = Math.random() < 0.5 ? q.bien : q.mal; ef = az[1]; texto = az[0]; }
      if (ef === "moneda") {
        if (Math.random() < 0.5) { ef = 3; titulo = "Moneda al río: ¡cara!"; texto = "La moneda cayó de cara y el deseo se cumple."; }
        else { ef = -3; titulo = "Moneda al río: cruz"; texto = "Salió cruz y la moneda se la llevó la corriente."; }
      }
      if (ef === "suerte") { var su = saca("suerte", SUERTE); ef = su[1]; titulo = "Suerte de la cabaña"; texto = su[0]; }
      if (ef === "hist") { var h = saca("hist", HISTORIAS); ef = h[1]; titulo = "Historias de La Serena"; texto = h[0]; }
      if (ef === "tetera") { var prox = TETERAS[TETERAS.indexOf(p) + 1]; ef = { a: prox, tira: 1 }; corre = true; titulo = "Tetera"; texto = "De tetera en tetera y tiro porque me toca: corrés por el sendero hasta la " + prox + "."; }
      if (ef === "reto") return Math.random() < 0.68 ? trivia(j, q) : reto(j, q);
      var malo = q.malo || ef === "turno" || ef === "pierdeT" || (typeof ef === "number" && ef < 0);
      if (malo && treb[j] > 0 && ef !== "pierdeT") {
        treb[j]--;
        return tarjeta(j, q, titulo, texto, "¡Usaste un trébol 🍀 y te salvaste!", function () { fin_(j, false); });
      }
      if (ef === "chacal") {
        var otros = pos.map(function (x, k) { return k; }).filter(function (k) { return k !== j; });
        var ult = otros.reduce(function (a, k) { return pos[k] < pos[a] ? k : a; }, otros[0]);
        var pri = otros.reduce(function (a, k) { return pos[k] > pos[a] ? k : a; }, otros[0]);
        var con = pos[j] <= pos[ult] ? pri : ult;
        return tarjeta(j, q, titulo, texto, "Cambiás de lugar con " + FICHAS[con][0] + " " + nombre(con).toLowerCase() + ".", function () {
          var t = pos[j]; pos[j] = pos[con]; pos[con] = t; pintar(); setTimeout(function () { fin_(j, false); }, 450);
        });
      }
      if (ef === "caipi") {
        return tarjeta(j, q, titulo, texto, "Todos los demás retroceden 2.", function () {
          for (var k = 0; k < n; k++) if (k !== j) pos[k] = Math.max(1, pos[k] - 2);
          pintar(); setTimeout(function () { fin_(j, false); }, 450);
        });
      }
      tarjeta(j, q, titulo, texto, corre ? "Corrés hasta la " + ef.a + " y tirás de nuevo." : ef === "pierdeT" ? "Perdés un trébol." : efTexto(ef), function () {
        if (ef === "pierdeT") { treb[j] = Math.max(0, treb[j] - 1); return fin_(j, false); }
        if (ef === "tira") return fin_(j, true);
        if (ef === "turno") { espera[j] = 1; return fin_(j, false); }
        if (ef === "trebol") { if (treb[j] < MAXT) treb[j]++; return fin_(j, false); }
        if (typeof ef === "number") return mover(j, Math.max(1, Math.min(META - 1, p + ef)), function () { fin_(j, false); });
        if (corre) return mover(j, ef.a, function () { fin_(j, true); }, true);
        if (ef && ef.a) return saltar(j, ef.a, function () { fin_(j, !!ef.tira); });
        fin_(j, false);
      });
    }
    // ---------- Compartir la victoria: una imagen de 1080 × 1920 lista para la historia de Instagram (2/12, Marcos) ----------
    function compartir(j) {
      var W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      var x = cv.getContext("2d"), EMO = "'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
      function rr(a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
      function txt(s, px, py, font, color, esp) { x.font = font; x.fillStyle = color; try { x.letterSpacing = (esp || 0) + "px"; } catch (e) {} x.fillText(s, px, py); try { x.letterSpacing = "0px"; } catch (e) {} }
      var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2f5a40"); g.addColorStop(1, "#14271b"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = "#b8862b"; x.lineWidth = 6; rr(40, 40, W - 80, H - 80, 44); x.stroke();
      x.globalAlpha = .55; x.lineWidth = 2; rr(60, 60, W - 120, H - 120, 32); x.stroke(); x.globalAlpha = 1;
      // el logo: techo de la cabaña con la ventanita
      x.lineJoin = "round"; x.strokeStyle = "#b8862b"; x.lineWidth = 7; x.beginPath(); x.moveTo(472, 250); x.lineTo(540, 140); x.lineTo(608, 250); x.stroke();
      x.strokeStyle = "#f6f0e4"; x.lineWidth = 5; x.strokeRect(526, 196, 28, 34); x.beginPath(); x.moveTo(540, 196); x.lineTo(540, 230); x.stroke();
      x.textAlign = "center";
      txt("LA SERENA", 540, 340, "400 72px Georgia, serif", "#f6f0e4", 16);
      txt("HORNO DE BARRO", 540, 390, "400 26px Georgia, serif", "#b8862b", 9);
      txt("¡Gané!", 540, 530, "italic 400 76px Georgia, serif", "#f3d27a");
      txt("El Juego", 540, 640, "400 92px Georgia, serif", "#f6f0e4");
      txt("de la Tetera", 540, 740, "400 92px Georgia, serif", "#f6f0e4");
      // el tótem ganador
      x.beginPath(); x.arc(540, 930, 128, 0, Math.PI * 2); x.fillStyle = FICHAS[j][2]; x.fill(); x.lineWidth = 12; x.strokeStyle = "#fffaf0"; x.stroke();
      x.textBaseline = "middle"; x.font = "150px " + EMO; x.fillText(FICHAS[j][0], 540, 940); x.textBaseline = "alphabetic";
      var rival = bot ? "contra la casa" : "contra " + (n - 1) + (n - 1 === 1 ? " rival" : " rivales");
      txt(FICHAS[j][1] + " · " + tir[j] + " tiradas · " + rival, 540, 1130, "600 40px 'Segoe UI', system-ui, sans-serif", "#e9dcbd");
      var extra = []; if (treb[j]) extra.push(treb[j] + (treb[j] > 1 ? " tréboles" : " trébol") + " de la suerte"); if (luckyDe === j) extra.push("encontré a Lucky");
      if (extra.length) txt(extra.join(" · ").replace(/^./, function (m) { return m.toUpperCase(); }), 540, 1190, "400 36px 'Segoe UI', system-ui, sans-serif", "#c9b98f");
      // el caracol en miniatura, con la ficha en el horno
      var cw = 44, ox = 540 - CO * cw / 2, oy = 1250;
      x.strokeStyle = "#3d2a12"; x.lineWidth = cw * 0.92; x.lineCap = "square"; x.lineJoin = "miter"; x.beginPath();
      for (var i = 1; i <= META; i++) { var cc = GRID[i], px = ox + cc[0] * cw + cw / 2, py = oy + cc[1] * cw + cw / 2; if (i === 1) x.moveTo(px, py); else x.lineTo(px, py); } x.stroke();
      x.strokeStyle = "#e8d2a6"; x.lineWidth = cw * 0.76; x.stroke();
      for (var i2 = 1; i2 <= META; i2++) {
        var c2 = GRID[i2], tp = tipo(i2); x.fillStyle = i2 === META ? "#b8862b" : COLOR[tp] || "#fffaf0";
        rr(ox + c2[0] * cw + 7, oy + c2[1] * cw + 7, cw - 14, cw - 14, 6); x.fill();
      }
      var mc = GRID[META]; x.beginPath(); x.arc(ox + mc[0] * cw + cw / 2, oy + mc[1] * cw + cw / 2, 19, 0, Math.PI * 2); x.fillStyle = FICHAS[j][2]; x.fill(); x.lineWidth = 4; x.strokeStyle = "#fffaf0"; x.stroke();
      txt("¿Te animás a ganarme? Jugalo en la carta", 540, 1700, "italic 400 40px Georgia, serif", "#f3d27a");
      txt("laserenadelrio.github.io", 540, 1760, "600 36px 'Segoe UI', system-ui, sans-serif", "#f6f0e4");
      txt("Av. Victorica 708 · Tigre · @laserenadelrio", 540, 1812, "400 30px 'Segoe UI', system-ui, sans-serif", "#c9b98f");
      cv.toBlob(function (b) {
        if (!b) return;
        var nombreArch = "la-serena-gane-el-juego-de-la-tetera.png", f = null;
        try { f = new File([b], nombreArch, { type: "image/png" }); } catch (e) {}
        if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
          // 2/12 (Marcos): el texto que acompaña la imagen (en WhatsApp) invita a jugar y trae el link directo al juego.
          navigator.share({ files: [f], text: TEXTO_COMPARTIR }).catch(function () {});
        } else {
          var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = nombreArch; document.body.appendChild(a); a.click(); a.remove();
        }
      }, "image/png");
    }
    window._ocaCompartir = compartir; // (para probarla)
    // 2/12 (Marcos): los tréboles salían muy fácil. Ahora acertar la trivia o cumplir el reto te hace avanzar 2,
    // y errarle te hace retroceder 2 (un trébol te salva).
    function premio(j) { return "Avanzás 2."; }
    // Mazos: cada pregunta, reto, historia o carta sale una sola vez hasta que se terminan, y recién ahí se mezclan de nuevo
    // (sin repetir la última). Así no aparece dos veces seguidas la misma pregunta.
    var MAZOS = {};
    function saca(k, lista) {
      var m = MAZOS[k];
      if (!m || !m.c.length) {
        var c = lista.map(function (x, i) { return i; });
        for (var i = c.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)), t = c[i]; c[i] = c[r]; c[r] = t; }
        if (m && c.length > 1 && c[c.length - 1] === m.u) { var t2 = c[0]; c[0] = c[c.length - 1]; c[c.length - 1] = t2; }
        m = MAZOS[k] = { c: c, u: m ? m.u : -1 };
      }
      m.u = m.c.pop(); return lista[m.u];
    }
    function trivia(j, q) {
      var t = saca("trivia", TRIVIA), esBot = bot && j === 1;
      var ops = t[1].map(function (o, i) { return '<button type="button" class="op" data-k="' + i + '">' + o + '</button>'; }).join("");
      tarjeta(j, q, "Trivia de la cabaña", t[0], "", function () {}, '<div class="ops">' + ops + '</div>');
      function responder(k) {
        ov.querySelectorAll(".op").forEach(function (b) { b.disabled = true; var kk = +b.getAttribute("data-k"); b.classList.toggle("bien", kk === t[2]); b.classList.toggle("mal", kk === k && k !== t[2]); });
        var bien = k === t[2], salva = !bien && treb[j] > 0;
        if (salva) treb[j]--;
        var tx = bien ? "¡Correcto! Avanzás 2." : "¡No! Era: " + t[1][t[2]] + ". " + (salva ? "Usaste un trébol 🍀 y te salvaste." : "Retrocedés 2.");
        var tj = ov.querySelector(".tj"); tj.insertAdjacentHTML("beforeend", '<b>' + tx + '</b>' + (esBot ? '' : '<button type="button" class="ok">Seguir</button>'));
        var hecho = false;
        function ok() {
          if (hecho) return; hecho = true; ov.classList.remove("on");
          if (bien) return mover(j, Math.min(META - 1, pos[j] + 2), function () { fin_(j, false); });
          if (!salva) return mover(j, Math.max(1, pos[j] - 2), function () { fin_(j, false); });
          fin_(j, false);
        }
        if (esBot) setTimeout(ok, 2000); else tj.querySelector(".ok").addEventListener("click", ok);
      }
      if (esBot) setTimeout(function () { responder(Math.random() < 0.55 ? t[2] : Math.floor(Math.random() * 3)); }, 1400);
      else ov.querySelectorAll(".op").forEach(function (b) { b.addEventListener("click", function () { responder(+b.getAttribute("data-k")); }); });
    }
    function reto(j, q) {
      var r = saca("reto", RETOS), esBot = bot && j === 1;
      if (esBot) return tarjeta(j, q, "Reto de la cabaña", "La casa no puede brindar… ¡pero brinda igual! ¡Sláinte! 🍀", "Avanza 2.", function () { mover(j, Math.min(META - 1, pos[j] + 2), function () { fin_(j, false); }); });
      tarjeta(j, q, "Reto de la cabaña", r, "Si lo cumplís, avanzás 2. Si pasás, perdés un turno.", function () {}, '<div class="bt2"><button type="button" class="ok si">¡Hecho!</button><button type="button" class="ok2 no">Paso</button></div>');
      ov.querySelector(".si").addEventListener("click", function () {
        ov.classList.remove("on"); msg.innerHTML = FICHAS[j][0] + " " + nombre(j) + " cumplió el reto y avanza 2.";
        mover(j, Math.min(META - 1, pos[j] + 2), function () { fin_(j, false); });
      });
      ov.querySelector(".no").addEventListener("click", function () { ov.classList.remove("on"); espera[j] = 1; msg.innerHTML = FICHAS[j][0] + " " + nombre(j) + " pasó el reto y pierde un turno."; fin_(j, false); });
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
      if (bot && turno === 1 && !fin) setTimeout(function () { tirar(true); }, 900);
    }
    // ---------- eventos ----------
    sv.addEventListener("click", function (e) {
      var g = e.target.closest(".ca"); if (!g || ocupado || ov.classList.contains("on")) return;
      var i = +g.getAttribute("data-i"), q = CAS[i], ef = q.ef, d = q.d || (q.v ? q.v[0] : "");
      if (ef === "hist") d = "Sacás una historia de algo que pasó de verdad en La Serena.";
      if (ef === "reto") d = "Te toca una trivia o un reto de la cabaña: si acertás o lo cumplís, avanzás 2.";
      if (ef === "azar") d = "Temporada de " + (temporada() || [0, 0, ""])[2] + ": puede tocarte algo bueno o algo malo.";
      if (ef === "noel") d = "Papá Noel puede dejarte un trébol bajo el arbolito… o comerse tu porción.";
      if (ef === "truco") d = "¿Truco o trato? Puede tocarte un trébol o un susto.";
      if (ef === "tetera") d = "De tetera en tetera y tiro porque me toca: corrés hasta la " + TETERAS[TETERAS.indexOf(i) + 1] + " y tirás de nuevo.";
      var e2 = ef === "chacal" || ef === "hist" || ef === "tetera" || ef === "reto" ? "" : ef === "caipi" ? "Todos los demás retroceden 2." : efTexto(ef);
      msg.innerHTML = q.ic + " <b>" + i + " · " + q.t + "</b>: " + d + (e2 ? " " + e2 : "") + (q.malo ? " <i>(un trébol te salva)</i>" : "");
    });
    dm.addEventListener("pointerdown", function (e) { if (e.button > 0 || !libre()) return; try { dm.setPointerCapture(e.pointerId); } catch (x) {} revolear(e); });
    dm.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && libre()) { e.preventDefault(); tirar(); } });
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
    ".oc3 .nj { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; max-width: 340px; margin-left: auto; margin-right: auto; }",
    ".oc3 .nj button { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 2px 7px; border-radius: 14px; min-width: 0; }",
    ".oc3 .nj button b { font-size: 22px; line-height: 1; }",
    ".oc3 .nj button span { display: flex; gap: 2px; }",
    ".oc3 .nj button em { font-style: normal; width: 17px; height: 17px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; box-shadow: 0 0 0 1.5px #fffaf0; }",
    ".oc3 .vsc { margin-top: 8px; font-size: 13px; color: var(--gris); }",
    ".oc3 .clm { margin: 10px auto 0; max-width: 340px; font-size: 13px; line-height: 1.4; background: #fff3d6; border-radius: 12px; padding: 8px 10px; text-align: left; }",
    ".oc3 .clm div + div { margin-top: 3px; }",
    ".oc3 .tj .lkg svg { width: 110px; height: 110px; display: block; margin: 4px auto 0; }",
    ".oc3 .tj button.sh { display: block; margin: 10px auto 0; background: linear-gradient(180deg, #d9a640, var(--oro)); color: #1d2e22; }",
    ".oc3 .tj .shx { display: block; margin-top: 4px; font-size: 12px; color: var(--gris); }",
    ".oc3 .ya { display: block; margin: 16px auto 0; font: inherit; font-size: 20px; font-weight: 800; color: var(--papel); background: linear-gradient(180deg, #2f5a40, var(--verde)); border: none; border-radius: 16px; padding: 13px 34px; box-shadow: 0 5px 0 #13251a, 0 8px 18px rgba(31,58,43,.35); cursor: pointer; animation: dmLat3 1.6s ease-in-out infinite; }",
    ".oc3 .seg { display: block; margin: 12px auto 0; font: inherit; font-size: 14px; font-weight: 700; color: var(--verde); background: none; border: 1.5px solid var(--verde); border-radius: 999px; padding: 7px 16px; cursor: pointer; }",
    "@keyframes dmLat3 { 50% { transform: translateY(-2px); box-shadow: 0 7px 0 #13251a, 0 12px 22px rgba(31,58,43,.35); } }",
    ".oc3 .ayu { text-align: left; max-width: 380px; margin: 14px auto 0; font-size: 13.5px; }",
    ".oc3 .ayu summary { cursor: pointer; font-weight: 700; color: var(--verde); text-align: center; }",
    ".oc3 .rg2 { list-style: none; padding: 0; margin: 8px 0 0; text-align: left; }",
    ".oc3 .rg2 li { margin: 6px 0 0; line-height: 1.38; font-size: 13.5px; padding: 0; border: 0; }",
    ".oc3 .rg2 li::before { display: none; }",
    ".oc3 .rg2 li b { display: inline !important; margin: 0 !important; font-size: inherit !important; color: var(--verde) !important; }",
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
    ".oc3 .tsv .tk { pointer-events: none; }",
    ".oc3 .tsv .ca.te .brillo { animation: oc3Br 1.8s ease-in-out infinite; }",
    "@keyframes oc3Br { 50% { opacity: .25; } }",
    ".oc3 .tsv .pu { stroke-dasharray: 12 9; animation: oc3Pu 1s linear infinite; }",
    ".oc3 .tsv .pu.ad { stroke: #e9b949; } .oc3 .tsv .pu.at { stroke: #e0664d; }",
    "@keyframes oc3Pu { to { stroke-dashoffset: -21; } }",
    ".oc3 .msg { font-size: 13.5px; line-height: 1.3; min-height: 2.6em; margin-top: 4px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }",
    ".oc3 .bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; padding: 4px 0 6px; }",
    ".oc3 .bar .b-ayu, .oc3 .bar .b-men { font: inherit; font-size: 13px; font-weight: 700; color: var(--verde); background: #fffaf0; border: 1.5px solid var(--verde); border-radius: 12px; padding: 8px 6px; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }",
    ".oc3 .dm { border: 3px solid var(--verde); border-radius: 18px; background: #fffaf0; padding: 6px; cursor: grab; box-shadow: 0 5px 0 var(--verde); opacity: .45; touch-action: none; }",
    ".oc3 .dm.on { opacity: 1; animation: dmLat3 1.2s ease-in-out infinite; box-shadow: 0 5px 0 var(--verde), 0 0 0 6px rgba(233,185,73,.55); }",
    ".oc3 .dm svg { display: block; pointer-events: none; }",
    ".oc3 .tiro { position: absolute; left: calc(50% - 32px); top: calc(50% - 32px); z-index: 6; pointer-events: none; filter: drop-shadow(0 8px 8px rgba(0,0,0,.45)); animation: tiroRueda .82s cubic-bezier(.2,.8,.3,1); }",
    ".oc3 .tiro.vuela { left: 0; top: 0; animation: none; }",
    ".oc3 .tiro.cae svg { animation: tiroMarca .5s ease-out; }",
    "@keyframes tiroRueda { 0% { transform: translateY(220px) rotate(-460deg) scale(.4); } 70% { transform: translateY(-6px) rotate(14deg) scale(1.12); } 100% { transform: none; } }",
    "@keyframes tiroMarca { 40% { transform: scale(1.35); filter: drop-shadow(0 0 10px #e9b949); } }",
    /* tarjetas sobre el tablero */
    ".oc3 .ocv { position: absolute; inset: 0; z-index: 7; display: none; align-items: center; justify-content: center; background: rgba(20,32,24,.5); border-radius: 16px; }",
    ".oc3 .ocv.on { display: flex; }",
    ".oc3 .tj { width: 88%; max-height: 96%; overflow-y: auto; background: #fffaf0; border-radius: 16px; padding: 12px 14px 14px; text-align: center; box-shadow: 0 10px 28px rgba(0,0,0,.4); animation: pone .3s ease-out; border-top: 8px solid var(--verde); }",
    ".oc3 .tj.su { border-top-color: #8a6bb0; } .oc3 .tj.ma { border-top-color: #c0503a; } .oc3 .tj.te, .oc3 .tj.me, .oc3 .tj.pl, .oc3 .tj.pu { border-top-color: var(--oro); } .oc3 .tj.tr { border-top-color: #6aa55a; } .oc3 .tj.hi { border-top-color: #e9b949; } .oc3 .tj.re { border-top-color: #4a7a8c; }",
    ".oc3 .tj .cs { display: block; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--gris); font-weight: 700; }",
    ".oc3 .tj > i { display: block; font-style: normal; font-size: 34px; line-height: 1.1; margin-top: 4px; }",
    ".oc3 .tj img.ft { width: 96px; height: 96px; border-radius: 18px; object-fit: cover; display: block; margin: 6px auto 0; box-shadow: 0 0 0 4px var(--oro); }",
    ".oc3 .tj h4 { font-family: Georgia, serif; font-size: 19px; color: var(--verde); margin: 4px 0 0; }",
    ".oc3 .tj p { font-size: 14px; line-height: 1.35; margin: 6px 0 0; }",
    ".oc3 .tj .carta { display: block; margin-top: 6px; font-size: 12px; color: var(--oro); font-weight: 700; }",
    ".oc3 .tj > b { display: block; margin-top: 8px; font-size: 15px; color: #8a5a12; }",
    ".oc3 .tj button.ok, .oc3 .tj button.ok2 { margin-top: 10px; font: inherit; font-weight: 700; font-size: 15px; border: none; border-radius: 10px; background: var(--verde); color: var(--papel); padding: 8px 22px; cursor: pointer; }",
    ".oc3 .tj button.ok2 { background: transparent; color: var(--verde); box-shadow: inset 0 0 0 1.5px var(--verde); }",
    ".oc3 .tj .bt2 { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }",
    ".oc3 .tj .ops { display: grid; gap: 6px; margin-top: 10px; }",
    ".oc3 .tj .op { font: inherit; font-size: 14.5px; font-weight: 600; padding: 9px 10px; border-radius: 10px; border: 1.5px solid var(--linea); background: #fff; color: var(--tinta); cursor: pointer; }",
    ".oc3 .tj .op.bien { background: #cfe5c6; border-color: #5d9a4f; }",
    ".oc3 .tj .op.mal { background: #f3c9bb; border-color: #c0503a; }",
    ".oc3 .tj .res2 { display: block; margin-top: 10px; font-size: 12.5px; color: var(--gris); }",
    ".oc3 .tj .rg2 li { font-size: 13px; }"
  ].join("\n");
  document.head.appendChild(css);
  JUEGOS.extra.oca = oca;
})();
