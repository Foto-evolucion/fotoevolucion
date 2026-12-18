/**
 * Qué tono tiene cada página.
 *
 * El diseño nuevo es oscuro salvo una página. No alcanza con que cada
 * página se pinte sola: la barra de navegación flota por encima de todas
 * y vive fuera de ellas, así que necesita saber sobre qué está parada
 * para elegir entre su vidrio oscuro y su vidrio claro.
 *
 * Por eso la lista está acá y no dentro de la barra: el día que una
 * segunda página pase a fondo claro, se agrega una línea y se enteran
 * todos los que preguntan.
 */

const RUTAS_CLARAS = ["/contacto"];

export function esRutaClara(ruta) {
  if (!ruta) return false;
  return RUTAS_CLARAS.some(
    (clara) => ruta === clara || ruta.startsWith(`${clara}/`)
  );
}
