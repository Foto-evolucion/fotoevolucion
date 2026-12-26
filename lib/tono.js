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

/**
 * Dónde el pie va claro.
 *
 * No tiene que ver con el tono de la página: /contacto es la única
 * clara y su pie es oscuro, y /staff es oscura y su pie es claro. En el
 * diseño, seis de las once hojas de página traen un pie gris con texto
 * oscuro y las otras cinco lo dejan oscuro. Está copiado así.
 *
 * Las páginas que el diseño no cubre —términos, política de privacidad
 * e inscripción— se quedan con el pie oscuro, que es el que trae por
 * defecto. La de preguntas frecuentes no: ahí el cierre va en una
 * franja clara, y con el pie oscuro quedaban dos bloques oscuros
 * seguidos. Lo pidió la escuela el 26/12/2026.
 */
const PIE_CLARO = [
  "/cursos/inicial",
  "/cursos/profesional",
  "/instituto",
  "/director",
  "/staff",
  "/workshops",
  "/preguntas-frecuentes",
];

export function tienePieClaro(ruta) {
  return PIE_CLARO.includes(ruta);
}
