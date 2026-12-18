/* Se le pega al final de una copia de la maqueta: mide lo que importa y
   deja el resultado en el DOM, para leerlo con --dump-dom. */
(function () {
  function medir() {
    const filas = [];
    const px = (v) => (v == null ? "-" : Math.round(v * 100) / 100);

    const ver = (nombre, sel, props) => {
      const el = document.querySelector(sel);
      if (!el) {
        filas.push(`${nombre}: NO EXISTE (${sel})`);
        return;
      }
      const c = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const partes = [`caja ${px(r.width)}x${px(r.height)}`];
      for (const p of props) partes.push(`${p}=${c[p]}`);
      filas.push(`${nombre}: ${partes.join("  ")}`);
    };

    filas.push(`ventana: ${innerWidth}x${innerHeight}`);
    ver("nav barra", "#app header nav", ["paddingTop", "paddingLeft", "borderRadius", "minHeight"]);
    ver("nav enlace", "#app header .menu a", ["fontSize", "fontWeight", "letterSpacing"]);
    ver("nav logo img", "#app header .logo img", ["height"]);
    ver("hero h1", "#app .hero h1", ["fontSize", "lineHeight", "fontWeight", "letterSpacing"]);
    ver("hero p", "#app .hero p", ["fontSize", "lineHeight"]);
    ver("hero btn azul", "#app .hero .btn.blue", ["fontSize", "width", "height"]);
    ver("hero btn ghost", "#app .hero .btn.ghost", ["fontSize", "width", "height"]);
    ver("hero seccion", "#app .hero", ["minHeight", "paddingTop", "paddingBottom"]);
    ver("stats b", "#app .stats b", ["fontSize"]);
    ver("stats span", "#app .stats span", ["fontSize"]);
    ver("stats caja", "#app .stats", ["left", "bottom"]);
    ver("features", "#app .features", ["height", "marginTop", "marginBottom"]);
    ver("dial", "#app .dial", ["width", "height", "marginLeft", "marginRight"]);
    ver("etiqueta on", "#app .lb.on", ["fontSize", "left", "padding"]);
    ver("ficha on", "#app .tl.on", ["width", "height", "borderRadius"]);
    ver("ficha off", "#app .tl:not(.on)", ["width", "height"]);
    ver("panel", "#app .pn", ["width", "height", "left", "top", "borderRadius"]);
    ver("aro", "#app .pn .ring", ["width", "height", "left"]);
    ver("icono grande", "#app .pn .big", ["width", "height", "left", "opacity"]);
    ver("panel texto", "#app .pt", ["left", "width"]);
    ver("panel small", "#app .pt small", ["fontSize"]);
    ver("panel h2", "#app .pt h2", ["fontSize", "lineHeight"]);
    ver("panel p", "#app .pt p", ["fontSize", "lineHeight", "maxWidth"]);
    ver("contenedor", "#app .wrap", ["width"]);
    ver("pie", "#app footer", ["paddingTop", "fontSize"]);

    const caja = document.createElement("pre");
    caja.id = "medidas";
    caja.textContent = filas.join("\n");
    document.body.appendChild(caja);
  }
  if (document.readyState === "complete") setTimeout(medir, 1200);
  else addEventListener("load", () => setTimeout(medir, 1200));
})();
