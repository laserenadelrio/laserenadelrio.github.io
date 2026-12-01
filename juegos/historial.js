// Historial de juegos de La Serena (2/12/2026, pedido de Marcos).
// La carta es una página fija: el historial se guarda en la planilla "La Serena · Juegos (historial)" a través de un
// programa de Google Apps Script (ver Juegos-historial/ en la carpeta de La Serena). Acá:
//   · se cuenta cada juego que se abre en la carta (anónimo),
//   · cada uno se puede anotar como jugador con un alias y, si quiere, su N° de socio del Club (queda guardado en el celu),
//   · el equipo anota las partidas OFICIALES del Jueves de Juegos con un código (PIN),
//   · se muestra el ranking del mes, el campeón de la última noche de juegos y cuántas partidas se jugaron.
(function () {
  // Aplicación web del proyecto "La Serena · Historial de juegos" (cuenta laserenatigre), publicada el 1/12/2026.
  var URL = "https://script.google.com/macros/s/AKfycbzoIaQwAjmQGZopp_bdnVfv8u4kV90tv0IrvJ1WasEhOppq5oFyLtncqAKJFFU6jmbPpg/exec";
  var YO_K = "ls-jugador";
  function yo() { try { return JSON.parse(localStorage.getItem(YO_K) || "null"); } catch (e) { return null; } }
  function guardarYo(o) { try { localStorage.setItem(YO_K, JSON.stringify(o)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function post(o) {
    if (!URL) return Promise.resolve({ ok: false, error: "El historial todavía no está conectado." });
    // texto plano: así el navegador no hace la consulta previa (CORS) y Apps Script lo acepta
    return fetch(URL, { method: "POST", body: JSON.stringify(o) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: "No hay conexión. Probá de nuevo." }; });
  }
  function get(a) {
    if (!URL) return Promise.resolve(null);
    return fetch(URL + "?accion=" + a).then(function (r) { return r.json(); }).catch(function () { return null; });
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
    ".jhist { margin-top: 14px; background: #fffaf0; border: 1px solid var(--linea); border-radius: 16px; padding: 14px; }",
    ".jhist .k { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--oro); font-weight: 700; }",
    ".jhist h4 { font-family: Georgia, serif; font-weight: 400; font-size: 21px; color: var(--verde); margin: 2px 0 6px; }",
    ".jhist .yo { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 14px; background: #f3ead6; border-radius: 12px; padding: 8px 10px; }",
    ".jhist .yo b { color: var(--verde); }",
    ".jhist button, .jhist .bt { font: inherit; font-size: 13.5px; font-weight: 700; border-radius: 10px; border: none; padding: 7px 12px; cursor: pointer; background: var(--verde); color: var(--papel); }",
    ".jhist button.lin { background: transparent; color: var(--verde); box-shadow: inset 0 0 0 1.5px var(--verde); }",
    ".jhist form { display: grid; gap: 7px; margin-top: 8px; }",
    ".jhist input, .jhist select { font: inherit; font-size: 15px; padding: 8px 10px; border-radius: 10px; border: 1.5px solid var(--linea); background: #fff; width: 100%; box-sizing: border-box; }",
    ".jhist .err { color: #b3402a; font-size: 13px; min-height: 1em; }",
    ".jhist .nota { font-size: 12px; color: var(--gris); line-height: 1.35; }",
    ".jhist .rk { list-style: none; margin: 8px 0 0; padding: 0; counter-reset: rk; }",
    ".jhist .rk li { display: flex; align-items: center; gap: 8px; padding: 6px 0; border-bottom: 1px dotted #cdbd9f; font-size: 14.5px; }",
    ".jhist .rk li::before { counter-increment: rk; content: counter(rk); width: 24px; height: 24px; border-radius: 50%; background: #efe5cf; color: var(--verde); font-weight: 800; font-size: 12.5px; display: flex; align-items: center; justify-content: center; flex: none; }",
    ".jhist .rk li:nth-child(1)::before { background: var(--oro); color: #fff; }",
    ".jhist .rk li span { flex: 1; }",
    ".jhist .rk li em { font-style: normal; font-weight: 800; color: var(--verde); }",
    ".jhist .camp { margin-top: 10px; background: linear-gradient(150deg, #2f5a40, var(--verde)); color: var(--papel); border-radius: 12px; padding: 10px 12px; font-size: 14px; }",
    ".jhist .camp b { color: #f3d27a; }",
    ".jhist .cont { display: flex; gap: 8px; margin-top: 10px; }",
    ".jhist .cont div { flex: 1; text-align: center; background: #f3ead6; border-radius: 12px; padding: 8px 4px; font-size: 12px; color: var(--gris); }",
    ".jhist .cont b { display: block; font-family: Bahnschrift, sans-serif; font-size: 22px; color: var(--verde); }",
    ".jhist details { margin-top: 12px; font-size: 13.5px; }",
    ".jhist summary { cursor: pointer; color: var(--gris); font-weight: 600; }",
    ".jhist .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }"
  ].join("\n");
  document.head.appendChild(css);

  function dibujar(box, r) {
    var y = yo(), h = '<div class="k">🏆 Jueves de Juegos · Ranking</div><h4>Jugadores de La Serena</h4>';
    h += y ? '<div class="yo">Jugás como <b>' + esc(y.alias) + '</b>' + (y.socio ? ' · Socio N° ' + esc(y.socio) : '') + ' <button type="button" class="lin" data-a="cambiar">Cambiar</button></div>'
      : '<div class="yo">¿Querés aparecer en el ranking? <button type="button" data-a="anotarme">Anotarme como jugador</button></div>';
    h += '<div class="fa"></div>';
    if (r && r.ok) {
      if (r.noche && r.noche.campeones.length) h += '<div class="camp">🍺 Campeón de la última noche de juegos (' + r.noche.fecha.slice(8, 10) + '/' + r.noche.fecha.slice(5, 7) + '): <b>' + r.noche.campeones.map(esc).join(", ") + '</b>, con ' + r.noche.ganadas + (r.noche.ganadas > 1 ? ' partidas ganadas' : ' partida ganada') + '.</div>';
      h += r.ranking.length ? '<ol class="rk">' + r.ranking.map(function (x) { return '<li><span>' + esc(x.alias) + (x.socio ? ' 🍀' : '') + '</span><em>' + x.ganadas + '</em></li>'; }).join("") + '</ol><div class="nota">Partidas oficiales ganadas este mes. 🍀 = socio del Club.</div>'
        : '<div class="nota" style="margin-top:8px">Todavía no hay partidas oficiales este mes. ¡Vení el jueves y estrená el ranking!</div>';
      h += '<div class="cont"><div><b>' + r.semana + '</b>partidas en la carta esta semana</div><div><b>' + r.jugadores + '</b>jugadores anotados</div></div>';
    } else if (URL) h += '<div class="nota" style="margin-top:8px">Cargando el ranking…</div>';
    h += '<details><summary>Para el equipo: anotar una partida oficial</summary><form class="fo">' +
      '<select name="juego">' + OFICIALES.map(function (o) { return '<option>' + o + '</option>'; }).join("") + '</select>' +
      '<div class="dos"><input name="g1" placeholder="Ganó (alias)" list="jh-al" required><input name="g2" placeholder="Y su pareja (opcional)" list="jh-al"></div>' +
      '<div class="dos"><input name="p1" placeholder="Perdió (alias)" list="jh-al"><input name="p2" placeholder="Y su pareja (opcional)" list="jh-al"></div>' +
      '<input name="res" placeholder="Resultado (ej.: 30 a 22)"><input name="pin" inputmode="numeric" placeholder="Código del equipo" autocomplete="off" required>' +
      '<datalist id="jh-al"></datalist><div class="err"></div><button type="submit">Anotar partida</button>' +
      '<div class="nota">Una partida por mesa, por juego y por noche. Los alias nuevos se anotan solos.</div></form></details>';
    box.innerHTML = h;
    var fa = box.querySelector(".fa");
    box.querySelectorAll("[data-a]").forEach(function (b) { b.addEventListener("click", function () { formAlta(fa, box); }); });
    var fo = box.querySelector(".fo"), err = fo.querySelector(".err");
    box.querySelector("details").addEventListener("toggle", function () {
      if (!this.open || fo._al) return; fo._al = 1;
      get("jugadores").then(function (d) { if (d && d.jugadores) box.querySelector("#jh-al").innerHTML = d.jugadores.map(function (a) { return '<option value="' + esc(a) + '">'; }).join(""); });
    });
    fo.addEventListener("submit", function (e) {
      e.preventDefault(); var f = fo.elements; err.textContent = "Anotando…";
      post({ accion: "oficial", pin: f.pin.value.trim(), juego: f.juego.value, ganadores: [f.g1.value, f.g2.value], perdedores: [f.p1.value, f.p2.value], resultado: f.res.value }).then(function (d) {
        if (!d.ok) { err.textContent = d.error || "No se pudo anotar."; return; }
        f.g1.value = f.g2.value = f.p1.value = f.p2.value = f.res.value = ""; err.textContent = "¡Anotada! ✔";
        cargar(box, true);
      });
    });
  }
  function formAlta(fa, box) {
    var y = yo() || {};
    fa.innerHTML = '<form><input name="alias" maxlength="24" placeholder="Tu alias (así aparecés en el ranking)" value="' + esc(y.alias || "") + '" required>' +
      '<input name="socio" inputmode="numeric" maxlength="6" placeholder="N° de socio del Club (si sos socio)" value="' + esc(y.socio || "") + '">' +
      '<div class="err"></div><button type="submit">Guardar</button><div class="nota">Solo guardamos tu alias y tu N° de socio. Nada de teléfonos ni mails.</div></form>';
    var f = fa.querySelector("form"), err = f.querySelector(".err");
    f.alias.focus({ preventScroll: true });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); err.textContent = "Guardando…";
      var alias = f.alias.value.trim(), socio = f.socio.value.replace(/\D/g, "");
      if (y.id && y.alias && alias.toLowerCase() === y.alias.toLowerCase()) { guardarYo({ id: y.id, alias: y.alias, socio: socio }); return dibujar(box, box._r); }
      post({ accion: "alta", alias: alias, socio: socio }).then(function (d) {
        if (!d.ok) { err.textContent = d.error || "No se pudo guardar."; return; }
        guardarYo({ id: d.id, alias: d.alias, socio: socio }); cargar(box, true);
      });
    });
  }
  function cargar(box, forzar) {
    dibujar(box, box._r);
    if (!URL) return;
    if (box._r && !forzar) return;
    get("resumen").then(function (r) { if (r && r.ok) { box._r = r; dibujar(box, r); } });
  }
  window.HISTORIAL.montar = function (box) {
    if (!box) return;
    if (!URL) { box.style.display = "none"; return; } // hasta que el programa de la planilla esté publicado
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); cargar(box); } });
      io.observe(box); dibujar(box, null);
    } else cargar(box);
  };
})();
