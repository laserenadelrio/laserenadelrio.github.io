/* Temporada (1/12/2026, pedido de Marcos): cosas de la carta que aparecen solas según el clima y la fecha.
   CLIMA EN VIVO (Open-Meteo, sin clave; se consulta al entrar y cada 15 minutos mientras la carta está abierta):
     · Cartelito en el encabezado: temperatura ahora, cómo está el cielo y el pronóstico del día (mínima, máxima y chance de lluvia).
     · DÍA DE LLUVIA (solo si está lloviendo en este momento): tarjeta "Llueve en La Serena" con las promos del protocolo de lluvia
       y el cartón Sudestada para socios (link al Club), y gotas suaves en el encabezado.
     · DÍA DE SOL Y CALORCITO (día despejado con máxima de 30 °C o más; protocolo de calor desde 30 °C, Marcos 6/12, y sol en este momento): sol con rayos que giran detrás
       del logo y tarjeta "Sol y calorcito en la cabaña" (protocolo de calor: jarra de agua fresca de cortesía, limonada; socios:
       la limonada de cortesía al llegar).
   NAVIDAD (1/12 al 6/1): gorrito en el logo, Papá Noel que come (se toca y muerde; cada tres bocados cambia de comida: pizza,
     hamburguesa, empanada, medialuna y té) y arbolito con luces (se toca y nieva). Nieve suave si no llueve ni hace calor.
   Para probar: ?clima=lluvia | sol | nublado (o ?lluvia=1 / ?lluvia=0) y ?navidad=1 | 0. Se puede forzar la lluvia con
   var LLUEVE = true; en datos/eventos.js.
   Precios (CLAUDE.md): submarino + pastelito $9.000 (28/12); pizza + dos copas de vino $35.000. */
