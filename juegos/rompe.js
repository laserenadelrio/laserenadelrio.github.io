// Rompecabezas (pedido de Marcos, 26/11/2026). Fotos de La Serena y de platos de Fudo.
// Niveles: para chicos 3x3 y 4x4 con piezas cuadradas; para grandes 5x5 y 6x6 con piezas de encastre.
// Versión 2 (29/11, Marcos): primero un menú donde se elige la foto y el nivel; después, la pantalla de juego con más lugar.
// Las piezas esperan en una bandeja ordenada justo abajo del tablero, achicadas y sin encimarse. Al agarrar una, toma su
// tamaño real; si se suelta cerca de su lugar, encaja; si se suelta sobre el tablero, queda ahí; si no, vuelve a la bandeja.
// Fotos propias en juegos/fotos/ (900x900). Para sumar una: agregarla a FOTOS con [archivo, título, crédito].
(function () {
  var U = JUEGOS.util;
  var FOTOS = [
    ["fachada", "La cabaña", "Foto: @sebastian_penna"], ["deck-lleno", "El deck lleno", ""], ["pizza-crudo", "Pizza de rúcula y crudo", ""],
    ["empanadas", "Empanadas", ""], ["limonadas", "Limonadas de frutos rojos", ""], ["picada", "La picada", ""],
    ["horno", "Cazuela del horno de barro", ""], ["deck-rio", "Merienda en el deck", ""], ["salon", "Postres frente al río", ""]
  ];
  // [nombre, piezas por lado, encastre, para quién]
  var NIVELES = [["Chicos", 3, 0, "9 piezas"], ["Fácil", 4, 0, "16 piezas"], ["Grandes", 5, 1, "25 de encastre"], ["Expertos", 6, 1, "36 de encastre"]];

  // Borde de una pieza: de P a Q, con encastre hacia afuera (s=1), hacia adentro (s=-1) o recto (s=0).
  function borde(P, Q, s) {
    var dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.sqrt(dx * dx + dy * dy), d = [dx / L, dy / L], n = [d[1], -d[0]];
    function p(u, v) { return (P[0] + d[0] * u * L + n[0] * v * L).toFixed(2) + " " + (P[1] + d[1] * u * L + n[1] * v * L).toFixed(2); }
    if (!s) return " L" + p(1, 0);
    var a = 0.24 * s;
    return " L" + p(0.36, 0) + " C" + p(0.42, 0) + " " + p(0.28, a) + " " + p(0.5, a) + " C" + p(0.72, a) + " " + p(0.58, 0) + " " + p(0.64, 0) + " L" + p(1, 0);
  }

  function rompe(c) {
    var fotos = FOTOS.map(function (f) { return { src: "juegos/fotos/" + f[0] + ".jpg", t: f[1], cr: f[2] }; });
    U.variados(U.fotosFudo(), 6).forEach(function (p) { fotos.push({ src: p.foto, t: p.n, cr: "" }); });
    var foto = fotos[0], nivel = NIVELES[0], t0 = 0, reloj = null, piezas = [], puestas = 0, fin = false, verT = null;
    var W, cel, slot, tcols, bandejaY;
    c.innerHTML = '<div class="jg rp">' +
      // Pantalla 1: el menú
      '<div class="rpm"><h3>Rompecabezas</h3><div class="bj">1. Elegí una foto</div>' +
      '<div class="rpf">' + fotos.map(function (f, i) { return '<button type="button" data-f="' + i + '"' + (i ? '' : ' class="on"') + ' aria-label="' + f.t + '"><img alt="" loading="lazy" src="' + f.src + '"><span>' + f.t + '</span></button>'; }).join("") + '</div>' +
      '<div class="bj">2. Elegí el nivel</div>' +
      '<div class="rpn">' + NIVELES.map(function (n, i) { return '<button type="button" data-n="' + i + '"' + (i ? '' : ' class="on"') + '><b>' + n[0] + '</b><small>' + n[3] + '</small></button>'; }).join("") + '</div>' +
      '<button type="button" class="rpgo">¡A jugar!</button></div>' +
      // Pantalla 2: el juego
      '<div class="rpj"><div class="rpi"><button type="button" class="rpv">‹ Cambiar foto o nivel</button><span class="rl">0:00</span></div>' +
      '<div class="ayu">👁 Tocá el tablero para ver la foto un ratito</div>' +
      '<div class="rpw"></div><div class="msg"></div>' + U.finHTML() + '</div></div>';
    var rp = c.querySelector(".rp"), w = c.querySelector(".rpw"), msg = c.querySelector(".msg"), f = c.querySelector(".fin");

    function pantalla(cual) {
      rp.classList.toggle("jugando", cual === "juego");
      clearInterval(reloj);
      if (cual === "juego") { armar(); setTimeout(function () { rp.scrollIntoView({ block: "start", behavior: "smooth" }); }, 30); }
      else rp.scrollIntoView({ block: "start" });
    }

    function armar() {
      fin = false; puestas = 0; msg.textContent = ""; f.classList.remove("on"); w.classList.remove("listo");
      clearInterval(reloj); t0 = 0; c.querySelector(".rl").textContent = "0:00";
      var n = nivel[1], total = n * n;
      // La bandeja va de a tcols piezas por renglón. El tablero se achica si hace falta para que todo entre en la pantalla.
      tcols = n <= 3 ? 5 : n + 1;
      var filasB = Math.ceil(total / tcols), alto = (window.innerHeight || 700) - 120;
      W = Math.min(340, Math.round(window.innerWidth * 0.9), Math.floor((alto - 16) / (1 + filasB / tcols)));
      W = Math.max(W, 220);
      cel = W / n; slot = W / tcols; bandejaY = W + 16;
      var m = nivel[2] ? cel * 0.26 : 0;
      w.style.width = W + "px"; w.style.height = (bandejaY + filasB * slot + 4) + "px";
      w.innerHTML = '<div class="tab" style="width:' + W + 'px;height:' + W + 'px"><div class="fan" style="background-image:url(\'' + foto.src + '\')"></div></div>' +
        '<div class="ban" style="top:' + (W + 8) + 'px;height:' + (filasB * slot + 12) + 'px"></div>';
      // La foto no se ve (pedido de Marcos, 26/11): al tocar el tablero aparece un ratito.
      w.querySelector(".tab").addEventListener("click", function () {
        if (fin) return; var fa = w.querySelector(".fan"); fa.classList.add("ver");
        clearTimeout(verT); verT = setTimeout(function () { fa.classList.remove("ver"); }, 1800);
      });
      // Encastres al azar: H[r][c] es el borde de abajo de la pieza (r,c); V[r][c], el de la derecha.
      var H = [], V = [];
      for (var r = 0; r < n; r++) { H.push([]); V.push([]); for (var k = 0; k < n; k++) { H[r].push(nivel[2] && r < n - 1 ? (Math.random() < 0.5 ? 1 : -1) : 0); V[r].push(nivel[2] && k < n - 1 ? (Math.random() < 0.5 ? 1 : -1) : 0); } }
      piezas = [];
      var uid = Date.now(), orden = U.azar(Array.apply(null, Array(total)).map(function (_, i) { return i; }));
      orden.forEach(function (i, j) {
        var r = Math.floor(i / n), k = i % n, S = cel + 2 * m;
        var a = [m, m], b = [m + cel, m], cc = [m + cel, m + cel], d = [m, m + cel];
        var path = "M" + a[0] + " " + a[1] + borde(a, b, r ? -H[r - 1][k] : 0) + borde(b, cc, V[r][k]) + borde(cc, d, H[r][k]) + borde(d, a, k ? -V[r][k - 1] : 0) + " Z";
        var id = "rp" + uid + "-" + i;
        var el = U.el('<div class="pz" style="width:' + S + 'px;height:' + S + 'px"><svg viewBox="0 0 ' + S + ' ' + S + '" width="' + S + '" height="' + S + '">' +
          '<defs><clipPath id="' + id + '"><path d="' + path + '"/></clipPath></defs>' +
          '<image href="' + foto.src + '" x="' + (m - k * cel) + '" y="' + (m - r * cel) + '" width="' + W + '" height="' + W + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
          '<path class="ag" d="' + path + '" fill="transparent" stroke="rgba(42,37,32,.55)" stroke-width="1.2"/></svg></div>');
        // En la bandeja, cada pieza (con sus encastres) entra en su casillero sin tocar a las demás.
        var p = { el: el, x0: k * cel - m, y0: r * cel - m, S: S, n: j, enTab: false, sc: Math.min(1, slot * 0.9 / S) };
        w.appendChild(el); piezas.push(p);
        arrastrar(p);
      });
      acomodar(true);
    }
    // Las piezas que quedan en la bandeja se reacomodan en orden, sin huecos.
    function acomodar(sinAnim) {
      var i = 0;
      piezas.forEach(function (p) {
        if (p.ok || p.enTab) return;
        var sx = (i % tcols) * slot, sy = bandejaY + Math.floor(i / tcols) * slot, t = p.S * p.sc;
        p.x = sx + (slot - t) / 2; p.y = sy + (slot - t) / 2; p.esc = p.sc; i++;
        p.el.classList.toggle("anim", !sinAnim); poner(p); p.el.style.zIndex = 10 + p.n;
      });
    }
    function poner(p) { p.el.style.transform = "translate(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px) scale(" + (p.esc || 1) + ")"; }
    var zTop = 1000;
    function arrastrar(p) {
      var ag = p.el.querySelector(".ag"), ini = null;
      ag.addEventListener("pointerdown", function (e) {
        if (p.ok || fin) return;
        if (!t0) { t0 = Date.now(); reloj = setInterval(tic, 1000); }
        var R = w.getBoundingClientRect(), px = e.clientX - R.left, py = e.clientY - R.top;
        // Punto de la pieza que quedó bajo el dedo: al agrandarse, sigue bajo el dedo.
        var lx = (px - p.x) / (p.esc || 1), ly = (py - p.y) / (p.esc || 1);
        p.esc = 1; p.x = px - lx; p.y = py - ly;
        ini = [lx, ly]; ag.setPointerCapture(e.pointerId);
        p.el.classList.remove("anim"); p.el.style.zIndex = ++zTop; p.el.classList.add("lev"); poner(p); e.preventDefault();
      });
      ag.addEventListener("pointermove", function (e) {
        if (!ini) return; var R = w.getBoundingClientRect();
        p.x = e.clientX - R.left - ini[0]; p.y = e.clientY - R.top - ini[1]; poner(p); e.preventDefault();
      });
      function suelta() {
        if (!ini) return; ini = null; p.el.classList.remove("lev");
        if (Math.abs(p.x - p.x0) < cel * 0.28 && Math.abs(p.y - p.y0) < cel * 0.28) {
          p.x = p.x0; p.y = p.y0; p.el.classList.add("anim"); poner(p); p.ok = true; p.enTab = false; p.el.classList.add("ok"); p.el.style.zIndex = 5; puestas++;
          acomodar();
          if (puestas === piezas.length) termino();
          return;
        }
        // Soltada sobre el tablero: queda ahí. Afuera del tablero: vuelve a la bandeja.
        var cx = p.x + p.S / 2, cy = p.y + p.S / 2;
        p.enTab = cx > 0 && cx < W && cy > 0 && cy < W;
        acomodar();
      }
      ag.addEventListener("pointerup", suelta); ag.addEventListener("pointercancel", suelta);
    }
    function seg() { return t0 ? Math.round((Date.now() - t0) / 1000) : 0; }
    function mmss(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    function tic() { c.querySelector(".rl").textContent = mmss(seg()); }
    function termino() {
      fin = true; clearInterval(reloj); tic();
      w.querySelector(".fan").classList.add("ver"); w.classList.add("listo"); w.style.height = W + "px"; // se va la bandeja vacía
      msg.textContent = "¡Lo armaste en " + mmss(seg()) + "! 🎉"; f.classList.add("on"); U.festejo();
    }
    c.querySelector(".rpf").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; foto = fotos[+b.getAttribute("data-f")];
      c.querySelectorAll(".rpf button").forEach(function (x) { x.classList.toggle("on", x === b); });
    });
    c.querySelector(".rpn").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; nivel = NIVELES[+b.getAttribute("data-n")];
      c.querySelectorAll(".rpn button").forEach(function (x) { x.classList.toggle("on", x === b); });
    });
    c.querySelector(".rpgo").addEventListener("click", function () { pantalla("juego"); });
    c.querySelector(".rpv").addEventListener("click", function () { pantalla("menu"); });
    c.querySelector(".otra").addEventListener("click", function () { pantalla("menu"); });
    c.querySelector(".otra").textContent = "Elegir otra foto";
  }

  var css = document.createElement("style");
  css.textContent = [
    ".rp .rpj { display: none; }",
    ".rp.jugando .rpm { display: none; }",
    ".rp.jugando .rpj { display: block; }",
    ".rp .rpm .bj { font-weight: 600; color: var(--verde); margin-top: 12px; }",
    ".rp .rpf { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; max-width: 380px; margin: 8px auto 0; }",
    ".rp .rpf button { position: relative; aspect-ratio: 1; border-radius: 12px; overflow: hidden; padding: 0; border: 3px solid transparent; cursor: pointer; background: #ece2cd; }",
    ".rp .rpf button.on { border-color: var(--oro); box-shadow: 0 0 0 2px var(--papel) inset, 0 4px 10px rgba(184,134,43,.35); }",
    ".rp .rpf img { width: 100%; height: 100%; object-fit: cover; display: block; }",
    ".rp .rpf span { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(31,58,43,.82); color: var(--papel); font: 600 10.5px/1.2 'Segoe UI', system-ui, sans-serif; padding: 3px 3px 4px; }",
    ".rp .rpn { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; max-width: 380px; margin: 8px auto 0; }",
    ".rp .rpn button { font: inherit; border-radius: 12px; padding: 9px 8px; border: 1.5px solid var(--verde); background: transparent; color: var(--verde); cursor: pointer; display: flex; flex-direction: column; align-items: center; }",
    ".rp .rpn button b { font-size: 15px; }",
    ".rp .rpn button small { font-size: 12px; opacity: .8; }",
    ".rp .rpn button.on { background: var(--verde); color: var(--papel); }",
    ".rp .rpgo { font: inherit; font-weight: 700; font-size: 17px; margin: 16px auto 6px; display: block; border: none; border-radius: 12px; background: var(--oro); color: #1d2e22; padding: 12px 34px; cursor: pointer; box-shadow: 0 4px 0 #8a6420; }",
    ".rp .rpi { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 0 auto; max-width: 360px; }",
    ".rp .rpv { font: inherit; font-size: 13.5px; font-weight: 600; border: none; background: none; color: var(--verde); cursor: pointer; padding: 4px 0; }",
    ".rp .rpi .rl { font-family: Bahnschrift, sans-serif; font-size: 18px; color: var(--verde); }",
    ".rp .ayu { font-size: 12.5px; color: var(--gris); margin-top: 2px; }",
    ".rp .rpw { position: relative; margin: 6px auto 0; touch-action: none; user-select: none; -webkit-user-select: none; }",
    ".rp .tab { position: absolute; left: 0; top: 0; border-radius: 6px; background: #ece2cd; box-shadow: inset 0 0 0 1.5px var(--linea); overflow: hidden; cursor: zoom-in; }",
    ".rp .fan { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: 0; transition: opacity .35s; }",
    ".rp .fan.ver { opacity: 1; }",
    ".rp .ban { position: absolute; left: -6px; right: -6px; border-radius: 10px; background: rgba(31,58,43,.07); box-shadow: inset 0 0 0 1px rgba(31,58,43,.12); }",
    ".rp .rpw.listo .ban { display: none; }",
    ".rp .pz { position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform; transform-origin: 0 0; }",
    ".rp .pz.anim { transition: transform .25s ease-out; }",
    ".rp .pz svg { display: block; overflow: visible; }",
    ".rp .pz .ag { pointer-events: all; cursor: grab; }",
    ".rp .pz.lev svg { filter: drop-shadow(0 6px 8px rgba(0,0,0,.35)); }",
    ".rp .pz.ok .ag { stroke: rgba(42,37,32,.12); cursor: default; pointer-events: none; }",
    ".rp .rpw.listo .pz .ag { stroke: transparent; }"
  ].join("\n");
  document.head.appendChild(css);
  JUEGOS.extra.rompe = rompe;
})();
