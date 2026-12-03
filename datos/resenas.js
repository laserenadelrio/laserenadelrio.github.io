// 3/12/2026 (Marcos): dos botones nuevos en la portada: "Reseñas" y "El lugar".
// RESENAS: reseñas reales de 5 ★ de Google Maps (leídas el 3/12/2026, las más recientes primero).
//   Texto textual del cliente (a lo sumo recortado con "…"). Nombre de pila + inicial del apellido.
//   Para sumar una: copiarla de Google Maps, nunca inventar ni "mejorar" lo que dijo el cliente.
//   tag: el tema que destaca la tarjeta (sirve también para filtrar). cuando: mes y año aproximados.
// LUGAR: fotos del lugar (carpeta fotos/lugar, 1100 px). Sin caras de clientes. Fotos de fotógrafos siempre con crédito.
window.RESENAS_INFO = {
  cincoEstrellas: "1.700",
  link: "https://g.page/r/CQ9DtrWkzZs1EAE/review",
  ver: "https://www.google.com/maps/search/La+Serena+del+R%C3%ADo+Tigre",
};
window.RESENAS = [
  { n: "Marcela A.", cuando: "nov 2026", tag: "Atención", t: "Nos encantó conocer La Serena, comimos muy rico y la atención de Nazarena inmejorable, ¡vamos a volver! 😍" },
  { n: "Shami P.", cuando: "nov 2026", tag: "Comida", t: "La atención de la chica una maravilla, la comida riquísima y abundante, nos re llenamos. El lugar súper limpio, el baño también impecable ✨" },
  { n: "Tomás B.", cuando: "nov 2026", tag: "Pet friendly", t: "Muy lindo lugar, pet friendly: fui con mi perro y nos dieron un bowl con agua para que tome porque hacía calor." },
  { n: "Lía S.", cuando: "oct 2026", tag: "Habitués", t: "Amo ir a ese lugar, me gusta todo. Voy casi todos los domingos. La atención es excelente, la comida, el pan de entrada… mmm, me encanta." },
  { n: "Ignacio F.", cuando: "oct 2026", tag: "Comida", t: "¡Prueben el tostado de jamón y queso de pan árabe! ¡Pan hecho en el momento! ESPECTACULAR, el más rico del mundo." },
  { n: "Celia M.", cuando: "oct 2026", tag: "Casero", t: "Canelones de verduras bien caseros, wraps riquísimos. Atención excelente, Naza muy amorosa, simpática, muy atenta. Recomendable 👌🏽" },
  { n: "Mariela A.", cuando: "oct 2026", tag: "El lugar", t: "Un lugar muy cómodo, dividido por varios sectores… La zona principal y la vereda, todos muy bien ambientados. La atención excelente y la comida también. Volveremos sin dudarlo." },
  { n: "Abril D.", cuando: "sep 2026", tag: "Comida", t: "Comí unas hamburguesas con mi familia, la BBQ fue la que yo comí y la verdad, una locura. El lugar es muy familiero, un bodegón hermoso, perfecto para ir después de navegar." },
  { n: "Horacio R.", cuando: "sep 2026", tag: "Como en casa", t: "Pedí pizzas y ambas estaban riquísimas. La atención de 10, las chicas muy atentas. Y con mantita para el frío y todo. Como en casa. 100% recomendable." },
  { n: "Florencia L.", cuando: "sep 2026", tag: "Frente al río", t: "Es como estar en el living de mi casa. Amo venir a La Serena, el mejor lugar de Tigre. Encima frente al río. ¿Qué más vas a pedir? Naza, la mejor moza, súper cálida." },
  { n: "Roxana M.", cuando: "sep 2026", tag: "Frente al río", t: "Confortable y cálido, un espacio que invita a quedarse frente al río. Excelente la presentación de los platos, ¡abundantes y riquísimos!" },
  { n: "Natalia D.", cuando: "sep 2026", tag: "Merienda", t: "Excelente la merienda. Parada imperdible en el Paseo Victorica. ¡Volveremos!" },
  { n: "Silvia C.", cuando: "ago 2026", tag: "Atención", t: "Gracias a Nazarena porque nos atendió de maravilla. Mi madre se sintió muy mimada con sus 92 años. Saludos desde Mendoza." },
  { n: "Vanina D.", cuando: "ago 2026", tag: "Comida", t: "La atención del personal como la del chef, 100/10. Las presentaciones de los platos son la estrella del lugar. Mega recomendado para venir con tu pareja o con tus amigos." },
];
window.LUGAR = [
  { f: "fotos/lugar/cabana.jpg", t: "La cabaña", d: "Av. Victorica 708, con la tetera en la vereda", credito: "@sebastian_penna" },
  { f: "fotos/lugar/deck-rio.jpg", t: "El deck", d: "Una merienda mirando el río" },
  { f: "fotos/lugar/pergola.jpg", t: "La pérgola", d: "Las tardes doradas del deck" },
  { f: "fotos/lugar/horno.jpg", t: "El horno de barro", d: "Donde nacen las pizzas y las cazuelas" },
  { f: "fotos/lugar/salon.jpg", t: "Adentro de la cabaña", d: "Calentito en invierno, fresco en verano" },
  { f: "fotos/lugar/caipi.jpg", t: "Pet friendly", d: "Caipi, la jefa de la casa, te espera en el deck" },
];