(function () {
  var qs = new URLSearchParams(location.search);
  var header = document.querySelector("header");
  if (!header) return;
  var logo = header.querySelector("svg");
  var reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var css = document.createElement("style");
  css.textContent = [
    "header{position:relative;overflow:hidden;overflow:clip}", /* clip: no rompe la barra de búsqueda fija (sticky) de Nuestra Carta, que ahora va adentro del encabezado */
    "header>*{position:relative;z-index:2}",
    ".fx{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}",
    ".fx i.gota{position:absolute;top:-20px;width:1.5px;height:16px;border-radius:1px;background:linear-gradient(rgba(214,232,246,0),rgba(214,232,246,.55));transform:rotate(10deg);animation:gota linear infinite}",
    "@keyframes gota{to{transform:translate(-30px,330px) rotate(10deg)}}",
    ".fx i.copo{position:absolute;top:-10px;border-radius:50%;background:#fff;opacity:.55;animation:copo linear infinite}",
    "@keyframes copo{0%{transform:translate(0,0)}50%{transform:translate(12px,170px)}100%{transform:translate(-6px,340px)}}",
    /* sol detrás del logo */
    ".fx .sol{position:absolute;left:50%;top:-70px;width:260px;height:260px;margin-left:-130px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,120,.55) 0,rgba(255,196,90,.18) 38%,rgba(255,196,90,0) 68%);animation:latido 4s ease-in-out infinite}",
    ".fx .rayos{position:absolute;left:50%;top:-70px;width:260px;height:260px;margin-left:-130px;background:repeating-conic-gradient(rgba(255,220,140,.16) 0 7deg,rgba(255,220,140,0) 7deg 22deg);border-radius:50%;-webkit-mask:radial-gradient(circle,transparent 0 22%,#000 23% 60%,transparent 70%);mask:radial-gradient(circle,transparent 0 22%,#000 23% 60%,transparent 70%);animation:gira 40s linear infinite}",
    "@keyframes gira{to{transform:rotate(360deg)}}",
    "@keyframes latido{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}",
    /* cartelito del clima */
    "header .clima{display:inline-flex;align-items:center;gap:8px;margin:10px auto 0;padding:5px 12px 5px 8px;border-radius:999px;background:rgba(246,240,228,.1);border:1px solid rgba(246,240,228,.22);font-size:12.5px;color:#efe6d2;line-height:1.25;text-align:left;max-width:94%}",
    "header .clima .ic{font-size:22px;line-height:1}",
    "header .clima b{font-size:15px;color:#fff;font-weight:700}",
    "header .clima small{display:block;color:#cdbf9f;font-size:11.5px}",
    /* tarjetas de clima (lluvia y sol) */
    ".tclima{margin:14px 14px 4px;border-radius:16px;color:#f6f0e4;padding:16px 16px 14px;position:relative;overflow:hidden;box-shadow:0 4px 14px rgba(31,58,43,.18)}",
    ".tclima.lluvia{background:linear-gradient(160deg,#2b4a5a,#1f3a2b)}",
    ".tclima.sol{background:linear-gradient(160deg,#c8892a,#a8502a 70%,#7d3b20)}",
    ".tclima .nube{position:absolute;right:12px;top:10px;width:64px;height:54px;opacity:.95}",
    ".tclima .nube i{position:absolute;width:2px;height:9px;border-radius:2px;background:#bfe0f5;top:30px;animation:gotita 1s linear infinite}",
    "@keyframes gotita{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(20px);opacity:0}}",
    ".tclima .solcito{position:absolute;right:8px;top:6px;width:66px;height:66px;animation:gira 18s linear infinite}",
    ".tclima .k{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#f3d27a;font-weight:600}",
    ".tclima.sol .k{color:#fff3cf}",
    ".tclima h3{font-family:Georgia,serif;font-weight:400;font-size:24px;margin:4px 0 2px;padding-right:66px}",
    ".tclima .b{font-family:Georgia,serif;font-style:italic;color:#e6d6b0;font-size:14.5px;margin-bottom:12px;padding-right:70px}",
    ".tclima.sol .b{color:#fff0d6}",
    ".tclima .pr{display:flex;align-items:center;gap:12px;background:rgba(246,240,228,.1);border:1px solid rgba(246,240,228,.2);border-radius:12px;padding:8px;margin-top:8px}",
    ".tclima .pr img,.tclima .pr .sf{width:58px;height:58px;border-radius:9px;object-fit:cover;flex:none;background:rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;font-size:30px}",
    ".tclima .pr div{flex:1;min-width:0}",
    ".tclima .pr b{display:block;font-size:15px;line-height:1.25}",
    ".tclima .pr small{display:block;color:#e8dcc2;font-size:12.5px;margin-top:2px}",
    ".tclima .pr .p{font-family:Georgia,serif;font-size:19px;color:#f3d27a;flex:none;width:auto}",
    ".tclima.sol .pr .p{color:#fff3cf}",
    ".tclima a.soc{display:flex;gap:10px;align-items:center;margin-top:10px;padding:10px 12px;border-radius:12px;background:#f6f0e4;color:#1f3a2b;text-decoration:none;font-size:13.5px;line-height:1.35}",
    ".tclima a.soc svg{width:26px;height:26px;flex:none;color:#b8862b}",
    ".tclima a.soc u{text-decoration:none;font-weight:700;color:#a8502a;white-space:nowrap}",
    /* navidad */
    ".nav-sn,.nav-ar{position:absolute;z-index:3;cursor:pointer;-webkit-tap-highlight-color:transparent;background:none;border:0;padding:0}",
    ".nav-sn{left:6px;top:8px;width:74px;height:74px}",
    ".nav-ar{right:10px;top:10px;width:50px;height:68px}",
    ".nav-sn svg,.nav-ar svg{width:100%;height:100%;display:block;overflow:visible}",
    ".nav-sn .pz{transform-origin:66px 58px;animation:comer 3.2s ease-in-out infinite}",
    "@keyframes comer{0%,55%,100%{transform:translate(0,0) rotate(0)}68%,80%{transform:translate(-7px,-3px) rotate(-8deg)}}",
    ".nav-sn .boca{transform-origin:40px 57px;animation:masticar 3.2s ease-in-out infinite}",
    "@keyframes masticar{0%,70%,100%{transform:scaleY(.35)}76%{transform:scaleY(1)}82%{transform:scaleY(.3)}88%{transform:scaleY(.9)}94%{transform:scaleY(.35)}}",
    ".nav-sn.mordio .cara{animation:salto .35s ease-out}",
    "@keyframes salto{40%{transform:translateY(-3px)}}",
    ".nav-sn .com{animation:aparece .45s ease-out}",
    "@keyframes aparece{from{opacity:0;transform:translate(8px,6px) scale(.6)}to{opacity:1;transform:none}}",
    ".nav-sn .vapor path{animation:vapor 2s ease-in-out infinite;opacity:.0}",
    "@keyframes vapor{0%{opacity:0;transform:translateY(2px)}40%{opacity:.8}100%{opacity:0;transform:translateY(-6px)}}",
    ".nav-ar .lz{animation:titila 1.6s ease-in-out infinite}",
    "@keyframes titila{0%,100%{opacity:1}50%{opacity:.25}}",
    ".nav-ar.giro .est{transform-origin:25px 7px;animation:est .8s ease-out}",
    "@keyframes est{to{transform:rotate(360deg) scale(1.15)}}",
    ".nav-gl{position:absolute;z-index:4;left:70px;top:14px;max-width:160px;background:#f6f0e4;color:#1f3a2b;font-size:12px;line-height:1.3;font-weight:600;padding:6px 9px;border-radius:10px 10px 10px 2px;box-shadow:0 2px 8px rgba(0,0,0,.25);opacity:0;transform:translateY(4px);transition:opacity .25s,transform .25s;pointer-events:none;text-align:left}",
    ".nav-gl.on{opacity:1;transform:none}",
    ".nav-gl.der{left:auto;right:58px;border-radius:10px 10px 2px 10px}",
    "header .fiestas{font-family:Georgia,serif;font-size:13px;color:#e5c27a;margin-top:6px;letter-spacing:.04em}",
    /* Caipi-Rudolph tirando del trineo con comida (2/12, Marcos): cruza el pie del encabezado */
    "header.conTrineo{padding-bottom:72px}",
    "header.conTrineo::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:16px;z-index:1;background:radial-gradient(ellipse at 20% 100%,rgba(246,240,228,.22) 0 40%,transparent 41%),radial-gradient(ellipse at 65% 100%,rgba(246,240,228,.18) 0 45%,transparent 46%),linear-gradient(transparent,rgba(246,240,228,.12))}",
    ".nav-tr{position:absolute;z-index:3;left:0;bottom:8px;width:150px;height:50px;cursor:pointer;-webkit-tap-highlight-color:transparent;background:none;border:0;padding:0;animation:trineo 13s linear infinite;animation-delay:-2s}",
    ".nav-tr svg{width:100%;height:100%;display:block;overflow:visible}",
    "@keyframes trineo{0%{transform:translateX(-160px)}80%,100%{transform:translateX(calc(min(100vw,640px) + 10px))}}",
    ".nav-tr.para,.nav-tr.para .sube,.nav-tr.para .pata{animation-play-state:paused}",
    ".nav-tr .sube{animation:bote .32s ease-in-out infinite alternate}",
    "@keyframes bote{to{transform:translateY(-1.6px)}}",
    ".nav-tr .pata{transform-box:fill-box;transform-origin:50% 0;animation:pata .32s ease-in-out infinite alternate}",
    ".nav-tr .pata.b{animation-delay:-.16s}",
    "@keyframes pata{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}",
    ".nav-tr .cola{transform-box:fill-box;transform-origin:100% 100%;animation:cola .25s ease-in-out infinite alternate}",
    "@keyframes cola{from{transform:rotate(-18deg)}to{transform:rotate(14deg)}}",
    ".nav-tr .brillo{animation:brillo 1.1s ease-in-out infinite}",
    "@keyframes brillo{0%,100%{opacity:.15}50%{opacity:.65}}",
    ".nav-tr.ladra .brillo{animation:none;opacity:.9}",
    ".nav-tr.ladra .cab{animation:ladra .3s ease-out 2}",
    "@keyframes ladra{50%{transform:translate(1px,-2px) rotate(-6deg)}}",
    ".nav-tr .cab{transform-box:fill-box;transform-origin:30% 80%}",
    ".nav-tr .bub{position:absolute;bottom:100%;left:70px;margin-bottom:2px;background:#f6f0e4;color:#1f3a2b;font-size:11.5px;line-height:1.25;font-weight:600;padding:5px 8px;border-radius:10px 10px 10px 2px;white-space:normal;width:max-content;max-width:min(210px,calc(100vw - 24px));box-shadow:0 2px 8px rgba(0,0,0,.25);opacity:0;transition:opacity .25s;pointer-events:none}",
    ".nav-tr .bub.on{opacity:1}",
    "@media (prefers-reduced-motion:reduce){.nav-tr{animation:none;left:12px}.nav-tr .pata,.nav-tr .cola,.nav-tr .sube,.nav-tr .brillo{animation:none}}",
    "@media (max-width:360px){.nav-sn{width:62px;height:62px}.nav-ar{width:42px;height:58px}}",
    "@media (prefers-reduced-motion:reduce){.fx,.tclima .nube i{display:none}.tclima .solcito,.nav-sn .pz,.nav-sn .boca,.nav-ar .lz{animation:none}}"
  ].join("\n");
  document.head.appendChild(css);

  function capa() {
    var f = header.querySelector(".fx");
    if (!f) { f = document.createElement("div"); f.className = "fx"; header.insertBefore(f, header.firstChild); }
    return f;
  }
  function azar(a, b) { return a + Math.random() * (b - a); }
  function fotoDe(k) { try { return typeof foto === "function" ? foto(k) : null; } catch (e) { return null; } }
  function img(k, emoji) { var s = fotoDe(k); return s ? '<img alt="" loading="lazy" src="' + s + '">' : '<span class="sf">' + (emoji || "") + '</span>'; }
  var TREBOL = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="8.6" cy="8.6" r="3.9"/><circle cx="15.4" cy="8.6" r="3.9"/><circle cx="8.6" cy="15.4" r="3.9"/><circle cx="15.4" cy="15.4" r="3.9"/><path d="M13.2 13.2c2 2.6 3.6 5.6 4.3 8.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  function linkClub(d) {
    var a = d.querySelector("a.soc"); if (!a) return;
    a.addEventListener("click", function (e) {
      if (typeof irASeccion === "function") { e.preventDefault(); history.replaceState(null, "", "#club"); irASeccion("club"); }
    });
  }

  // ---------- CLIMA ----------
  // Códigos WMO de Open-Meteo.
  function estado(code, dia) {
    if (code === 0) return dia ? ["☀️", "Despejado"] : ["🌙", "Noche despejada"];
    if (code === 1) return dia ? ["🌤️", "Mayormente soleado"] : ["🌙", "Mayormente despejado"];
    if (code === 2) return ["⛅", "Parcialmente nublado"];
    if (code === 3) return ["☁️", "Nublado"];
    if (code === 45 || code === 48) return ["🌫️", "Niebla"];
    if (code >= 51 && code <= 57) return ["🌦️", "Llovizna"];
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ["🌧️", "Lluvia"];
    if (code >= 95) return ["⛈️", "Tormenta"];
    return ["🌡️", "—"];
  }
  var esLluvia = function (c) { return (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || (c >= 95 && c <= 99); };
  var URL_CLIMA = "https://api.open-meteo.com/v1/forecast?latitude=-34.4119&longitude=-58.5875" +
    "&current=temperature_2m,apparent_temperature,is_day,weather_code,precipitation,rain,showers" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=1&timezone=America%2FArgentina%2FBuenos_Aires";
  function simulado(tipo) {
    var base = { current: { temperature_2m: 22, apparent_temperature: 22, is_day: 1, weather_code: 3, precipitation: 0 }, daily: { weather_code: [3], temperature_2m_max: [24], temperature_2m_min: [17], precipitation_probability_max: [20] } };
    if (tipo === "lluvia") { base.current.weather_code = 63; base.current.precipitation = 1.2; base.current.temperature_2m = 19; base.daily.weather_code = [63]; base.daily.precipitation_probability_max = [90]; }
    if (tipo === "sol") { base.current.weather_code = 0; base.current.temperature_2m = 29; base.current.apparent_temperature = 31; base.daily.weather_code = [0]; base.daily.temperature_2m_max = [31]; base.daily.temperature_2m_min = [19]; base.daily.precipitation_probability_max = [0]; }
    return base;
  }
  function pedirClima(cb, forzarRed) {
    var t = qs.get("clima") || (qs.get("lluvia") === "1" ? "lluvia" : qs.get("lluvia") === "0" ? "nublado" : null);
    if (t) return cb(simulado(t));
    if (!forzarRed) {
      try { var c = JSON.parse(sessionStorage.getItem("clima2") || "null"); if (c && Date.now() - c.t < 15 * 60 * 1000) return cb(c.d); } catch (e) {}
    }
    fetch(URL_CLIMA).then(function (r) { return r.json(); }).then(function (d) {
      try { sessionStorage.setItem("clima2", JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
      cb(d);
    }).catch(function () { cb(null); });
  }
  var modoActual = null;
  function aplicarClima(d) {
    if (!d || !d.current) return;
    var cu = d.current, dy = d.daily || {};
    var ll = window.LLUEVE === true || esLluvia(cu.weather_code) || (cu.precipitation || 0) >= 0.1 || (cu.rain || 0) >= 0.1 || (cu.showers || 0) >= 0.1;
    var max = dy.temperature_2m_max && dy.temperature_2m_max[0], min = dy.temperature_2m_min && dy.temperature_2m_min[0];
    var prob = dy.precipitation_probability_max && dy.precipitation_probability_max[0];
    var sol = !ll && cu.is_day && cu.weather_code <= 1 && (dy.weather_code ? dy.weather_code[0] <= 2 : true) && max >= 30;
    // cartelito
    var e = estado(cu.weather_code, cu.is_day);
    var c = header.querySelector(".clima");
    if (!c) {
      c = document.createElement("div"); c.className = "clima";
      var ref = header.querySelector(".fiestas") || header.querySelector(".lema");
      ref.insertAdjacentElement("afterend", c);
    }
    c.innerHTML = '<span class="ic" aria-hidden="true">' + e[0] + '</span><span><b>' + Math.round(cu.temperature_2m) + '°</b> ' + e[1] + ' en Tigre' +
      '<small>Hoy ' + (min != null ? Math.round(min) + '° a ' + Math.round(max) + '°' : '') + (prob != null ? ' · ' + prob + ' % de lluvia' : '') + '</small></span>';
    c.setAttribute("aria-label", "Clima ahora en Tigre: " + Math.round(cu.temperature_2m) + " grados, " + e[1]);
    // modo
    var modo = ll ? "lluvia" : sol ? "sol" : "normal";
    // El clima de hoy queda a mano para los juegos (El Juego de la Tetera cambia si llueve o hay sol de verdad).
    window.CLIMA = { modo: modo, temp: Math.round(cu.temperature_2m), cielo: e[1] };
    if (modo === modoActual) return;
    modoActual = modo;
    var vieja = document.getElementById("tclima"); if (vieja) vieja.remove();
    var f = capa(); f.querySelectorAll(".gota,.sol,.rayos").forEach(function (x) { x.remove(); });
    if (modo === "lluvia") mostrarLluvia();
    if (modo === "sol") mostrarSol();
    if (esNavidad && modo === "normal" && !f.querySelector(".copo")) copos(16, false);
    if (modo !== "normal") f.querySelectorAll(".copo").forEach(function (x) { if (x.style.animationIterationCount !== "1") x.remove(); });
  }
  function tarjeta(clase, html) {
    // 5/12 (Marcos): la tarjeta va adentro de Nuestra Carta (arriba de "Ahora conviene"), así la portada no cambia de tamaño.
    var ref = document.getElementById("ahoraCont"), cont = ref ? ref.parentNode : (document.getElementById("avisos") || document.getElementById("carta"));
    if (!cont) return null;
    var d = document.createElement("section");
    d.className = "tclima " + clase + " noBusca"; d.id = "tclima"; d.innerHTML = html;
    cont.insertBefore(d, ref || cont.firstChild); linkClub(d); return d;
  }
  function mostrarLluvia() {
    var hora = new Date().getHours();
    var merienda = '<div class="pr">' + img("SUBMARINO", "☕") + '<div><b>Submarino + pastelito casero</b><small>De membrillo o batata · para el desayuno y la merienda</small></div><span class="p">9.000</span></div>';
    var noche = '<div class="pr">' + img("PIZZA MUZZARELLA", "🍕") + '<div><b>Pizza + dos copas de vino</b><small>Muzzarella, napolitana, fugazzeta o caprese · a la noche</small></div><span class="p">35.000</span></div>';
    var gotas = '';
    for (var i = 0; i < 6; i++) gotas += '<i style="left:' + (14 + i * 7) + 'px;animation-delay:' + (i * 0.17).toFixed(2) + 's"></i>';
    tarjeta("lluvia", '<div class="nube" aria-hidden="true"><svg viewBox="0 0 64 34" width="64" height="34"><path d="M16 32h34a12 12 0 0 0 0-24 16 16 0 0 0-30-2A13 13 0 0 0 16 32z" fill="#dfe9ef"/></svg>' + gotas + '</div>' +
      '<div class="k">☔ Hoy llueve en Tigre</div><h3>Llueve en La Serena</h3>' +
      '<div class="b">Afuera llueve y desde la cabaña se disfruta.</div>' +
      (hora >= 18 || hora < 4 ? noche + merienda : merienda + noche) +
      '<a class="soc" href="#club">' + TREBOL + '<span><b>¿Sos socio del Club?</b> Traé tu cartón Sudestada: sello y pastelito de cortesía por visita (con consumo). <u>Ver el Club →</u></span></a>');
    if (!reducido) {
      var f = capa();
      for (var j = 0; j < 34; j++) {
        var g = document.createElement("i"); g.className = "gota";
        g.style.left = azar(-5, 105) + "%"; g.style.animationDuration = azar(0.7, 1.2).toFixed(2) + "s"; g.style.animationDelay = (-azar(0, 1.2)).toFixed(2) + "s";
        f.appendChild(g);
      }
    }
  }
  var SOLCITO = '<svg class="solcito" viewBox="0 0 66 66" aria-hidden="true"><g stroke="#fff3cf" stroke-width="3" stroke-linecap="round">' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path transform="rotate(' + a + ' 33 33)" d="M33 4 V12"/>'; }).join("") + '</g><circle cx="33" cy="33" r="14" fill="#ffd56b"/></svg>';
  function mostrarSol() {
    tarjeta("sol", SOLCITO + '<div class="k">☀️ Sol y calorcito en Tigre</div><h3>Día de deck y río</h3>' +
      '<div class="b">Afuera hace calor; en el deck corre el aire del río.</div>' +
      '<div class="pr">' + img("JARRA DE LIMONADA", "🍋") + '<div><b>Jarra de limonada</b><small>La más pedida de la casa, bien fría</small></div><span class="p">' + precioDe("JARRA DE LIMONADA") + '</span></div>' +
      '<div class="pr"><span class="sf">💧</span><div><b>Agua fresca de cortesía</b><small>Una jarra en cada mesa, los días de calor</small></div></div>' +
      '<a class="soc" href="#club">' + TREBOL + '<span><b>¿Sos socio del Club?</b> Los días de calor tu limonada de cortesía te la damos apenas llegás. <u>Ver el Club →</u></span></a>');
    if (!reducido) { var f = capa(); f.insertAdjacentHTML("afterbegin", '<div class="sol"></div><div class="rayos"></div>'); }
  }
  function precioDe(k) {
    try { var x = P[norm(k)]; if (x && x.p.precio) return Number(x.p.precio).toLocaleString("es-AR"); } catch (e) {}
    return "";
  }

  // ---------- NAVIDAD ----------
  var hoy = new Date(), mes = hoy.getMonth() + 1, dia = hoy.getDate();
  var esNavidad = qs.get("navidad") === "1" || (qs.get("navidad") !== "0" && (mes === 12 || (mes === 1 && dia <= 6)));
  var GORRO = '<g class="gorro" transform="translate(32 7) rotate(16)"><path d="M-11 -2 Q-6 -21 12 -21 Q17 -13 9 -2 Z" fill="#c0392b"/><path d="M12 -21 Q19 -19 19 -12" fill="none" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/><rect x="-13" y="-4.5" width="26" height="6.5" rx="3.2" fill="#fbf7ee"/><circle cx="19" cy="-11" r="3.6" fill="#fbf7ee"/></g>';
  function gorrito(svg) { if (!svg || svg.querySelector(".gorro")) return; svg.style.overflow = "visible"; svg.insertAdjacentHTML("beforeend", GORRO); }
  var FONDO = "#23402e"; // el verde del encabezado: los mordiscones se "pintan" de este color
  // Comidas de Papá Noel: dibujo, mordiscones (uno por toque, tres por comida), frases y aviso al cambiar.
  var COMIDAS = [
    { n: "pizza", ver: "¡Una porción de pizza! 🍕",
      svg: '<path d="M47 57 L77 47 Q80 56 76 66 Z" fill="#f2c14e"/><path d="M77 47 Q80.5 56 76 66" stroke="#b8642a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="66" cy="54" r="2.4" fill="#c0392b"/><circle cx="71" cy="60" r="2.2" fill="#c0392b"/><circle cx="59" cy="58" r="1.8" fill="#c0392b"/>',
      m: [[53.5, 54.8], [60, 52.6], [66.5, 50.4]],
      f: ["¡Jo, jo, jo! ¡Qué rica la pizza de La Serena!", "Muzza al horno de barro: esto en el Polo Norte no lo hay", "¡Una porción más y vuelvo al trineo!"] },
    { n: "hamburguesa", ver: "¡Ahora una hamburguesa! 🍔",
      svg: '<path d="M52 54 Q52 42 64 42 Q76 42 76 54 Z" fill="#d9934a"/><g fill="#fbf2dc"><ellipse cx="59" cy="46.5" rx="1.1" ry=".7"/><ellipse cx="64" cy="45" rx="1.1" ry=".7"/><ellipse cx="69" cy="47" rx="1.1" ry=".7"/></g>' +
        '<path d="M51 54 q2.2 2.6 4.4 0 q2.2 2.6 4.4 0 q2.2 2.6 4.4 0 q2.2 2.6 4.4 0 q2.2 2.6 4.4 0 q2.2 2.6 4.4 0 v2 H51 Z" fill="#6fb24c"/><path d="M52 56.5 H76 L73 60 L69 57.5 L64 60 L59 57.5 L55 60 Z" fill="#f2c14e"/>' +
        '<rect x="52" y="57.5" width="24" height="5" rx="2.4" fill="#6b3a22"/><rect x="52" y="62.5" width="24" height="5" rx="2.4" fill="#d9934a"/>',
      m: [[50.5, 46], [50.5, 55.5], [51, 64]],
      f: ["¡Pan de papa! Los renos no saben lo que se pierden", "¿Simple o doble? ¡Doble, que es Navidad!", "Esto no lo cocinan los duendes, jo, jo"] },
    { n: "empanada", ver: "¡Una empanada de carne! 🥟",
      svg: '<path d="M49 62 Q50 44 64 44 Q78 44 79 62 Z" fill="#e3a24f"/><path d="M49 62 Q50 44 64 44 Q78 44 79 62" fill="none" stroke="#c98536" stroke-width="3" stroke-dasharray="2.2 1.6" stroke-linecap="round"/><path d="M49 62 H79" stroke="#c98536" stroke-width="1.4"/><path d="M57 54 q3 -2 6 0 M64 52 q3 -2 6 0" stroke="#f3c67e" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
      m: [[49.5, 58], [52.5, 50.5], [58.5, 45]],
      f: ["¡De carne a cuchillo, como manda la tradición!", "¡Ojo que quema! Jo, jo… ¡ay!", "Este repulgue no lo hace ni Mamá Noel"] },
    { n: "medialuna", ver: "¡Medialunas para el mate! 🥐",
      svg: '<path d="M46 64 A19 19 0 0 1 82 56 A34 34 0 0 0 46 64 Z" fill="#d68a3a"/><path d="M54 51 q2 3 .4 6.5 M61 47 q2 3.5 .6 7.5 M69 47 q1.6 3.5 -.4 7.5 M76 50 q1 3 -.8 5.5" stroke="#a8602a" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
      m: [[47, 62], [49.5, 54.5], [55.5, 48]],
      f: ["Medialuna de manteca: así cualquiera reparte regalos", "Total la dieta empieza el 26, jo, jo", "¿Me alcanzan otra? Son para los renos…"] },
    { n: "té", ver: "Y un tecito para bajar todo ☕", te: true,
      svg: '<g class="vapor" stroke="#e8e0cf" stroke-width="1.4" fill="none" stroke-linecap="round"><path d="M60 46 q-2 -3 0 -6 q2 -3 0 -6"/><path style="animation-delay:.7s" d="M66 46 q-2 -3 0 -6 q2 -3 0 -6"/></g>' +
        '<rect x="56.5" y="48" width="15" height="19" rx="2.5" fill="rgba(255,255,255,.22)" stroke="#e8e0cf" stroke-width="1.4"/><rect x="58" y="51" width="12" height="14.5" rx="1.5" fill="#b5651d"/>' +
        '<path d="M71.5 52 q6 0 6 5 q0 5 -6 5" fill="none" stroke="#e8e0cf" stroke-width="2"/><path d="M63 48 V43" stroke="#e8e0cf" stroke-width=".8"/><rect x="61" y="39" width="5" height="4.5" rx=".8" fill="#e5c27a"/>',
      m: [], f: ["Un tecito para bajar todo, jo, jo, jo", "Con este calor… ¿no había limonada?", "¡Ahhh! Ahora sí: a repartir regalos"] }
  ];
  function sorbo(n) { return '<rect x="58" y="51" width="12" height="' + (4.8 * n).toFixed(1) + '" fill="#536a5c"/>'; }
  var SANTA = '<svg viewBox="0 0 90 90" aria-hidden="true">' +
    '<path d="M14 90 Q16 68 40 66 Q64 68 66 90 Z" fill="#c0392b"/><path d="M38 70 V90" stroke="#fbf7ee" stroke-width="5"/>' +
    '<g class="cara"><circle cx="40" cy="45" r="14" fill="#f6d3b8"/>' +
    '<path d="M24 46 Q25 73 40 77 Q55 73 56 46 Q50 57 40 57 Q30 57 24 46 Z" fill="#fbf7ee"/>' +
    '<ellipse class="boca" cx="40" cy="57" rx="3.4" ry="2.6" fill="#5a1f1a"/>' +
    '<path d="M31 53 Q36 50 40 53 Q44 50 49 53 Q44 56 40 54 Q36 56 31 53 Z" fill="#fbf7ee"/>' +
    '<circle cx="34.5" cy="48" r="2.6" fill="#f2a5a0" opacity=".7"/><circle cx="45.5" cy="48" r="2.6" fill="#f2a5a0" opacity=".7"/>' +
    '<path d="M33.5 43 q2 -2 4 0 M42.5 43 q2 -2 4 0" fill="none" stroke="#2a2520" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M26 37 Q32 13 54 17 Q68 22 69 36 Q62 28 53 30 Z" fill="#c0392b"/><circle cx="69" cy="37" r="4.2" fill="#fbf7ee"/>' +
    '<rect x="24" y="32" width="33" height="8" rx="4" fill="#fbf7ee"/></g>' +
    '<g class="pz"><path d="M58 76 Q60 66 66 62" stroke="#c0392b" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<g class="com" mask="url(#nav-mm)"></g><g class="sorbos"></g><circle cx="66" cy="62" r="4" fill="#f6d3b8"/></g>' +
    '<defs><mask id="nav-mm" maskUnits="userSpaceOnUse" x="0" y="0" width="90" height="90"><rect width="90" height="90" fill="#fff"/><g class="mordidas"></g></mask></defs></svg>';
  var ARBOL = '<svg viewBox="0 0 50 68" aria-hidden="true"><rect x="21" y="56" width="8" height="10" rx="1.5" fill="#7a4a26"/>' +
    '<path d="M25 8 L44 58 H6 Z" fill="#2f6b45"/><path d="M25 8 L40 44 H10 Z" fill="#3a7d52"/><path d="M25 8 L35 30 H15 Z" fill="#47905f"/>' +
    '<g><circle class="lz" cx="20" cy="30" r="2.2" fill="#f3d27a"/><circle class="lz" style="animation-delay:.4s" cx="30" cy="38" r="2.2" fill="#e8655a"/>' +
    '<circle class="lz" style="animation-delay:.8s" cx="16" cy="48" r="2.2" fill="#8fd0f0"/><circle class="lz" style="animation-delay:1.2s" cx="33" cy="52" r="2.2" fill="#f3d27a"/>' +
    '<circle class="lz" style="animation-delay:.6s" cx="25" cy="44" r="2.2" fill="#fbf7ee"/><circle class="lz" style="animation-delay:1s" cx="24" cy="22" r="2" fill="#e8655a"/></g>' +
    '<path class="est" d="M25 1 L26.9 5.2 L31.4 5.6 L28 8.6 L29 13 L25 10.7 L21 13 L22 8.6 L18.6 5.6 L23.1 5.2 Z" fill="#e5c27a"/></svg>';
  // Caipi (la Jack Russell de Marcos, pelo corto y cola cortita) de Rudolph: nariz roja, astas y el trineo cargado de comida de La Serena.
  var TRINEO = '<svg viewBox="0 0 170 56" aria-hidden="true"><g class="sube">' +
    // trineo
    '<path d="M3 47 H62 Q71 47 71 38" fill="none" stroke="#e5c27a" stroke-width="2.6" stroke-linecap="round"/><path d="M18 40 V47 M52 40 V47" stroke="#e5c27a" stroke-width="2"/>' +
    '<path d="M14 9 L25 26 H6 Z" fill="#f2c14e"/><path d="M14 9 L25 26" stroke="#b8642a" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="19" r="1.8" fill="#c0392b"/><circle cx="18" cy="23" r="1.7" fill="#c0392b"/><circle cx="11" cy="23.5" r="1.5" fill="#c0392b"/>' +
    '<path d="M27 21 Q27 13 34.5 13 Q42 13 42 21 Z" fill="#d9934a"/><rect x="26.5" y="21" width="16" height="2.2" fill="#6fb24c"/><rect x="27" y="23" width="15" height="3.2" rx="1.4" fill="#6b3a22"/>' +
    '<path d="M44 26 Q45 16 52 16 Q59 16 60 26 Z" fill="#e3a24f"/><path d="M44 26 Q45 16 52 16 Q59 16 60 26" fill="none" stroke="#c98536" stroke-width="1.8" stroke-dasharray="1.6 1.2"/>' +
    '<rect x="33" y="5" width="9" height="8" rx="1" fill="#2f6b45"/><path d="M37.5 5 V13 M33 9 H42" stroke="#e5c27a" stroke-width="1.4"/>' +
    '<path d="M6 26 H62 Q67 26 65 33 L61 40 H14 Q6 40 6 26 Z" fill="#c0392b" stroke="#7d1f17" stroke-width="1.2"/><path d="M8 30.5 H63" stroke="#e5c27a" stroke-width="1.4"/>' +
    // arnés
    '<path d="M64 31 L121 30" stroke="#e5c27a" stroke-width="1.3"/>' +
    // Caipi
    '<path class="cola" d="M119 25 L115 17" stroke="#fbf7ee" stroke-width="4" stroke-linecap="round"/>' +
    '<rect class="pata" x="121" y="33" width="3.8" height="13" rx="1.8" fill="#efe6d2"/><rect class="pata b" x="141" y="33" width="3.8" height="13" rx="1.8" fill="#efe6d2"/>' +
    '<ellipse cx="133" cy="29" rx="16" ry="8.5" fill="#fbf7ee" stroke="#d8ccb6" stroke-width=".8"/><ellipse cx="125" cy="26" rx="6" ry="4.6" fill="#b8743a"/>' +
    '<rect class="pata b" x="125.5" y="33" width="3.8" height="13" rx="1.8" fill="#fbf7ee"/><rect class="pata" x="145.5" y="33" width="3.8" height="13" rx="1.8" fill="#fbf7ee"/>' +
    '<path d="M145 21 q3 6 -.5 11" stroke="#c0392b" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="146.5" cy="29" r="2" fill="#e5c27a"/>' +
    '<g class="cab"><path d="M149 11 L146 3.5 M147.5 6.5 L143.8 5.6 M155 11 L157.5 3.5 M156.6 6.5 L160.4 5.6" stroke="#7a4a26" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="153" cy="18" r="8.5" fill="#fbf7ee"/><ellipse cx="151" cy="15.5" rx="6.3" ry="5.8" fill="#b8743a"/>' +
    '<path d="M145 11.5 L151.5 9.5 L150.5 17 Z" fill="#8a5226"/><ellipse cx="161" cy="21" rx="6.3" ry="4" fill="#fbf7ee"/>' +
    '<circle cx="155.5" cy="16" r="1.4" fill="#2a2520"/><path d="M160 24.2 q2.5 1.2 5 0" stroke="#5a1f1a" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
    '<circle class="brillo" cx="167" cy="20" r="6.5" fill="#ff5a4a"/><circle cx="167" cy="20" r="3" fill="#e0322b"/><circle cx="166" cy="19" r=".9" fill="#ffd2cc"/></g>' +
    '</g></svg>';
  var FRASES_CAIPI = ["¡Guau! Llevo el pedido de Papá Noel 🍕", "Soy Caipi, la Jefa. Hoy hago de Rudolph 🔴", "Pizza, hamburguesa y empanada: ¡a domicilio al Polo Norte! 🎁", "¡Guau, guau! Pet friendly hasta en el trineo 🐾"];
  var FRASES_ARBOL = ["¡Felices fiestas! 🎄", "En la cabaña ya armamos el arbolito ✨", "¡Que nieve en Tigre, aunque sea acá!"];
  function globo(txt, der) {
    var g = header.querySelector(".nav-gl");
    if (!g) { g = document.createElement("div"); g.className = "nav-gl"; header.appendChild(g); }
    g.textContent = txt; g.classList.toggle("der", !!der);
    g.classList.add("on"); clearTimeout(g._t); g._t = setTimeout(function () { g.classList.remove("on"); }, 2600);
  }
  function copos(n, rapido) {
    if (reducido) return;
    var f = capa();
    for (var i = 0; i < n; i++) {
      var c = document.createElement("i"); c.className = "copo"; var s = azar(2, 4.5);
      c.style.width = c.style.height = s.toFixed(1) + "px"; c.style.left = azar(0, 100) + "%";
      c.style.animationDuration = (rapido ? azar(2.5, 4) : azar(7, 13)).toFixed(1) + "s";
      c.style.animationDelay = (rapido ? azar(0, .5) : -azar(0, 12)).toFixed(1) + "s";
      if (rapido) { c.style.animationIterationCount = "1"; c.addEventListener("animationend", function () { this.remove(); }); }
      f.appendChild(c);
    }
  }
  function navidad() {
    gorrito(logo);
    gorrito(document.querySelector("#bienvenida svg"));
    var lema = header.querySelector(".lema");
    if (lema && !header.querySelector(".fiestas")) lema.insertAdjacentHTML("afterend", '<div class="fiestas">✨ Felices fiestas desde la cabaña ✨</div>');
    var sn = document.createElement("button"); sn.type = "button"; sn.className = "nav-sn"; sn.setAttribute("aria-label", "Papá Noel comiendo"); sn.innerHTML = SANTA;
    var ar = document.createElement("button"); ar.type = "button"; ar.className = "nav-ar"; ar.setAttribute("aria-label", "Arbolito de Navidad"); ar.innerHTML = ARBOL;
    header.appendChild(sn); header.appendChild(ar);
    header.classList.add("conArbol", "conTrineo");
    var tr = document.createElement("button"); tr.type = "button"; tr.className = "nav-tr"; tr.setAttribute("aria-label", "Caipi, la perrita de la casa, tirando del trineo");
    tr.innerHTML = TRINEO + '<span class="bub"></span>'; header.appendChild(tr);
    var fraseC = 0;
    tr.addEventListener("click", function () {
      // 5/12 (Marcos): el trineo se frena mientras Caipi habla y el globito se acomoda para que entre entero en la pantalla.
      var b = tr.querySelector(".bub"); b.textContent = FRASES_CAIPI[fraseC++ % FRASES_CAIPI.length];
      tr.classList.add("para"); b.style.left = "70px";
      var rb = b.getBoundingClientRect(), ancho = Math.min(window.innerWidth, 640);
      if (rb.right > ancho - 8) b.style.left = (70 - (rb.right - ancho + 8)) + "px";
      rb = b.getBoundingClientRect(); if (rb.left < 8) b.style.left = (parseFloat(b.style.left) + 8 - rb.left) + "px";
      b.classList.add("on"); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove("on"); tr.classList.remove("para"); }, 3800);
      tr.classList.remove("ladra"); void tr.offsetWidth; tr.classList.add("ladra");
    });
    var ci = 0, bocados = 0, fraseA = 0;
    function servir(i) {
      var c = COMIDAS[i], g = sn.querySelector(".com");
      g.innerHTML = c.svg; sn.querySelector(".mordidas").innerHTML = ""; sn.querySelector(".sorbos").innerHTML = "";
      g.style.animation = "none"; void g.getBoundingClientRect(); g.style.animation = "";
    }
    servir(0);
    // 2/12, tarde (Marcos): Papá Noel avanza solo (un bocado cada unos segundos y, al terminar, pide otra comida);
    // si lo tocás, avanza al toque y dice su frase. Solo, habla únicamente cuando cambia de comida.
    function bocado(manual) {
      var c = COMIDAS[ci], m = sn.querySelector(".mordidas");
      if (bocados >= 3) {
        ci = (ci + 1) % COMIDAS.length; bocados = 0; servir(ci); globo(COMIDAS[ci].ver); return;
      }
      bocados++;
      if (c.te) sn.querySelector(".sorbos").innerHTML = sorbo(bocados);
      else m.insertAdjacentHTML("beforeend", '<circle cx="' + c.m[bocados - 1][0] + '" cy="' + c.m[bocados - 1][1] + '" r="5.6" fill="#000"/>');
      sn.classList.remove("mordio"); void sn.offsetWidth; sn.classList.add("mordio");
      if (manual) globo(c.f[bocados - 1]);
    }
    var tAuto = 0;
    function auto() { clearTimeout(tAuto); tAuto = setTimeout(function () { if (!document.hidden) bocado(false); auto(); }, bocados >= 3 ? 2600 : 3300); }
    sn.addEventListener("click", function () { bocado(true); auto(); });
    if (!reducido) auto();
    ar.addEventListener("click", function () {
      ar.classList.remove("giro"); void ar.offsetWidth; ar.classList.add("giro");
      copos(26, true); globo(FRASES_ARBOL[fraseA++ % FRASES_ARBOL.length], true);
    });
  }

  // ---------- TEMPORADAS DEL AÑO (2/12, Marcos: un continuo, sin baches) ----------
  // Cada temporada arranca el día que dice y dura hasta que arranca la siguiente: así siempre hay una, una detrás de otra.
  // La usan la carta y El Juego de la Tetera (casilla de temporada). Para probar: ?temporada=verano (o la clave que sea).
  var TEMPORADAS = [ // [desde MMDD, clave, nombre]
    [107, "verano", "Verano"],
    [301, "patricio", "San Patricio"],
    [321, "otono", "Otoño y Malbec"],
    [621, "invierno", "Invierno"],
    [901, "primavera", "Primavera"],
    [1001, "octubre", "Oktoberfest y Halloween"],
    [1101, "deck", "Deck y despedidas"],
    [1201, "navidad", "Navidad y fiestas"]
  ];
  window.TEMPORADA = (function () {
    var f = qs.get("temporada");
    if (f) for (var k = 0; k < TEMPORADAS.length; k++) if (TEMPORADAS[k][1] === f) return { clave: f, nombre: TEMPORADAS[k][2] };
    var h = mes * 100 + dia, t = TEMPORADAS[TEMPORADAS.length - 1]; // antes del 7/1 sigue la de Navidad del año anterior
    for (var i = 0; i < TEMPORADAS.length; i++) if (h >= TEMPORADAS[i][0]) t = TEMPORADAS[i];
    return { clave: t[1], nombre: t[2] };
  })();

  // ---------- TEMPORADAS EN TODA LA CARTA (4/12, Marcos: "van a ser claves para tematizar la comunicación") ----------
  // Cada temporada lleva su frase debajo del lema y algo que cae (o sube) suave por el encabezado.
  // Navidad tiene lo suyo (Papá Noel, arbolito, trineo). "De la temporada" en Ahora conviene: AHORA en datos/vende.js (campo temporada).
  // Las frases sirven también para las historias y el Canal: están en Temporadas-La-Serena.md.
  var EN_CARTA = {
    verano:    { frase: "☀️ Verano junto al río", cae: ["🍋", "🌿"], color: "#e9c25a" },
    patricio:  { frase: "☘️ Mes de San Patricio · ¡Sláinte!", cae: ["☘️", "🍀"], color: "#7fbf7f" },
    otono:     { frase: "🍂 Otoño de malbec y horno de barro", cae: ["🍂", "🍁"], color: "#d98c4a" },
    invierno:  { frase: "🔥 Invierno al calor del horno de barro", sube: 1, color: "#f0a050" },
    primavera: { frase: "🌸 Primavera en el deck", cae: ["🌸", "🌼"], color: "#f2b8c6" },
    octubre:   { frase: "🍺 Octubre de cerveza… y algún susto 🎃", cae: ["🍂", "🦇"], color: "#e08a3a" },
    deck:      { frase: "🌿 Días largos en el deck · despedidas de fin de año", luces: 1, color: "#ffe9a8" }
  };
  function temporadaCarta() {
    var t = window.TEMPORADA && EN_CARTA[TEMPORADA.clave]; if (!t) return;
    document.documentElement.setAttribute("data-temporada", TEMPORADA.clave);
    var lema = header.querySelector(".lema");
    if (lema && !header.querySelector(".fiestas")) lema.insertAdjacentHTML("afterend", '<div class="fiestas tem">' + t.frase + '</div>');
    if (reducido) return;
    var f = capa(), i, e;
    if (t.cae) for (i = 0; i < 9; i++) {
      e = document.createElement("i"); e.className = "cae"; e.textContent = t.cae[i % t.cae.length];
      e.style.left = azar(2, 96) + "%"; e.style.fontSize = azar(13, 20).toFixed(0) + "px";
      e.style.animationDuration = azar(11, 18).toFixed(1) + "s"; e.style.animationDelay = (-azar(0, 18)).toFixed(1) + "s";
      f.appendChild(e);
    }
    if (t.sube) for (i = 0; i < 14; i++) {
      e = document.createElement("i"); e.className = "chispa";
      e.style.left = azar(20, 80) + "%"; e.style.animationDuration = azar(4, 8).toFixed(1) + "s"; e.style.animationDelay = (-azar(0, 8)).toFixed(1) + "s";
      f.appendChild(e);
    }
    if (t.luces) {
      var s = '<svg class="guirnalda" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 8 Q200 70 400 8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>';
      for (i = 1; i < 16; i++) { var x = i * 25, y = 8 + 4 * 31 * (x / 400) * (1 - x / 400) * 1.6; s += '<circle cx="' + x + '" cy="' + (y + 3).toFixed(1) + '" r="3.2" fill="#ffe9a8" style="animation-delay:' + (i % 4 * .45) + 's"/>'; }
      f.insertAdjacentHTML("afterbegin", s + '</svg>');
    }
  }
  var cssT = document.createElement("style");
  cssT.textContent = ".fx i.cae{position:absolute;top:-24px;opacity:.5;animation:cae linear infinite}" +
    "@keyframes cae{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(18px,48vh) rotate(160deg)}100%{transform:translate(-10px,100vh) rotate(320deg)}}" +
    ".fx i.chispa{position:absolute;bottom:-6px;width:3px;height:3px;border-radius:50%;background:#ffb25a;box-shadow:0 0 6px 2px rgba(255,160,70,.6);opacity:0;animation:chispa ease-out infinite}" +
    "@keyframes chispa{0%{transform:translate(0,0);opacity:0}15%{opacity:.9}100%{transform:translate(-20px,-70vh);opacity:0}}" +
    ".fx .guirnalda{position:absolute;left:0;top:0;width:100%;height:60px}" +
    ".fx .guirnalda circle{animation:titila 1.8s ease-in-out infinite;filter:drop-shadow(0 0 4px #ffd98a)}" +
    "@keyframes titila{50%{opacity:.35}}" +
    "header .fiestas.tem{font-family:Georgia,serif;font-style:italic}";
  document.head.appendChild(cssT);
  var otraTemp = qs.get("temporada") && qs.get("temporada") !== "navidad"; // ?temporada=verano en diciembre: se prueba sin Navidad
  if (!esNavidad || otraTemp) temporadaCarta();
  // Ahora conviene (index.html) vuelve a mirar las promos de la temporada, que recién ahora se conoce.
  if (typeof window.pintarAhora === "function") window.pintarAhora();

  // ---------- LUCKY EN LA CARTA (2/12, Marcos) ----------
  // En cada carga, Lucky se asoma desde abajo de la foto de UN plato al azar. Si lo tocás, se esconde y desaparece.
  // Sin explicación: que sea un misterio.
  function luckyCarta() {
    if (qs.get("lucky") === "0") return;
    var fotos = [].slice.call(document.querySelectorAll("#carta .ft:not(.vacia)")).filter(function (f) { return f.querySelector("img") && !f.closest("#tclima"); });
    // 5/12 (Marcos): solo en uno de los platos estrella (los preferidos de la casa, `star` en carta.js).
    var estrella = fotos.filter(function (f) { return f.closest(".star"); });
    if (estrella.length) fotos = estrella;
    if (!fotos.length || !window.DUENDE) return;
    var ft = fotos[Math.floor(Math.random() * fotos.length)];
    if (getComputedStyle(ft).position === "static") ft.style.position = "relative";
    // Una "ventanita" recortada al borde de abajo de la foto: Lucky vive adentro y se asoma desde el borde, como detrás de un mueble.
    var l = document.createElement("span"); l.className = "lucky-c"; l.setAttribute("aria-hidden", "true");
    l.innerHTML = '<span class="lk-in">' + DUENDE.svg({ parte: "asoma" }) + '</span>';
    ft.appendChild(l);
    var listo = false;
    // 2/12 (Marcos): al tocarlo, se asoma entero un segundo (contento, guiñando) y después se esconde para abajo y no vuelve.
    function chau(e) {
      e.stopPropagation(); e.preventDefault();
      if (listo) return; listo = true;
      var inn = l.querySelector(".lk-in");
      inn.innerHTML = DUENDE.svg({ parte: "asoma", cara: "contento" });
      l.classList.add("sube");
      setTimeout(function () { l.classList.remove("sube"); l.classList.add("chau"); }, 1100);
      setTimeout(function () { l.remove(); }, 1700);
    }
    l.addEventListener("click", chau, true);
    ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown"].forEach(function (t) { l.addEventListener(t, function (e) { e.stopPropagation(); }, true); });
    window._lucky = ft; // (para probar)
  }
  var cssL = document.createElement("style");
  cssL.textContent = ".lucky-c{position:absolute;right:5%;bottom:0;width:40%;height:62%;overflow:hidden;z-index:2;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
    ".lucky-c .lk-in{position:absolute;left:0;right:0;bottom:0;transform:translateY(58%);animation:lkAsoma 7s ease-in-out infinite;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}" +
    ".lucky-c svg{display:block;width:100%;height:auto;filter:drop-shadow(0 -1px 2px rgba(0,0,0,.3))}" +
    "@keyframes lkAsoma{0%,70%,100%{transform:translateY(58%)}76%,86%{transform:translateY(30%)}92%{transform:translateY(62%)}}" +
    ".lucky-c.sube .lk-in{animation:none;transform:translateY(2%)}" +
    ".lucky-c.chau .lk-in{animation:none;transform:translateY(105%);transition:transform .5s cubic-bezier(.6,-0.3,.8,.6)}";
  document.head.appendChild(cssL);
  if (window.DUENDE) luckyCarta();
  else { var sdu = document.createElement("script"); sdu.src = "juegos/duende-svg.js?v=3"; sdu.onload = luckyCarta; document.head.appendChild(sdu); }

  if (esNavidad && !otraTemp) navidad();
  pedirClima(aplicarClima);
  // Mientras la carta está abierta, el clima se actualiza cada 15 minutos.
  setInterval(function () { pedirClima(aplicarClima, true); }, 15 * 60 * 1000);
})();
