// Historial de juegos de La Serena (2/12/2026, pedido de Marcos).
// La carta es una página fija: el historial se guarda en la planilla "La Serena · Juegos (historial)" a través de un
// programa de Google Apps Script (ver Juegos-historial/ en la carpeta de La Serena). Acá:
//   · se cuenta cada juego que se abre en la carta (anónimo),
//   · los SOCIOS del Club se anotan como jugadores con alguien del equipo (alias, N° de socio y código del equipo; queda guardado en el celu),
//   · el equipo anota las partidas OFICIALES del Jueves de Juegos con el código (truco de a 6: hasta 3 y 3),
//   · el ranking del mes y el campeón de la última noche de juegos solo los ven los socios anotados (para armar revuelo).
(function () {
  // Aplicación web del proyecto "La Serena · Historial de juegos" (cuenta laserenatigre), publicada el 2/12/2026.
  var URL = "https://script.google.com/macros/s/AKfycbzoIaQwAjmQGZopp_bdnVfv8u4kV90tv0IrvJ1WasEhOppq5oFyLtncqAKJFFU6jmbPpg/exec";
  var YO_K = "ls-jugador";
  function yo() { try { var y = JSON.parse(localStorage.getItem(YO_K) || "null"); return y && y.id && y.socio ? y : null; } catch (e) { return null; } }
  function guardarYo(o) { try { if (o) localStorage.setItem(YO_K, JSON.stringify(o)); else localStorage.removeItem(YO_K); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function post(o) {
    if (!URL) return Promise.resolve({ ok: false, error: "El historial todavía no está conectado." });
    // texto plano: así el navegador no hace la consulta previa (CORS) y Apps Script lo acepta
    return fetch(URL, { method: "POST", body: JSON.stringify(o) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: "No hay conexión. Probá de nuevo." }; });
  }
  function get(a, extra) {
    if (!URL) return Promise.resolve(null);
    return fetch(URL + "?accion=" + a + (extra || "")).then(function (r) { return r.json(); }).catch(function () { return null; });
  }
  var NOMBRES = { oca: "El Juego de la Tetera", tateti: "Ta-te-ti", ahorcado: "Ahorcado", memotest: "Memotest", cuatro: "Cuatro en línea", plato: "¿Qué plato es?", generala: "Generala", colorear: "Colorear", rompe: "Rompecabezas", duende: "¿Dónde está Lucky?" };
  var OFICIALES = ["Truco", "Chinchón", "Podrida", "Carioca", "Generala", "Desconfío", "El Juego de la Tetera", "Otro"];

  window.HISTORIAL = {
    yo: yo,
    abrio: function (id) {
      // una vez por juego y por visita, para no contar de más si se cierra y se abre
      try { var k = "ls-abrio-" + id; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); } catch (e) {}
      post({ accion: "abrio", juego: NOMBRES[id] || id });
    },
    gano: function (id, resultado, contra) { var y = yo(); if (y) post({ accion: "gano", id: y.id, juego: NOMBRES[id] || id, resultado: resultado || "", contra: contra || "" }); }
  };

  var css = document.createElement("style");
  css.textContent = [
    // touch-action: sin zoom por doble toque; y los campos con letra de 16 px, porque con menos el iPhone hace zoom al tocarlos
    ".jhist { margin-top: 14px; background: #fffaf0; border: 1px solid var(--linea); border-radius: 16px; padding: 14px; touch-action: manipulation; }",
    ".jhist .k { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--oro); font-weight: 700; }",
    ".jhist h4 { font-family: Georgia, serif; font-weight: 400; font-size: 21px; color: var(--verde); margin: 2px 0 6px; }",
    ".jhist .yo { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 14px; background: #f3ead6; border-radius: 12px; padding: 8px 10px; }",
    ".jhist .yo b { color: var(--verde); }",
    ".jhist .soc { background: linear-gradient(150deg, #2f5a40, var(--verde)); color: var(--papel); border-radius: 14px; padding: 12px 13px; font-size: 14px; line-height: 1.45; }",
    ".jhist .soc b { color: #f3d27a; }",
    ".jhist .soc .bb { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }",
    ".jhist .soc button { background: var(--oro); color: #1d2e22; }",
    ".jhist .soc a { font-size: 13.5px; font-weight: 700; color: var(--papel); text-decoration: none; border-radius: 10px; padding: 7px 12px; box-shadow: inset 0 0 0 1.5px rgba(246,240,228,.6); }",
    ".jhist button, .jhist .bt { font: inherit; font-size: 13.5px; font-weight: 700; border-radius: 10px; border: none; padding: 7px 12px; cursor: pointer; background: var(--verde); color: var(--papel); }",
    ".jhist button.lin { background: transparent; color: var(--verde); box-shadow: inset 0 0 0 1.5px var(--verde); }",
    ".jhist form { display: grid; gap: 7px; margin-top: 8px; }",
    ".jhist input, .jhist select { font: inherit; font-size: 16px; padding: 8px 10px; border-radius: 10px; border: 1.5px solid var(--linea); background: #fff; color: var(--tinta); width: 100%; box-sizing: border-box; }",
    ".jhist .err { color: #b3402a; font-size: 13px; min-height: 1em; }",
    ".jhist .err.ok { color: var(--verde); font-weight: 700; }",
    ".jhist .nota { font-size: 12px; color: var(--gris); line-height: 1.35; }",
    ".jhist .gl span { font-weight: 600; letter-spacing: 0; text-transform: none; color: var(--gris); }",
    ".jhist .gl { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--oro); margin-top: 3px; }",
    ".jhist .rk { list-style: none; margin: 8px 0 0; padding: 0; counter-reset: rk; }",
    ".jhist .rk li { display: flex; align-items: center; gap: 8px; padding: 6px 0; border-bottom: 1px dotted #cdbd9f; font-size: 14.5px; }",
    ".jhist .rk li::before { counter-increment: rk; content: counter(rk); width: 24px; height: 24px; border-radius: 50%; background: #efe5cf; color: var(--verde); font-weight: 800; font-size: 12.5px; display: flex; align-items: center; justify-content: center; flex: none; }",
    ".jhist .rk li:nth-child(1)::before { background: var(--oro); color: #fff; }",
    ".jhist .rk li span { flex: 1; }",
    ".jhist .rk li em { font-style: normal; font-weight: 800; color: var(--verde); }",
    // ranking bloqueado: nombres borroneados con un candado encima
    ".jhist .tapa { position: relative; margin-top: 10px; border-radius: 12px; overflow: hidden; }",
    ".jhist .tapa .rk { filter: blur(5px); opacity: .7; margin: 0; padding: 0 8px; user-select: none; pointer-events: none; }",
    ".jhist .tapa .cand { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 10px 16px; background: rgba(255,250,240,.55); font-size: 14px; line-height: 1.4; color: var(--verde); }",
    ".jhist .tapa .cand b { font-family: Georgia, serif; font-weight: 400; font-size: 19px; }",
    ".jhist .tapa .cand i { font-style: normal; font-size: 26px; }",
    ".jhist .camp { margin-top: 10px; background: linear-gradient(150deg, #2f5a40, var(--verde)); color: var(--papel); border-radius: 12px; padding: 10px 12px; font-size: 14px; }",
    ".jhist .camp b { color: #f3d27a; }",
    ".jhist .cont { display: flex; gap: 8px; margin-top: 10px; }",
    ".jhist .cont div { flex: 1; text-align: center; background: #f3ead6; border-radius: 12px; padding: 8px 4px; font-size: 12px; color: var(--gris); }",
    ".jhist .cont b { display: block; font-family: Bahnschrift, sans-serif; font-size: 22px; color: var(--verde); }",
    ".jhist details { margin-top: 12px; font-size: 13.5px; }",
    ".jhist summary { cursor: pointer; color: var(--gris); font-weight: 600; }",
    ".jhist .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }",
    // 2/12 (Marcos): un ranking más lindo y fácil. Podio para los tres primeros, tu puesto marcado y cómo se suman puntos.
    ".jhist .mes { font-size: 13px; color: var(--gris); margin: -2px 0 8px; }",
    ".jhist .podio { display: grid; grid-template-columns: 1fr 1.15fr 1fr; align-items: end; gap: 6px; margin-top: 12px; }",
    ".jhist .podio div { text-align: center; border-radius: 12px 12px 4px 4px; padding: 8px 4px 7px; background: #efe5cf; color: var(--verde); font-size: 13px; line-height: 1.2; min-width: 0; }",
    ".jhist .podio div i { display: block; font-style: normal; font-size: 24px; line-height: 1.1; }",
    ".jhist .podio div b { display: block; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 3px; }",
    ".jhist .podio div em { display: block; font-style: normal; font-weight: 800; font-size: 12px; color: var(--gris); margin-top: 2px; }",
    ".jhist .podio .p1 { background: linear-gradient(170deg, #e5c27a, var(--oro)); color: #1d2e22; padding-top: 14px; min-height: 108px; }",
    ".jhist .podio .p1 em { color: #3a2a10; }",
    ".jhist .podio .p2 { min-height: 92px; }",
    ".jhist .podio .p3 { min-height: 80px; }",
    ".jhist .podio .vos, .jhist .rk li.vos { box-shadow: inset 0 0 0 2px var(--verde); }",
    ".jhist .rk li.vos { background: #f3ead6; border-radius: 8px; padding-left: 6px; padding-right: 6px; }",
    ".jhist .tuyo { margin-top: 10px; text-align: center; font-size: 14px; background: #f3ead6; border-radius: 12px; padding: 8px 10px; color: var(--verde); }",
    ".jhist .tuyo b { font-size: 17px; }",
    ".jhist .como { margin-top: 12px; display: grid; gap: 6px; counter-reset: cm; }",
    ".jhist .como div { display: flex; gap: 9px; align-items: center; font-size: 13.5px; line-height: 1.35; }",
    ".jhist .como div::before { counter-increment: cm; content: counter(cm); flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--oro); color: #1d2e22; font-weight: 800; font-size: 13px; display: flex; align-items: center; justify-content: center; }"
  ].join("\n");
  document.head.appendChild(css);

  var FALSOS = ["Pizza Libre", "El Chacal", "Rolo", "Cocho", "Vitico", "Casaló"];
  function dibujar(box, r) {
    var y = yo(), MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    var h = '<div class="k">🏆 Jueves de Juegos</div><h4>Ranking de Socios Jugadores</h4><div class="mes">Ranking de ' + MESES[new Date().getMonth()] + ' · cada partida oficial ganada suma un punto</div>';
    marcarBoton(y);
    if (y) h += '<div class="yo">🍀 Jugás como <b>' + esc(y.alias) + '</b> · Socio N° ' + esc(y.socio) + ' <button type="button" class="lin" data-a="salir">Salir</button></div>';
    else h += '<div class="soc">🍀 <b>El ranking es solo para socios del Club La Serena.</b> Si ya sos jugador, ingresá con tu usuario. ' +
      'Si todavía no, <b>hablá con alguien del equipo y date de alta</b>: es un minuto.' +
      '<div class="bb"><button type="button" data-a="ingresar">Ingresar</button><button type="button" data-a="alta">Darme de alta</button></div>' +
      '<div class="bb"><a href="#club">¿No sos socio? Asociate gratis ›</a></div></div>';
    h += '<div class="fa"></div>';
    if (r && r.ok) {
      if (r.socio) {
        if (r.noche && r.noche.campeones.length) h += '<div class="camp">🍺 Campeón de la última noche de juegos (' + r.noche.fecha.slice(8, 10) + '/' + r.noche.fecha.slice(5, 7) + '): <b>' + r.noche.campeones.map(esc).join(", ") + '</b>, con ' + r.noche.ganadas + (r.noche.ganadas > 1 ? ' partidas ganadas' : ' partida ganada') + '.</div>';
        if (r.ranking.length) {
          var soy = function (x) { return y && String(x.alias).toLowerCase() === String(y.alias).toLowerCase(); };
          var pts = function (n) { return n + (n === 1 ? ' punto' : ' puntos'); };
          var top = r.ranking.slice(0, 3), med = ["🥇", "🥈", "🥉"];
          // el podio: el segundo a la izquierda, el primero en el medio (más alto) y el tercero a la derecha
          h += '<div class="podio">' + [1, 0, 2].map(function (i) { var x = top[i]; return x ? '<div class="p' + (i + 1) + (soy(x) ? ' vos' : '') + '"><i>' + med[i] + '</i><b>' + esc(x.alias) + '</b><em>' + pts(x.ganadas) + '</em></div>' : '<span></span>'; }).join("") + '</div>';
          if (r.ranking.length > 3) h += '<ol class="rk" start="4" style="counter-reset: rk 3">' + r.ranking.slice(3).map(function (x) { return '<li' + (soy(x) ? ' class="vos"' : '') + '><span>' + esc(x.alias) + '</span><em>' + x.ganadas + '</em></li>'; }).join("") + '</ol>';
          var pos = -1; r.ranking.forEach(function (x, i) { if (pos < 0 && soy(x)) pos = i; });
          h += '<div class="tuyo">' + (pos >= 0 ? 'Vas <b>' + (pos + 1) + '.º</b> en ' + MESES[new Date().getMonth()] + (pos ? ': ¡a buscar el primer puesto!' : ': ¡defendé la punta! 🍀') : 'Todavía no sumaste puntos este mes. <b>¡Te esperamos el jueves!</b>') + '</div>';
        } else h += '<div class="tuyo">Todavía no hay partidas oficiales este mes. <b>¡Vení el jueves y estrená el ranking!</b></div>';
      } else {
        // los que no son socios ven el ranking tapado: que dé ganas de saber quién va primero
        var n = r.enRanking || 0;
        h += '<div class="tapa"><ol class="rk">' + FALSOS.map(function (a, i) { return '<li><span>' + a + '</span><em>' + (9 - i) + '</em></li>'; }).join("") + '</ol>' +
          '<div class="cand"><i>🔒</i><b>Ranking secreto</b>' +
          (n ? (n === 1 ? 'Ya hay un jugador en el ranking del mes.' : 'Hay ' + n + ' jugadores peleando el primer puesto del mes.') : 'Este mes todavía no hay nadie arriba. ¿Vas a ser el primero?') +
          (r.hayNoche ? '<br>Y ya hay campeón de la última noche de juegos.' : '') + '<br>Solo lo ven los socios.</div></div>';
      }
      h += '<div class="cont"><div><b>' + r.semana + '</b>partidas en la carta esta semana</div><div><b>' + r.jugadores + '</b>socios anotados como jugadores</div></div>';
      if (!y) h += '<div class="como"><div>Asociate al Club La Serena: es gratis.</div><div>Pedile a alguien del equipo que te dé de alta como jugador. Es un minuto.</div><div>Jugá el Jueves de Juegos: cada partida oficial que ganás suma un punto.</div></div>';
    } else if (URL) h += '<div class="nota" style="margin-top:8px">Cargando el ranking…</div>';
    h += '<details><summary>Para el equipo: anotar una partida oficial</summary><form class="fo">' +
      '<select name="juego">' + OFICIALES.map(function (o) { return '<option>' + o + '</option>'; }).join("") + '</select>' +
      '<div class="gl">Ganaron <span class="t6">· truco de a 6: hasta 3</span></div><div class="dos"><input name="g1" placeholder="Jugador 1" list="jh-al" required><input name="g2" placeholder="Jugador 2" list="jh-al">' +
      '<input name="g3" class="t6" placeholder="Jugador 3" list="jh-al"></div>' +
      '<div class="gl">Perdieron</div><div class="dos"><input name="p1" placeholder="Jugador 1" list="jh-al"><input name="p2" placeholder="Jugador 2" list="jh-al">' +
      '<input name="p3" class="t6" placeholder="Jugador 3" list="jh-al"></div>' +
      '<input name="res" placeholder="Resultado (ej.: 30 a 22)"><input name="pin" inputmode="numeric" placeholder="Código del equipo" autocomplete="off" required>' +
      '<datalist id="jh-al"></datalist><div class="err"></div><button type="submit">Anotar partida</button>' +
      '<div class="nota">Una partida por mesa, por juego y por noche. Usá el alias del socio; si alguien no es socio, poné su nombre igual (queda en la partida, pero no como jugador).</div></form></details>';
    box.innerHTML = h;
    var fa = box.querySelector(".fa");
    box.querySelectorAll("[data-a]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-a");
        if (a === "salir") { guardarYo(null); box._r = null; return cargar(box, true); }
        formAlta(fa, box, a === "ingresar");
      });
    });
    var fo = box.querySelector(".fo"), err = fo.querySelector(".err");
    // el tercer jugador de cada lado solo aparece en el truco (de a 6)
    function t6() { var tr = fo.elements.juego.value === "Truco"; fo.querySelectorAll(".t6").forEach(function (x) { x.style.display = tr ? "" : "none"; if (!tr) x.value = ""; }); }
    fo.elements.juego.addEventListener("change", t6); t6();
    box.querySelector("details").addEventListener("toggle", function () {
      if (!this.open || fo._al) return; fo._al = 1;
      get("jugadores").then(function (d) { if (d && d.jugadores) box.querySelector("#jh-al").innerHTML = d.jugadores.map(function (a) { return '<option value="' + esc(a) + '">'; }).join(""); });
    });
    fo.addEventListener("submit", function (e) {
      e.preventDefault(); var f = fo.elements; err.className = "err"; err.textContent = "Anotando…";
      post({ accion: "oficial", pin: f.pin.value.trim(), juego: f.juego.value, ganadores: [f.g1.value, f.g2.value, f.g3.value], perdedores: [f.p1.value, f.p2.value, f.p3.value], resultado: f.res.value }).then(function (d) {
        if (!d.ok) { err.textContent = d.error || "No se pudo anotar."; return; }
        ["g1", "g2", "g3", "p1", "p2", "p3", "res"].forEach(function (k) { f[k].value = ""; });
        err.className = "err ok"; err.textContent = "¡Anotada! ✔";
        if (yo()) setTimeout(function () { cargar(box, true); }, 1800);
      });
    });
  }
  // Ranking de Socios Jugadores (2/12, noche): «Ingresar» para los que ya están dados de alta y «Darme de alta» para los nuevos.
  // Los dos piden el usuario, el N° de socio y el código del equipo. El usuario va en minúscula y todo junto, solo letras y números.
  function aUsuario(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "").slice(0, 16); }
  function marcarBoton(y) { var d = document.querySelector(".jbot.rank .jd"); if (d) d.textContent = y ? "Jugás como " + y.alias + " 🍀" : "Solo para socios 🍀"; }
  function formAlta(fa, box, ingreso) {
    fa.innerHTML = '<form><div class="nota" style="margin-top:4px">' + (ingreso ? '<b>Ingresar</b> · para socios que ya se dieron de alta. Pedile el código a alguien del equipo.' : '<b>Darme de alta</b> · lo completa alguien del equipo, con el código.') + '</div>' +
      '<input name="alias" maxlength="16" placeholder="Usuario (ej.: rolo23)" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" required>' +
      '<div class="nota">' + (ingreso ? 'El usuario con el que te diste de alta.' : 'Así aparecés en el ranking. En minúscula y todo junto: solo letras y números, de 3 a 16.') + '</div>' +
      '<input name="socio" inputmode="numeric" maxlength="6" placeholder="N° de socio del Club La Serena" autocomplete="off" required>' +
      '<input name="pin" inputmode="numeric" placeholder="Código del equipo" autocomplete="off" required>' +
      '<div class="err"></div><div class="dos"><button type="submit">' + (ingreso ? 'Ingresar' : 'Dar de alta') + '</button><button type="button" class="lin" data-x>Cancelar</button></div>' +
      '<div class="nota">Solo guardamos el usuario y el N° de socio. Nada de teléfonos ni mails.</div></form>';
    var f = fa.querySelector("form"), err = f.querySelector(".err");
    f.alias.addEventListener("input", function () { var v = aUsuario(f.alias.value); if (v !== f.alias.value) f.alias.value = v; });
    f.querySelector("[data-x]").addEventListener("click", function () { fa.innerHTML = ""; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); err.className = "err"; err.textContent = (ingreso ? "Ingresando…" : "Guardando…");
      var u = aUsuario(f.alias.value);
      if (!ingreso && u.length < 3) { err.textContent = "El usuario tiene que tener al menos 3 letras o números."; return; }
      post({ accion: ingreso ? "ingresar" : "alta", alias: u, socio: f.socio.value.replace(/\D/g, ""), pin: f.pin.value.trim() }).then(function (d) {
        if (!d.ok) { err.textContent = d.error || "No se pudo guardar."; return; }
        guardarYo({ id: d.id, alias: d.alias, socio: d.socio }); box._r = null; cargar(box, true);
      });
    });
  }
  function cargar(box, forzar) {
    dibujar(box, box._r);
    if (!URL) return;
    if (box._r && !forzar) return;
    var y = yo();
    get("resumen", y ? "&id=" + encodeURIComponent(y.id) : "").then(function (r) { if (r && r.ok) { box._r = r; dibujar(box, r); } });
  }
  window.HISTORIAL.montar = function (box) {
    if (!box) return;
    if (!URL) { box.style.display = "none"; return; } // hasta que el programa de la planilla esté publicado
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); cargar(box); } });
      io.observe(box); dibujar(box, null); marcarBoton(yo());
    } else cargar(box);
  };
})();
