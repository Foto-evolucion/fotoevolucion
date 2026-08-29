/**
 * Fuente única de la navegación.
 * La Navbar, el menú mobile y el footer leen de acá: agregar, sacar o
 * reordenar una sección es editar este array y nada más.
 *
 * El orden sigue lo que busca quien visita el sitio, no el organigrama de
 * la institución:
 *
 *   1. Las tres formaciones primero y juntas, de mayor a menor
 *      compromiso. Quien entra viene con una pregunta concreta —qué puedo
 *      estudiar— y esa parte la responde.
 *
 *   2. Galería enseguida. En una escuela de fotografía no es decoración:
 *      es la prueba de que enseñan bien, y el argumento más fuerte que
 *      tienen.
 *
 *   3. Staff antes que Instituto. Las seis reseñas de Google hablan de
 *      los profesores por nombre y ninguna de la historia de la escuela;
 *      si eso es lo que los alumnos valoran, va antes.
 *
 *   4. Contacto al final, que es donde la gente lo busca.
 */

export const navegacion = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/cursos", etiqueta: "Cursos" },
  { href: "/carrera", etiqueta: "Carrera" },
  { href: "/workshops", etiqueta: "Workshops" },
  { href: "/galeria", etiqueta: "Galería" },
  { href: "/staff", etiqueta: "Staff" },
  { href: "/instituto", etiqueta: "Instituto" },
  { href: "/contacto", etiqueta: "Contacto" },
];

/**
 * Enlaces del pie que no están en la barra.
 *
 * Ninguna de las dos entra en la barra principal: con ocho ítems y el
 * botón de WhatsApp, la barra queda con unos 66px de margen, y cualquiera
 * de estas etiquetas se los come. Pero sin enlaces internos un buscador
 * no tiene señales de que estas páginas importan, y el pie es el lugar
 * natural para las secciones de consulta.
 */
export const secundarios = [
  { href: "/preguntas-frecuentes", etiqueta: "Preguntas frecuentes" },
  { href: "/director", etiqueta: "El director" },
];

/**
 * Enlaces legales del pie.
 *
 * Los Términos y Condiciones no están acá a propósito: no son públicos.
 * La escuela los envía por WhatsApp cuando alguien decide inscribirse, y
 * se leen dentro del flujo de /inscripcion.
 */
export const legales = [
  { href: "/politica-de-privacidad", etiqueta: "Política de privacidad" },
];

/**
 * Marca el ítem activo. "/" solo coincide exacto; el resto también
 * con sus rutas hijas, para que /cursos/inicial ilumine "Cursos".
 */
export function esRutaActiva(href, rutaActual) {
  if (href === "/") return rutaActual === "/";
  return rutaActual === href || rutaActual.startsWith(`${href}/`);
}

/**
 * El nombre con el que el sitio llama a una ruta.
 *
 * Lo usan las migas de pan para no repetir los nombres a mano: si el
 * menú dice "Staff" y la miga dice "Equipo", la persona siente que son
 * dos lugares distintos. Ya pasó una vez.
 *
 * Devuelve null si la ruta no está en ningún menú —las páginas de cada
 * curso, por ejemplo—, y ahí quien la use pasa el nombre a mano.
 */
export function etiquetaDeRuta(href) {
  const todas = [...navegacion, ...secundarios, ...legales];
  return todas.find((item) => item.href === href)?.etiqueta ?? null;
}