(function () {
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var css = document.createElement("style");
  css.textContent =
    "#resenas .rtop{text-align:center;padding:14px 4px 6px}" +
    "#resenas .rnum{font:700 44px/1 Georgia,serif;color:var(--verde)}" +
    "#resenas .rest{color:var(--oro);font-size:22px;letter-spacing:3px;margin:4px 0 2px}" +
    "#resenas .rsub{font-size:13.5px;color:var(--gris)}" +
    "#resenas .rchips{display:flex;gap:6px;overflow-x:auto;padding:10px 2px 4px;scrollbar-width:none}" +
    "#resenas .rchips::-webkit-scrollbar{display:none}" +
    "#resenas .rchips button{flex:none;font:600 13px/1 system-ui,sans-serif;padding:8px 12px;border-radius:20px;border:1.5px solid var(--linea);background:#fff;color:var(--tinta);cursor:pointer}" +
    "#resenas .rchips button.on{background:var(--verde);border-color:var(--verde);color:var(--papel)}" +
    "#resenas .rlist{display:grid;gap:12px;padding:8px 0 4px}" +
    "#resenas .rc{position:relative;background:#fff;border-radius:16px;padding:18px 16px 14px;box-shadow:0 2px 10px rgba(42,37,32,.08);border-top:4px solid var(--oro);animation:aparece .45s ease-out both;animation-delay:calc(var(--i)*50ms)}" +
    "#resenas .rc:nth-child(3n+2){border-top-color:var(--verde)}#resenas .rc:nth-child(3n){border-top-color:var(--barro)}" +
    "#resenas .rc .q{position:absolute;right:12px;top:-6px;font:700 70px/1 Georgia,serif;color:var(--oro);opacity:.25}" +
    "#resenas .rc .tg{display:inline-block;font:700 11px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--oro);margin-bottom:8px}" +
    "#resenas .rc p{margin:0;font:italic 17px/1.45 Georgia,serif;color:var(--tinta)}" +
    "#resenas .rc .pie{display:flex;align-items:center;gap:10px;margin-top:12px}" +
    "#resenas .rc .av{width:34px;height:34px;border-radius:50%;background:var(--verde);color:var(--papel);display:flex;align-items:center;justify-content:center;font:700 15px/1 system-ui,sans-serif;flex:none}" +
    "#resenas .rc .nm{font:600 14px/1.2 system-ui,sans-serif;color:var(--tinta)}" +
    "#resenas .rc .nm small{display:block;font-weight:400;color:var(--gris);font-size:12px;margin-top:2px}" +
    "#resenas .rc .st{margin-left:auto;color:var(--oro);font-size:14px;letter-spacing:1px}" +
    "#resenas .racc,#el-lugar .racc{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 2px}" +
    "#resenas .racc a,#el-lugar .racc a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;border-radius:14px;font:600 14px/1.2 system-ui,sans-serif;text-decoration:none;padding:6px}" +
    ".racc a.a1{background:var(--verde);color:var(--papel)}.racc a.a2{border:1.5px solid var(--verde);color:var(--verde)}" +
    "#el-lugar .lintro{text-align:center;font:italic 17px/1.4 Georgia,serif;color:var(--tinta);padding:14px 6px 4px}" +
    "#el-lugar .lgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:8px}" +
    "#el-lugar .lf{position:relative;border:0;padding:0;border-radius:14px;overflow:hidden;aspect-ratio:3/4;cursor:pointer;background:var(--verde);animation:aparece .45s ease-out both;animation-delay:calc(var(--i)*60ms)}" +
    "#el-lugar .lf.big{grid-column:1/-1;aspect-ratio:4/3}" +
    "#el-lugar .lf img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}" +
    "#el-lugar .lf:active img{transform:scale(1.04)}" +
    "#el-lugar .lf span{position:absolute;left:0;right:0;bottom:0;padding:28px 10px 9px;text-align:left;color:#fff;font:600 14px/1.2 system-ui,sans-serif;background:linear-gradient(transparent,rgba(0,0,0,.65))}" +
    "#el-lugar .lf .cr{position:absolute;right:6px;top:6px;font:400 10.5px/1 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.45);padding:4px 6px;border-radius:8px}" +
    "#visor{position:fixed;inset:0;z-index:9999;background:rgba(12,20,15,.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y}" +
    "#visor.on{display:flex;animation:fundido .25s both}" +
    "#visor img{max-width:100vw;max-height:78svh;object-fit:contain;display:block}" +
    "#visor .vt{color:#f6f0e4;text-align:center;padding:14px 20px 0;font:italic 20px/1.3 Georgia,serif}" +
    "#visor .vd{color:#cfc6b4;text-align:center;font:14px/1.4 system-ui,sans-serif;padding:4px 20px 0}" +
    "#visor .vx{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(246,240,228,.15);color:#fff;font-size:24px;cursor:pointer}" +
    "#visor .vn{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:64px;border:0;background:rgba(246,240,228,.12);color:#fff;font-size:26px;cursor:pointer}" +
    "#visor .vp{left:0;border-radius:0 12px 12px 0}#visor .vs{right:0;border-radius:12px 0 0 12px}" +
    "#visor .vdots{display:flex;gap:6px;margin-top:12px}#visor .vdots i{width:7px;height:7px;border-radius:50%;background:rgba(246,240,228,.3)}#visor .vdots i.on{background:var(--oro)}";
  document.head.appendChild(css);

  // ---- Reseñas ----
  var R = window.RESENAS || [], info = window.RESENAS_INFO || {};
  var tags = []; R.forEach(function (r) { if (tags.indexOf(r.tag) < 0) tags.push(r.tag); });
  var pr = document.querySelector("#resenas .cuerpo");
  if (pr) {
    pr.innerHTML =
      '<div class="rtop"><div class="rnum">+' + esc(info.cincoEstrellas) + '</div><div class="rest">★★★★★</div>' +
      '<div class="rsub">reseñas de 5 estrellas en Google. Acá van algunas de las últimas.</div></div>' +
      '<div class="rchips" role="group" aria-label="Filtrar reseñas"><button type="button" class="on" data-t="">Todas</button>' +
      tags.map(function (t) { return '<button type="button" data-t="' + esc(t) + '">' + esc(t) + '</button>'; }).join("") + '</div>' +
      '<div class="rlist"></div>' +
      '<div class="racc"><a class="a1" href="' + esc(info.link) + '" target="_blank" rel="noopener">⭐ Dejanos la tuya</a><a class="a2" href="' + esc(info.ver) + '" target="_blank" rel="noopener">Ver todas en Google</a></div>';
    var lista = pr.querySelector(".rlist");
    var pintar = function (t) {
      lista.innerHTML = R.filter(function (r) { return !t || r.tag === t; }).map(function (r, i) {
        return '<article class="rc" style="--i:' + i + '"><span class="q" aria-hidden="true">“</span><span class="tg">' + esc(r.tag) + '</span>' +
          '<p>' + esc(r.t) + '</p><div class="pie"><span class="av" aria-hidden="true">' + esc(r.n.charAt(0)) + '</span>' +
          '<span class="nm">' + esc(r.n) + '<small>Google · ' + esc(r.cuando) + '</small></span><span class="st" aria-label="5 estrellas">★★★★★</span></div></article>';
      }).join("");
    };
    pintar("");
    pr.querySelector(".rchips").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      pr.querySelectorAll(".rchips button").forEach(function (x) { x.classList.toggle("on", x === b); });
      pintar(b.getAttribute("data-t"));
    });
  }

  // ---- El lugar ----
  var L = window.LUGAR || [], pl = document.querySelector("#el-lugar .cuerpo");
  if (pl) {
    pl.innerHTML = '<div class="lintro">Una cabaña de madera junto al río, con deck entre los árboles y horno de barro.</div>' +
      '<div class="lgrid">' + L.map(function (x, i) {
        return '<button type="button" class="lf' + (i === 0 || (i === L.length - 1 && i % 2 === 1) ? " big" : "") + '" data-i="' + i + '" style="--i:' + i + '" aria-label="Ver foto: ' + esc(x.t) + '">' +
          '<img src="' + esc(x.f) + '" alt="' + esc(x.t + ". " + x.d) + '" loading="lazy">' +
          (x.credito ? '<em class="cr">Foto: ' + esc(x.credito) + '</em>' : '') + '<span>' + esc(x.t) + '</span></button>';
      }).join("") + '</div>' +
      '<div class="racc"><a class="a1" href="https://wa.me/5491153349375?text=%C2%A1Hola!%20Quiero%20reservar%20una%20mesa.">Reservá tu mesa</a><a class="a2" href="https://g.page/r/CQ9DtrWkzZs1EAE" target="_blank" rel="noopener">Cómo llegar</a></div>';

    var v = document.createElement("div"); v.id = "visor"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true");
    v.innerHTML = '<button type="button" class="vx" aria-label="Cerrar">×</button><button type="button" class="vn vp" aria-label="Anterior">‹</button><button type="button" class="vn vs" aria-label="Siguiente">›</button>' +
      '<img alt=""><div class="vt"></div><div class="vd"></div><div class="vdots">' + L.map(function () { return "<i></i>"; }).join("") + '</div>';
    document.body.appendChild(v);
    var cur = 0, img = v.querySelector("img");
    var ver = function (i) {
      cur = (i + L.length) % L.length; var x = L[cur];
      img.src = x.f; img.alt = x.t;
      v.querySelector(".vt").textContent = x.t;
      v.querySelector(".vd").textContent = x.d + (x.credito ? " · Foto: " + x.credito : "");
      v.querySelectorAll(".vdots i").forEach(function (d, k) { d.classList.toggle("on", k === cur); });
    };
    var cerrar = function () { v.classList.remove("on"); document.documentElement.style.overflow = ""; };
    pl.querySelector(".lgrid").addEventListener("click", function (e) {
      var b = e.target.closest(".lf"); if (!b) return;
      ver(+b.getAttribute("data-i")); v.classList.add("on"); document.documentElement.style.overflow = "hidden";
    });
    v.querySelector(".vx").addEventListener("click", cerrar);
    v.querySelector(".vp").addEventListener("click", function () { ver(cur - 1); });
    v.querySelector(".vs").addEventListener("click", function () { ver(cur + 1); });
    v.addEventListener("click", function (e) { if (e.target === v) cerrar(); });
    document.addEventListener("keydown", function (e) {
      if (!v.classList.contains("on")) return;
      if (e.key === "Escape") cerrar(); else if (e.key === "ArrowRight") ver(cur + 1); else if (e.key === "ArrowLeft") ver(cur - 1);
    });
    var x0 = null;
    v.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    v.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) ver(cur + (dx < 0 ? 1 : -1));
    });
  }
})();
