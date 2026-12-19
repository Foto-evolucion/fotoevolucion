/**
 * Qué tono tiene cada página.
 *
 * El diseño nuevo es oscuro salvo una página. Esta lista es la que
 * pinta la página entera, desde su layout, con `data-tono="claro"`.
 *
 * La barra de navegación la usa solo para arrancar: después decide por
 * su cuenta, midiendo el brillo de lo que tiene debajo, porque hasta
 * dentro de una página oscura hay franjas claras. Eso está en
 * components/layout/usarBarraClara.js.
 *
 * El día que una segunda página pase a fondo claro, se agrega una línea
 * acá y se enteran todos los que preguntan.
 */

const RUTAS_CLARAS = ["/contacto"];

export function esRutaClara(ruta) {
  if (!ruta) return false;
  return RUTAS_CLARAS.some(
    (clara) => ruta === clara || ruta.startsWith(`${clara}/`)
  );
}
